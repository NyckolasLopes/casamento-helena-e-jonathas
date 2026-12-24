import type { PixConfig } from '../config/weddingConfig';

/**
 * Normaliza textos para padrão ASCII exigido pelo BACEN (EMV QRCPS-MPM).
 * Remove acentos e caracteres fora da faixa ASCII visível.
 */
export function normalizeAscii(value: string, maxLength: number): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9 \-./]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase()
    .slice(0, maxLength);
}

/**
 * Normaliza e formata a chave Pix conforme o tipo exigido pelo padrão DICT/BACEN:
 * - CPF: 11 dígitos numéricos
 * - CNPJ: 14 dígitos numéricos
 * - Celular: formato E.164 brasileiro (+55DDD9XXXXXXXX)
 * - E-mail: minúsculo sem espaços
 * - EVP (Chave aleatória): trim preservando formato UUID
 */
export function formatPixKeyForBacen(
  keyType: PixConfig['keyType'],
  rawKey: string
): string {
  const trimmed = rawKey.trim();
  if (!trimmed) return '';

  switch (keyType) {
    case 'cpf':
    case 'cnpj':
      return trimmed.replace(/\D/g, '');
    case 'phone': {
      const digits = trimmed.replace(/\D/g, '');
      if (!digits) return '';
      if (trimmed.startsWith('+')) {
        return `+${digits}`;
      }
      if (digits.startsWith('55') && digits.length >= 12) {
        return `+${digits}`;
      }
      return `+55${digits}`;
    }
    case 'email':
      return trimmed.toLowerCase();
    case 'evp':
      return trimmed;
    default:
      return trimmed;
  }
}

/**
 * Valida se a chave Pix informada é plausível para geração do BR Code bancário.
 */
export function validatePixKey(
  keyType: PixConfig['keyType'],
  rawKey: string
): { valid: boolean; message?: string } {
  const formatted = formatPixKeyForBacen(keyType, rawKey);
  if (!formatted) {
    return { valid: false, message: 'Informe uma chave Pix para gerar o QR Code.' };
  }

  switch (keyType) {
    case 'cpf':
      if (!/^\d{11}$/.test(formatted)) {
        return { valid: false, message: 'CPF deve conter 11 dígitos numéricos.' };
      }
      return { valid: true };
    case 'cnpj':
      if (!/^\d{14}$/.test(formatted)) {
        return { valid: false, message: 'CNPJ deve conter 14 dígitos numéricos.' };
      }
      return { valid: true };
    case 'phone':
      if (!/^\+\d{12,14}$/.test(formatted)) {
        return {
          valid: false,
          message: 'Celular inválido. Informe DDD + número (ex.: (51) 99999-9999).',
        };
      }
      return { valid: true };
    case 'email':
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formatted)) {
        return { valid: false, message: 'Informe um endereço de e-mail válido.' };
      }
      return { valid: true };
    case 'evp':
      if (formatted.length < 32 || formatted.length > 36) {
        return {
          valid: false,
          message: 'Chave aleatória (EVP) deve ter formato UUID (32 a 36 caracteres).',
        };
      }
      return { valid: true };
    default:
      return { valid: true };
  }
}

/**
 * Monta um campo TLV (Tag-Length-Value) no padrão EMVCo.
 */
function emvField(id: string, value: string): string {
  const byteLength = new TextEncoder().encode(value).length;
  const lengthStr = String(byteLength).padStart(2, '0');
  return `${id}${lengthStr}${value}`;
}

/**
 * Calcula CRC-16/CCITT-FALSE (polinômio 0x1021, valor inicial 0xFFFF)
 * exigido no campo 63 do BR Code Pix (Manual de Padrões BACEN).
 */
export function crc16CcittFalse(payload: string): string {
  const bytes = new TextEncoder().encode(payload);
  let crc = 0xffff;

  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i] << 8;
    for (let bit = 0; bit < 8; bit++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }

  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export interface GeneratePixPayloadOptions {
  keyType: PixConfig['keyType'];
  key: string;
  merchantName: string;
  merchantCity: string;
  amount?: number | null;
  description?: string;
  txid?: string;
}

/**
 * Gera o payload BR Code (Pix Estático EMV® QRCPS-MPM) 100% compatível com
 * todos os aplicativos bancários brasileiros (Nubank, Itaú, Bradesco, BB,
 * Santander, Caixa, Inter, C6, Mercado Pago, etc.).
 */
export function generatePixPayload(options: GeneratePixPayloadOptions): string {
  const formattedKey = formatPixKeyForBacen(options.keyType, options.key);
  if (!formattedKey) {
    return '';
  }

  const merchantName = normalizeAscii(options.merchantName || 'HELENA E JONATHAS', 25) || 'NOIVOS';
  const merchantCity = normalizeAscii(options.merchantCity || 'PORTO ALEGRE', 15) || 'PORTO ALEGRE';

  // TxID em QR estático: alfanumérico até 25 chars ou '***'
  const cleanTxid = (options.txid || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9]/g, '')
    .slice(0, 25);
  const txidValue = cleanTxid.length > 0 ? cleanTxid : '***';

  // Campo 26: Merchant Account Information (GUI + Chave + Descrição opcional)
  // Nota: Limite total do campo 26 é 99 bytes; calculamos o espaço disponível para descrição.
  const guiField = emvField('00', 'br.gov.bcb.pix');
  const keyField = emvField('01', formattedKey);

  let descField = '';
  if (options.description && options.description.trim()) {
    const maxDescLen = Math.max(0, 99 - guiField.length - keyField.length - 4);
    const cleanDesc = normalizeAscii(options.description, Math.min(40, maxDescLen));
    if (cleanDesc) {
      descField = emvField('02', cleanDesc);
    }
  }

  const merchantAccountInfo = emvField('26', `${guiField}${keyField}${descField}`);

  const fields: string[] = [
    emvField('00', '01'), // Payload Format Indicator
    merchantAccountInfo, // Merchant Account Information (Pix)
    emvField('52', '0000'), // Merchant Category Code
    emvField('53', '986'), // Currency: BRL
  ];

  // Campo 54: Transaction Amount (omitido quando valor é livre!)
  if (typeof options.amount === 'number' && Number.isFinite(options.amount) && options.amount > 0) {
    fields.push(emvField('54', options.amount.toFixed(2)));
  }

  fields.push(
    emvField('58', 'BR'), // Country Code
    emvField('59', merchantName), // Merchant Name
    emvField('60', merchantCity), // Merchant City
    emvField('62', emvField('05', txidValue)) // Additional Data Field (TxID)
  );

  const payloadWithoutCrc = `${fields.join('')}6304`;
  const crc = crc16CcittFalse(payloadWithoutCrc);

  return `${payloadWithoutCrc}${crc}`;
}

export function formatCurrencyBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}
