import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Download, Link2, Trash2, X } from 'lucide-react';
import type { PixConfig } from '../config/weddingConfig';
import { validatePixKey } from '../utils/pix';
import { exportRsvpsToCsv, type RsvpRecord } from '../utils/storage';

interface CoupleAdminModalProps {
  open: boolean;
  onClose: () => void;
  pixConfig: PixConfig;
  onSavePixConfig: (next: PixConfig) => void;
  webhookUrl: string;
  onSaveWebhookUrl: (url: string) => void;
  rsvps: RsvpRecord[];
  onDeleteRsvp: (id: string) => void;
}

export const CoupleAdminModal: React.FC<CoupleAdminModalProps> = ({
  open,
  onClose,
  pixConfig,
  onSavePixConfig,
  webhookUrl,
  onSaveWebhookUrl,
  rsvps,
  onDeleteRsvp,
}) => {
  const [tab, setTab] = useState<'rsvps' | 'pix' | 'integrations'>('rsvps');
  const [draftPix, setDraftPix] = useState<PixConfig>(pixConfig);
  const [draftWebhook, setDraftWebhook] = useState(webhookUrl);
  const [pixError, setPixError] = useState<string | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);
  const [copiedShareLink, setCopiedShareLink] = useState(false);

  const confirmed = rsvps.filter((r) => r.attending === 'yes');
  const declined = rsvps.filter((r) => r.attending === 'no');
  const totalAdults = confirmed.reduce((acc, r) => acc + r.adults, 0);
  const totalChildren = confirmed.reduce((acc, r) => acc + r.children, 0);

  const handleSavePix = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validatePixKey(draftPix.keyType, draftPix.key);
    if (!check.valid) {
      setPixError(check.message || 'Chave Pix inválida.');
      return;
    }
    setPixError(null);
    onSavePixConfig(draftPix);
    setSavedFlag(true);
    window.setTimeout(() => setSavedFlag(false), 2600);
  };

  const handleCopyShareableUrl = async () => {
    const check = validatePixKey(draftPix.keyType, draftPix.key);
    if (!check.valid) {
      setPixError('Salve uma chave Pix válida antes de gerar o link compartilhável.');
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.set('pixType', draftPix.keyType);
    url.searchParams.set('pixKey', draftPix.key.trim());
    url.searchParams.set('pixName', draftPix.merchantName.trim());
    url.searchParams.set('pixCity', draftPix.merchantCity.trim());
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedShareLink(true);
      window.setTimeout(() => setCopiedShareLink(false), 2600);
    } catch {
      // Ignore
    }
  };

  const handleSaveIntegrations = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveWebhookUrl(draftWebhook);
    onSavePixConfig({ ...pixConfig, whatsapp: draftPix.whatsapp });
    setSavedFlag(true);
    window.setTimeout(() => setSavedFlag(false), 2600);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Painel dos Noivos"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="modal-panel"
            style={{ maxWidth: '860px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '16px',
                marginBottom: '24px',
              }}
            >
              <div>
                <span className="eyebrow eyebrow--accent">ÁREA DOS NOIVOS</span>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: '2.1rem',
                    marginTop: '4px',
                  }}
                >
                  Gestão de Presenças &amp; Pix
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="pill-btn pill-btn--sm pill-btn--ink"
                aria-label="Fechar painel"
              >
                <X size={16} />
              </button>
            </div>

            {/* Abas */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '26px' }}>
              <button
                type="button"
                onClick={() => setTab('rsvps')}
                className={`pill-btn pill-btn--sm ${tab === 'rsvps' ? 'pill-btn--active' : 'pill-btn--ink'}`}
              >
                Confirmados ({rsvps.length})
              </button>
              <button
                type="button"
                onClick={() => setTab('pix')}
                className={`pill-btn pill-btn--sm ${tab === 'pix' ? 'pill-btn--active' : 'pill-btn--ink'}`}
              >
                Chave Pix
              </button>
              <button
                type="button"
                onClick={() => setTab('integrations')}
                className={`pill-btn pill-btn--sm ${tab === 'integrations' ? 'pill-btn--active' : 'pill-btn--ink'}`}
              >
                Planilha &amp; WhatsApp
              </button>
            </div>

            {savedFlag && (
              <div
                style={{
                  backgroundColor: 'rgba(25, 60, 53, 0.1)',
                  padding: '10px 14px',
                  marginBottom: '18px',
                  fontSize: '0.88rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Check size={15} />
                Configurações salvas com sucesso!
              </div>
            )}

            {/* ABA 1: CONFIRMADOS (RSVP) */}
            {tab === 'rsvps' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                    gap: '8px',
                  }}
                >
                  <div className="flat-card" style={{ padding: '16px', textAlign: 'center' }}>
                    <span className="eyebrow" style={{ fontSize: '0.62rem' }}>
                      CONFIRMADOS
                    </span>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--color-forest-ink)' }}>
                      {confirmed.length}
                    </p>
                  </div>
                  <div className="flat-card" style={{ padding: '16px', textAlign: 'center' }}>
                    <span className="eyebrow" style={{ fontSize: '0.62rem' }}>
                      ADULTOS
                    </span>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>{totalAdults}</p>
                  </div>
                  <div className="flat-card" style={{ padding: '16px', textAlign: 'center' }}>
                    <span className="eyebrow" style={{ fontSize: '0.62rem' }}>
                      CRIANÇAS
                    </span>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>{totalChildren}</p>
                  </div>
                  <div className="flat-card" style={{ padding: '16px', textAlign: 'center' }}>
                    <span className="eyebrow" style={{ fontSize: '0.62rem' }}>
                      NÃO PODERÃO IR
                    </span>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--color-rosa)' }}>
                      {declined.length}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    disabled={rsvps.length === 0}
                    onClick={() => exportRsvpsToCsv(rsvps)}
                    className="pill-btn pill-btn--sm pill-btn--solid"
                  >
                    <Download size={14} />
                    Exportar Planilha CSV (Excel)
                  </button>
                </div>

                {rsvps.length === 0 ? (
                  <div className="flat-card" style={{ textAlign: 'center', opacity: 0.78 }}>
                    Nenhuma confirmação registrada neste navegador ainda. Para receber confirmações
                    de todos os dispositivos online, configure o Webhook na aba{' '}
                    <strong>Planilha &amp; WhatsApp</strong>.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {rsvps.map((r) => (
                      <div
                        key={r.id}
                        className="flat-card"
                        style={{
                          padding: '16px 20px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          gap: '14px',
                        }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                            <strong>{r.name}</strong>
                            <span
                              className="eyebrow"
                              style={{
                                fontSize: '0.62rem',
                                padding: '3px 10px',
                                borderRadius: '200px',
                                backgroundColor:
                                  r.attending === 'yes'
                                    ? 'rgba(25, 60, 53, 0.12)'
                                    : 'rgba(213, 45, 120, 0.12)',
                                color:
                                  r.attending === 'yes'
                                    ? 'var(--color-forest-ink)'
                                    : 'var(--color-rosa)',
                              }}
                            >
                              {r.attending === 'yes'
                                ? `Sim · ${r.adults}A${r.children > 0 ? ` + ${r.children}C` : ''}`
                                : 'Não comparecerá'}
                            </span>
                          </div>
                          <p style={{ fontSize: '0.84rem', opacity: 0.78 }}>
                            {r.phone}
                            {r.email ? ` · ${r.email}` : ''}
                            {r.dietary && r.dietary !== '—' ? ` · Dieta: ${r.dietary}` : ''}
                          </p>
                          {r.companionNames && (
                            <p style={{ fontSize: '0.84rem' }}>
                              <strong>Acompanhantes:</strong> {r.companionNames}
                            </p>
                          )}
                          {r.message && (
                            <p style={{ fontSize: '0.86rem', fontStyle: 'italic', opacity: 0.85 }}>
                              “{r.message}”
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onDeleteRsvp(r.id)}
                          className="pill-btn pill-btn--sm pill-btn--ink"
                          style={{ padding: '6px 10px' }}
                          aria-label={`Remover confirmação de ${r.name}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ABA 2: CHAVE PIX */}
            {tab === 'pix' && (
              <form onSubmit={handleSavePix} className="flat-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <p style={{ fontSize: '0.9rem', opacity: 0.82 }}>
                  A chave cadastrada aqui gera o QR Code bancário oficial (BACEN/EMV) na seção{' '}
                  <strong>Presente via Pix</strong>. Para deixar fixo para todos os convidados sem
                  depender do navegador, você pode usar o botão <em>Copiar Link com Pix</em> ou
                  salvar em <code>src/config/weddingConfig.ts</code>.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                  <div>
                    <label className="editorial-label">Tipo de Chave</label>
                    <select
                      className="editorial-select"
                      value={draftPix.keyType}
                      onChange={(e) =>
                        setDraftPix((prev) => ({
                          ...prev,
                          keyType: e.target.value as PixConfig['keyType'],
                        }))
                      }
                    >
                      <option value="cpf">CPF</option>
                      <option value="email">E-mail</option>
                      <option value="phone">Celular</option>
                      <option value="evp">Chave Aleatória (EVP)</option>
                      <option value="cnpj">CNPJ</option>
                    </select>
                  </div>
                  <div>
                    <label className="editorial-label">Chave Pix</label>
                    <input
                      type="text"
                      className="editorial-input"
                      value={draftPix.key}
                      onChange={(e) => setDraftPix((prev) => ({ ...prev, key: e.target.value }))}
                      placeholder="Digite a chave Pix"
                    />
                  </div>
                  <div>
                    <label className="editorial-label">Nome do Beneficiário</label>
                    <input
                      type="text"
                      className="editorial-input"
                      maxLength={25}
                      value={draftPix.merchantName}
                      onChange={(e) =>
                        setDraftPix((prev) => ({ ...prev, merchantName: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label className="editorial-label">Cidade</label>
                    <input
                      type="text"
                      className="editorial-input"
                      maxLength={15}
                      value={draftPix.merchantCity}
                      onChange={(e) =>
                        setDraftPix((prev) => ({ ...prev, merchantCity: e.target.value }))
                      }
                    />
                  </div>
                </div>

                {pixError && (
                  <p style={{ color: 'var(--color-rosa)', fontSize: '0.86rem' }}>{pixError}</p>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '6px' }}>
                  <button type="submit" className="pill-btn pill-btn--sm pill-btn--solid">
                    Salvar Chave Pix
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyShareableUrl}
                    className="pill-btn pill-btn--sm pill-btn--ink"
                  >
                    {copiedShareLink ? <Check size={14} /> : <Copy size={14} />}
                    {copiedShareLink ? 'Link Copiado!' : 'Copiar Link com Pix Configurado'}
                  </button>
                </div>
              </form>
            )}

            {/* ABA 3: PLANILHA ONLINE & WHATSAPP */}
            {tab === 'integrations' && (
              <form
                onSubmit={handleSaveIntegrations}
                className="flat-card"
                style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
              >
                <p style={{ fontSize: '0.9rem', opacity: 0.82 }}>
                  Receba cada confirmação de presença automaticamente em uma{' '}
                  <strong>Planilha do Google (gratuita)</strong> ou via{' '}
                  <strong>Formspree</strong>, e habilite o botão de confirmação no WhatsApp dos
                  noivos.
                </p>

                <div>
                  <label className="editorial-label">
                    URL de Webhook (Google Apps Script ou Formspree)
                  </label>
                  <input
                    type="url"
                    className="editorial-input"
                    placeholder="https://script.google.com/macros/s/.../exec"
                    value={draftWebhook}
                    onChange={(e) => setDraftWebhook(e.target.value)}
                  />
                </div>

                <div>
                  <label className="editorial-label">
                    WhatsApp dos Noivos para aviso de RSVP (opcional)
                  </label>
                  <input
                    type="tel"
                    className="editorial-input"
                    placeholder="(51) 99999-9999"
                    value={draftPix.whatsapp || ''}
                    onChange={(e) =>
                      setDraftPix((prev) => ({ ...prev, whatsapp: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <button type="submit" className="pill-btn pill-btn--sm pill-btn--solid">
                    <Link2 size={14} />
                    Salvar Integrações
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
