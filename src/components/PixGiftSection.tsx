import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, QrCode, Settings2, Sparkles } from 'lucide-react';
import type { PixConfig } from '../config/weddingConfig';
import {
  formatCurrencyBRL,
  formatPixKeyForBacen,
  generatePixPayload,
  validatePixKey,
} from '../utils/pix';
import { EditorialLineIcon, TulipCluster } from './BotanicalArt';
import { EditorialReveal } from './MotionPrimitives';

interface PixGiftSectionProps {
  pixConfig: PixConfig;
  onSavePixConfig: (next: PixConfig) => void;
}

const KEY_TYPE_OPTIONS: { value: PixConfig['keyType']; label: string; placeholder: string }[] = [
  { value: 'cpf', label: 'CPF', placeholder: '000.000.000-00' },
  { value: 'email', label: 'E-mail', placeholder: 'helena@exemplo.com' },
  { value: 'phone', label: 'Celular', placeholder: '(51) 99999-9999' },
  { value: 'evp', label: 'Chave Aleatória', placeholder: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx' },
  { value: 'cnpj', label: 'CNPJ', placeholder: '00.000.000/0001-00' },
];

const QUICK_AMOUNTS: { label: string; value: number | null }[] = [
  { label: 'Valor livre', value: null },
  { label: 'R$ 100', value: 100 },
  { label: 'R$ 200', value: 200 },
  { label: 'R$ 300', value: 300 },
  { label: 'R$ 500', value: 500 },
];

export const PixGiftSection: React.FC<PixGiftSectionProps> = ({
  pixConfig,
  onSavePixConfig,
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customInput, setCustomInput] = useState('');
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  // Formulário inline de cadastro/edição da chave Pix
  const hasValidSavedKey = useMemo(
    () => validatePixKey(pixConfig.keyType, pixConfig.key).valid,
    [pixConfig.keyType, pixConfig.key]
  );
  const [isEditingKey, setIsEditingKey] = useState(!hasValidSavedKey);
  const [draft, setDraft] = useState<PixConfig>(pixConfig);
  const [formError, setFormError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(pixConfig);
    if (validatePixKey(pixConfig.keyType, pixConfig.key).valid) {
      setIsEditingKey(false);
    }
  }, [pixConfig]);

  // Valor final opcional (null = valor livre para o convidado escolher no app do banco)
  const effectiveAmount = useMemo(() => {
    if (customInput.trim()) {
      const parsed = Number(customInput.replace(/\./g, '').replace(',', '.'));
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
    return selectedAmount;
  }, [customInput, selectedAmount]);

  const pixPayload = useMemo(() => {
    if (!hasValidSavedKey) return '';
    return generatePixPayload({
      keyType: pixConfig.keyType,
      key: pixConfig.key,
      merchantName: pixConfig.merchantName,
      merchantCity: pixConfig.merchantCity,
      amount: effectiveAmount,
      txid: pixConfig.txid || 'CASAMENTOHEJ',
    });
  }, [hasValidSavedKey, pixConfig, effectiveAmount]);

  useEffect(() => {
    let active = true;
    if (!pixPayload) {
      setQrDataUrl('');
      return;
    }

    QRCode.toDataURL(pixPayload, {
      width: 320,
      margin: 4,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#1E2735',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [pixPayload]);

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validatePixKey(draft.keyType, draft.key);
    if (!validation.valid) {
      setFormError(validation.message || 'Chave Pix inválida.');
      return;
    }
    setFormError(null);
    onSavePixConfig({
      ...draft,
      key: draft.key.trim(),
      merchantName: (draft.merchantName || 'HELENA E JONATHAS').trim(),
      merchantCity: (draft.merchantCity || 'PORTO ALEGRE').trim(),
      txid: (draft.txid || 'CASAMENTOHEJ').trim(),
    });
    setIsEditingKey(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleCopyPayload = async () => {
    if (!pixPayload) return;
    try {
      await navigator.clipboard.writeText(pixPayload);
      setCopiedPayload(true);
      window.setTimeout(() => setCopiedPayload(false), 2600);
    } catch {
      // Fallback
    }
  };

  const handleCopyRawKey = async () => {
    const formatted = formatPixKeyForBacen(pixConfig.keyType, pixConfig.key);
    if (!formatted) return;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedKey(true);
      window.setTimeout(() => setCopiedKey(false), 2600);
    } catch {
      // Fallback
    }
  };

  const activeKeyMeta =
    KEY_TYPE_OPTIONS.find((opt) => opt.value === draft.keyType) ?? KEY_TYPE_OPTIONS[0];

  return (
    <section id="pix" className="section section--blush">
      <div className="botanical-corner botanical-corner--bl animate-sway-delayed" style={{ opacity: 0.42 }}>
        <TulipCluster variant="bl" />
      </div>

      <div className="container container--narrow" style={{ position: 'relative', zIndex: 2 }}>
        <EditorialReveal className="section-header">
          <EditorialLineIcon name="pix" size={56} />
          <span className="eyebrow eyebrow--accent">CARINHO PARA OS NOIVOS</span>
          <h2 className="section-heading">PRESENTE VIA PIX</h2>
          <div className="section-divider" />
          <p className="section-subheading" style={{ maxWidth: '640px' }}>
            A sua presença à sombra da figueira já é o nosso maior presente.
          </p>
        </EditorialReveal>

        <EditorialReveal delay={0.08}>
          <p className="editorial-prose" style={{ textAlign: 'center', marginBottom: '40px' }}>
            Não montamos lista tradicional de presentes — para nós, o mais importante é celebrar
            junto com quem amamos. Se ainda assim você desejar nos presentear com algum mimo para a
            nossa nova fase, deixamos abaixo o nosso Pix para contribuir com o valor que o seu
            coração escolher.
          </p>
        </EditorialReveal>

        {/* Cartão Principal — Gerador de QR Code Pix Oficial BACEN */}
        <EditorialReveal delay={0.14}>
          <div className="editorial-grid-frame">
            <div className="flat-card" style={{ padding: 'clamp(28px, 4.5vw, 52px)' }}>
              {/* Barra superior de status + botão para cadastrar/editar a chave Pix */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                  paddingBottom: '22px',
                  marginBottom: '28px',
                  borderBottom: '1px solid var(--border-hairline)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <QrCode size={18} style={{ color: 'var(--color-rosa)' }} />
                  <span className="eyebrow" style={{ fontSize: '0.72rem' }}>
                    {hasValidSavedKey
                      ? 'QR Code Pix Bancário Ativo (Padrão BACEN)'
                      : 'Cadastre a chave Pix para gerar o QR Code'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsEditingKey((prev) => !prev)}
                  className="pill-btn pill-btn--sm pill-btn--ink"
                >
                  <Settings2 size={14} />
                  {isEditingKey
                    ? 'Fechar Cadastro'
                    : hasValidSavedKey
                      ? 'Editar Chave Pix'
                      : 'Cadastrar Chave Pix'}
                </button>
              </div>

              {/* Aviso de chave salva */}
              <AnimatePresence>
                {savedNotice && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    style={{
                      backgroundColor: 'rgba(25, 60, 53, 0.08)',
                      borderLeft: '3px solid var(--color-forest-ink)',
                      padding: '12px 16px',
                      marginBottom: '24px',
                      fontSize: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <Check size={16} style={{ color: 'var(--color-forest-ink)' }} />
                    <span>
                      Chave Pix cadastrada! O QR Code bancário abaixo já está pronto para leitura em
                      qualquer aplicativo de banco.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Formulário de Cadastro da Chave Pix */}
              <AnimatePresence initial={false}>
                {isEditingKey && (
                  <motion.form
                    key="pix-config-form"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    onSubmit={handleSaveKey}
                    style={{
                      overflow: 'hidden',
                      backgroundColor: 'var(--color-marfim)',
                      padding: 'clamp(20px, 3vw, 32px)',
                      marginBottom: hasValidSavedKey ? '32px' : '0px',
                    }}
                  >
                    <div style={{ marginBottom: '20px' }}>
                      <span className="eyebrow eyebrow--accent">CONFIGURAÇÃO DA CONTA PIX</span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 400,
                          fontSize: '1.75rem',
                          marginTop: '6px',
                        }}
                      >
                        Cadastre a chave Pix da conta dos noivos
                      </h3>
                      <p style={{ fontSize: '0.9rem', opacity: 0.78, marginTop: '4px' }}>
                        Ao salvar, geramos automaticamente o código <strong>BR Code EMV/BACEN</strong>{' '}
                        (com validação CRC-16) que abre direto no app do banco do convidado para
                        transferir para a conta cadastrada.
                      </p>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '16px',
                      }}
                    >
                      <div>
                        <label htmlFor="pix-key-type" className="editorial-label">
                          Tipo de Chave Pix
                        </label>
                        <select
                          id="pix-key-type"
                          className="editorial-select"
                          value={draft.keyType}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              keyType: e.target.value as PixConfig['keyType'],
                            }))
                          }
                        >
                          {KEY_TYPE_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="pix-key-input" className="editorial-label">
                          Chave Pix ({activeKeyMeta.label})
                        </label>
                        <input
                          id="pix-key-input"
                          type="text"
                          className="editorial-input"
                          placeholder={activeKeyMeta.placeholder}
                          value={draft.key}
                          onChange={(e) =>
                            setDraft((prev) => ({ ...prev, key: e.target.value }))
                          }
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="pix-merchant-name" className="editorial-label">
                          Nome do Titular da Conta
                        </label>
                        <input
                          id="pix-merchant-name"
                          type="text"
                          className="editorial-input"
                          placeholder="HELENA CESTARI RAMOS"
                          maxLength={25}
                          value={draft.merchantName}
                          onChange={(e) =>
                            setDraft((prev) => ({ ...prev, merchantName: e.target.value }))
                          }
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="pix-merchant-city" className="editorial-label">
                          Cidade
                        </label>
                        <input
                          id="pix-merchant-city"
                          type="text"
                          className="editorial-input"
                          placeholder="PORTO ALEGRE"
                          maxLength={15}
                          value={draft.merchantCity}
                          onChange={(e) =>
                            setDraft((prev) => ({ ...prev, merchantCity: e.target.value }))
                          }
                          required
                        />
                      </div>
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        style={{
                          color: 'var(--color-rosa)',
                          fontSize: '0.88rem',
                          fontWeight: 500,
                          marginTop: '14px',
                        }}
                      >
                        {formError}
                      </p>
                    )}

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '12px',
                        marginTop: '22px',
                        alignItems: 'center',
                      }}
                    >
                      <button type="submit" className="pill-btn pill-btn--solid">
                        <Sparkles size={15} />
                        Salvar Chave &amp; Gerar QR Code
                      </button>
                      {hasValidSavedKey && (
                        <button
                          type="button"
                          onClick={() => {
                            setDraft(pixConfig);
                            setIsEditingKey(false);
                          }}
                          className="pill-btn pill-btn--sm pill-btn--ink"
                        >
                          Cancelar
                        </button>
                      )}
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Área do Convidado — QR Code Escaneável + Valor Livre + Copia e Cola */}
              {hasValidSavedKey && (
                <div
                  className="split-2"
                  style={{ gap: '36px', alignItems: 'center' }}
                >
                  {/* Coluna Esquerda: Escolha opcional de valor (Livre por padrão!) */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <span className="eyebrow eyebrow--accent">VALOR À SUA ESCOLHA</span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 400,
                          fontSize: '1.9rem',
                          lineHeight: 1.15,
                          marginTop: '8px',
                        }}
                      >
                        Cada um faz o Pix que quiser
                      </h3>
                      <p style={{ fontSize: '0.93rem', opacity: 0.8, marginTop: '8px' }}>
                        Deixe em <strong>Valor livre</strong> para digitar a quantia diretamente no
                        app do seu banco, ou informe um valor abaixo para o QR Code já preencher
                        automaticamente.
                      </p>
                    </div>

                    {/* Pills de valor rápido opcionais */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {QUICK_AMOUNTS.map((opt) => {
                        const isActive =
                          !customInput.trim() && selectedAmount === opt.value;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => {
                              setCustomInput('');
                              setSelectedAmount(opt.value);
                            }}
                            className={`pill-btn pill-btn--sm ${
                              isActive ? 'pill-btn--active' : 'pill-btn--ink'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Campo de valor personalizado opcional */}
                    <div>
                      <label htmlFor="pix-custom-amount" className="editorial-label">
                        Ou digite um valor (opcional)
                      </label>
                      <div style={{ position: 'relative' }}>
                        <span
                          style={{
                            position: 'absolute',
                            left: '14px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            fontSize: '0.92rem',
                            opacity: 0.65,
                          }}
                        >
                          R$
                        </span>
                        <input
                          id="pix-custom-amount"
                          type="text"
                          inputMode="decimal"
                          className="editorial-input"
                          style={{ paddingLeft: '44px' }}
                          placeholder="Livre (definir no banco)"
                          value={customInput}
                          onChange={(e) => {
                            const cleaned = e.target.value.replace(/[^0-9.,]/g, '');
                            setCustomInput(cleaned);
                            if (cleaned) setSelectedAmount(null);
                          }}
                        />
                      </div>
                    </div>

                    {/* Dados do beneficiário */}
                    <div
                      style={{
                        backgroundColor: 'var(--color-marfim)',
                        padding: '16px 18px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        fontSize: '0.88rem',
                      }}
                    >
                      <div>
                        <span className="eyebrow" style={{ fontSize: '0.62rem', opacity: 0.65 }}>
                          FAVORECIDO
                        </span>
                        <p style={{ fontWeight: 500 }}>{pixConfig.merchantName}</p>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '10px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <div>
                          <span className="eyebrow" style={{ fontSize: '0.62rem', opacity: 0.65 }}>
                            CHAVE PIX ({pixConfig.keyType.toUpperCase()})
                          </span>
                          <p style={{ wordBreak: 'break-all' }}>{pixConfig.key}</p>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyRawKey}
                          className="pill-btn pill-btn--sm pill-btn--ink"
                          style={{ padding: '6px 14px' }}
                        >
                          {copiedKey ? <Check size={13} /> : <Copy size={13} />}
                          {copiedKey ? 'Chave copiada' : 'Copiar chave'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Coluna Direita: QR Code Oficial + Pix Copia e Cola */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      gap: '18px',
                      backgroundColor: 'var(--color-marfim)',
                      padding: 'clamp(24px, 3.5vw, 36px)',
                    }}
                  >
                    <span className="eyebrow eyebrow--accent">
                      {effectiveAmount
                        ? `QR CODE PIX · ${formatCurrencyBRL(effectiveAmount)}`
                        : 'QR CODE PIX · VALOR LIVRE'}
                    </span>

                    <div
                      style={{
                        backgroundColor: '#FFFFFF',
                        padding: '14px',
                        border: '1px solid var(--border-hairline)',
                        width: '248px',
                        height: '248px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {qrDataUrl ? (
                        <img
                          src={qrDataUrl}
                          alt="QR Code Pix para transferência bancária para Helena e Jonathas"
                          style={{ width: '220px', height: '220px' }}
                        />
                      ) : (
                        <span className="eyebrow">Gerando QR Code...</span>
                      )}
                    </div>

                    <p style={{ fontSize: '0.84rem', opacity: 0.78, maxWidth: '280px' }}>
                      Aponte a câmera do aplicativo do seu banco para o QR Code acima ou copie o
                      código Pix abaixo.
                    </p>

                    <button
                      type="button"
                      onClick={handleCopyPayload}
                      className="pill-btn pill-btn--solid"
                      style={{ width: '100%', maxWidth: '280px' }}
                    >
                      {copiedPayload ? <Check size={16} /> : <Copy size={16} />}
                      {copiedPayload ? 'Código Pix Copiado!' : 'Pix Copia e Cola'}
                    </button>

                    <details style={{ width: '100%', maxWidth: '280px', textAlign: 'left' }}>
                      <summary
                        className="eyebrow"
                        style={{
                          fontSize: '0.64rem',
                          cursor: 'pointer',
                          opacity: 0.65,
                          textAlign: 'center',
                        }}
                      >
                        Ver código BR Code gerado
                      </summary>
                      <code
                        style={{
                          display: 'block',
                          marginTop: '8px',
                          padding: '10px',
                          backgroundColor: '#FFFFFF',
                          fontSize: '0.7rem',
                          wordBreak: 'break-all',
                          lineHeight: 1.4,
                          border: '1px solid var(--border-hairline)',
                        }}
                      >
                        {pixPayload}
                      </code>
                    </details>
                  </div>
                </div>
              )}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
