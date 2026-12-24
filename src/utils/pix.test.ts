import assert from 'node:assert/strict';
import { crc16CcittFalse, formatPixKeyForBacen, generatePixPayload } from './pix';

// 1. Teste CRC-16/CCITT-FALSE com vetor oficial ("123456789" -> 0x29B1)
assert.equal(crc16CcittFalse('123456789'), '29B1', 'CRC-16 standard vector mismatch');

// 2. Teste vetor oficial de BR Code Pix Estático (sem valor -> valor livre)
const freePayload = generatePixPayload({
  keyType: 'email',
  key: 'helena.jonathas@exemplo.com',
  merchantName: 'Helena e Jonathas',
  merchantCity: 'Porto Alegre',
  txid: 'CASAMENTOHEJ',
});

assert.ok(freePayload.startsWith('000201'), 'Must start with Payload Format Indicator 01');
assert.ok(freePayload.includes('0014br.gov.bcb.pix'), 'Must include Pix GUI');
assert.ok(freePayload.includes('5303986'), 'Must include BRL currency code 986');
assert.ok(!freePayload.includes('540'), 'Free amount payload must omit tag 54');
assert.ok(freePayload.includes('5802BR'), 'Must include BR country code');
assert.ok(freePayload.includes('5917HELENA E JONATHAS'), 'Must normalize merchant name');
assert.ok(freePayload.includes('6012PORTO ALEGRE'), 'Must normalize merchant city');
const crcPart = freePayload.slice(-4);
const recalculated = crc16CcittFalse(freePayload.slice(0, -4));
assert.equal(crcPart, recalculated, 'CRC-16 checksum at end of payload must match');

// 3. Teste com valor fixo e telefone brasileiro
const fixedPayload = generatePixPayload({
  keyType: 'phone',
  key: '(51) 99999-8888',
  merchantName: 'Helena Cestari Ramos',
  merchantCity: 'Porto Alegre',
  amount: 250,
  txid: 'CASAMENTO2027',
});
assert.equal(formatPixKeyForBacen('phone', '(51) 99999-8888'), '+5551999998888');
assert.ok(fixedPayload.includes('0114+5551999998888'), 'Phone key must be E.164 +55');
assert.ok(fixedPayload.includes('5406250.00'), 'Amount tag 54 must be 250.00');
assert.equal(fixedPayload.slice(-4), crc16CcittFalse(fixedPayload.slice(0, -4)));

console.log('✅ Todos os testes do gerador Pix EMV/BACEN passaram com sucesso!');
console.log('Exemplo Valor Livre:', freePayload);
console.log('Exemplo Valor Fixo:', fixedPayload);
