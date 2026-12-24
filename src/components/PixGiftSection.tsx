import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Heart, Lock, QrCode } from 'lucide-react';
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
  onOpenAdmin: () => void;
  onRegisterGift: (params: { name: string; amount: number; note?: string }) => Promise<void>;
}

const QUICK_AMOUNTS: { label: string; value: number | null }[] = [
  { label: 'Valor livre', value: null },
  { label: 'R$ 100', value: 100 },
  { label: 'R$ 200', value: 200 },
  { label: 'R$ 300', value: 300 },
  { label: 'R$ 500', value: 500 },
];

export const PixGiftSection: React.FC<PixGiftSectionProps> = ({
  pixConfig,
  onOpenAdmin,
  onRegisterGift,
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customInput, setCustomInput] = useState('');
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  // Registro opcional de quem presenteou (alimenta o painel dos noivos)
  const [showGiftLog, setShowGiftLog] = useState(false);
  const [giverName, setGiverName] = useState('');
  const [giverAmount, setGiverAmount] = useState('');
  const [giverNote, setGiverNote] = useState('');
  const [savingGift, setSavingGift] = useState(false);
  const [giftSaved, setGiftSaved] = useState(false);

  const hasValidSavedKey = useMemo(
    () => validatePixKey(pixConfig.keyType, pixConfig.key).valid,
    [pixConfig.keyType, pixConfig.key]
  );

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

  const handleCopyPayload = async () => {
    if (!pixPayload) return;
    try {
      await navigator.clipboard.writeText(pixPayload);
      setCopiedPayload(true);
      window.setTimeout(() => setCopiedPayload(false), 2600);
    } catch {
      // Fallback silencioso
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
      // Fallback silencioso
    }
  };

  const handleSubmitGiftRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!giverName.trim()) return;
    const rawAmount = giverAmount.trim()
      ? Number(giverAmount.replace(/\./g, '').replace(',', '.'))
      : effectiveAmount || 0;
    setSavingGift(true);
    await onRegisterGift({
      name: giverName.trim(),
      amount: Number.isFinite(rawAmount) ? rawAmount : 0,
      note: giverNote.trim(),
    });
    setSavingGift(false);
    setGiftSaved(true);
    setGiverName('');
    setGiverAmount('');
    setGiverNote('');
    window.setTimeout(() => setGiftSaved(false), 4000);
  };

  return (
    <section id="pix" className="section section--blush">
      <div className="botanical-corner botanical-corner--bl animate-sway-delayed" style={{ opacity: 0.42 }}>
        <TulipCluster variant="bl" />
      </div>

      <div className="container container--narrow" style={{ position: 'relative', zIndex: 2 }}>
        <EditorialReveal className="section-header">
          <EditorialLineIcon name="pix" size={56} />
          <span className="eyebrow eyebrow--accent">CARINHO PARA OS NOIVOS</span>
          <h2 className="section-heading">PRESENTE</h2>
          <div className="section-divider" />
          <p className="section-subheading" style={{ maxWidth: '640px' }}>
            A sua presença à sombra da figueira já é o nosso maior presente.
          </p>
        </EditorialReveal>

        <EditorialReveal delay={0.08}>
          <p className="editorial-prose" style={{ textAlign: 'center', marginBottom: '36px' }}>
            Não montamos lista tradicional de presentes — para nós, o mais importante é celebrar
            junto com quem amamos. Se ainda assim você desejar nos presentear com algum mimo para a
            nossa nova fase, deixamos abaixo o nosso Pix para contribuir com o valor que o seu
            coração escolher.
          </p>
        </EditorialReveal>

        <EditorialReveal delay={0.14}>
          <div className="editorial-grid-frame">
            <div className="flat-card pix-card">
              {!hasValidSavedKey ? (
                <div
                  style={{
                    textAlign: 'center',
                    paddingBlock: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '16px',
                  }}
                >
                  <QrCode size={32} style={{ color: 'var(--color-rosa)' }} />
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 400,
                      fontSize: 'clamp(1.6rem, 4vw, 2.1rem)',
                    }}
                  >
                    Chave Pix ainda não configurada
                  </h3>
                  <p style={{ maxWidth: '460px', fontSize: '0.95rem', opacity: 0.82 }}>
                    Os noivos podem cadastrar a chave Pix diretamente pela{' '}
                    <strong>Área dos Noivos</strong> para ativar automaticamente o QR Code bancário
                    nesta seção.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="pill-btn pill-btn--sm pill-btn--ink"
                  >
                    <Lock size={14} />
                    Entrar na Área dos Noivos
                  </button>
                </div>
              ) : (
                <>
                  <div className="split-2 pix-layout">
                    {/* Coluna Esquerda: Valor Livre + Dados da Conta */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
                      <div>
                        <span className="eyebrow eyebrow--accent">VALOR À SUA ESCOLHA</span>
                        <h3
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 400,
                            fontSize: 'clamp(1.65rem, 4vw, 1.95rem)',
                            lineHeight: 1.15,
                            marginTop: '8px',
                          }}
                        >
                          Cada um faz o Pix que quiser
                        </h3>
                        <p style={{ fontSize: '0.93rem', opacity: 0.8, marginTop: '8px' }}>
                          Deixe em <strong>Valor livre</strong> para digitar a quantia diretamente no
                          app do seu banco, ou escolha/digite um valor abaixo para preencher no QR
                          Code.
                        </p>
                      </div>

                      <div className="pix-quick-pills">
                        {QUICK_AMOUNTS.map((opt) => {
                          const isActive = !customInput.trim() && selectedAmount === opt.value;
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

                      <div
                        style={{
                          backgroundColor: 'var(--color-marfim)',
                          padding: '16px 18px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          fontSize: '0.88rem',
                        }}
                      >
                        <div>
                          <span className="eyebrow" style={{ fontSize: '0.62rem', opacity: 0.65 }}>
                            FAVORECIDO
                          </span>
                          <p style={{ fontWeight: 500, overflowWrap: 'anywhere' }}>
                            {pixConfig.merchantName}
                          </p>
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
                          <div style={{ minWidth: 0 }}>
                            <span className="eyebrow" style={{ fontSize: '0.62rem', opacity: 0.65 }}>
                              CHAVE PIX ({pixConfig.keyType.toUpperCase()})
                            </span>
                            <p style={{ overflowWrap: 'anywhere' }}>{pixConfig.key}</p>
                          </div>
                          <button
                            type="button"
                            onClick={handleCopyRawKey}
                            className="pill-btn pill-btn--sm pill-btn--ink"
                            style={{ padding: '6px 14px' }}
                          >
                            {copiedKey ? <Check size={13} /> : <Copy size={13} />}
                            {copiedKey ? 'Copiada' : 'Copiar chave'}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Coluna Direita: QR Code Oficial + Pix Copia e Cola */}
                    <div className="pix-qr-box">
                      <span className="eyebrow eyebrow--accent">
                        {effectiveAmount
                          ? `QR CODE PIX · ${formatCurrencyBRL(effectiveAmount)}`
                          : 'QR CODE PIX · VALOR LIVRE'}
                      </span>

                      <div className="pix-qr-frame">
                        {qrDataUrl ? (
                          <img
                            src={qrDataUrl}
                            alt="QR Code Pix para transferência bancária para Helena e Jonathas"
                            className="pix-qr-img"
                          />
                        ) : (
                          <span className="eyebrow">Gerando QR Code...</span>
                        )}
                      </div>

                      <p style={{ fontSize: '0.84rem', opacity: 0.78, maxWidth: '280px' }}>
                        Aponte a câmera do app do seu banco para o QR Code acima ou use o botão
                        abaixo.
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
                            overflowWrap: 'anywhere',
                            lineHeight: 1.4,
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          {pixPayload}
                        </code>
                      </details>
                    </div>
                  </div>

                  {/* Opcional: Convidado informa que enviou presente para registro privado dos noivos */}
                  <div
                    style={{
                      marginTop: '28px',
                      paddingTop: '22px',
                      borderTop: '1px solid var(--border-hairline)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <p style={{ fontSize: '0.9rem', opacity: 0.84 }}>
                        Já fez o seu Pix? Se quiser, avise seu nome e valor para agradecermos com
                        carinho.
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowGiftLog((prev) => !prev)}
                        className="pill-btn pill-btn--sm pill-btn--ink"
                      >
                        <Heart size={13} />
                        {showGiftLog ? 'Fechar' : 'Avisar os noivos'}
                      </button>
                    </div>

                    {giftSaved && (
                      <p
                        style={{
                          marginTop: '14px',
                          fontSize: '0.9rem',
                          color: 'var(--color-forest-ink)',
                          fontWeight: 500,
                        }}
                      >
                        ✓ Obrigado pelo carinho! Registramos o seu aviso para Helena e Jonathas.
                      </p>
                    )}

                    {showGiftLog && (
                      <form
                        onSubmit={handleSubmitGiftRecord}
                        style={{
                          marginTop: '18px',
                          backgroundColor: 'var(--color-marfim)',
                          padding: '20px',
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                          gap: '14px',
                        }}
                      >
                        <div>
                          <label htmlFor="gift-giver-name" className="editorial-label">
                            Seu nome *
                          </label>
                          <input
                            id="gift-giver-name"
                            type="text"
                            className="editorial-input"
                            placeholder="Nome completo"
                            value={giverName}
                            onChange={(e) => setGiverName(e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="gift-giver-amount" className="editorial-label">
                            Valor enviado (R$)
                          </label>
                          <input
                            id="gift-giver-amount"
                            type="text"
                            inputMode="decimal"
                            className="editorial-input"
                            placeholder={
                              effectiveAmount ? String(effectiveAmount).replace('.', ',') : 'Ex.: 200,00'
                            }
                            value={giverAmount}
                            onChange={(e) =>
                              setGiverAmount(e.target.value.replace(/[^0-9.,]/g, ''))
                            }
                          />
                        </div>
                        <div>
                          <label htmlFor="gift-giver-note" className="editorial-label">
                            Recado (opcional)
                          </label>
                          <input
                            id="gift-giver-note"
                            type="text"
                            className="editorial-input"
                            placeholder="Com carinho!"
                            value={giverNote}
                            onChange={(e) => setGiverNote(e.target.value)}
                          />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                          <button
                            type="submit"
                            disabled={savingGift}
                            className="pill-btn pill-btn--sm pill-btn--solid"
                          >
                            {savingGift ? 'Enviando...' : 'Registrar aviso para os noivos'}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
