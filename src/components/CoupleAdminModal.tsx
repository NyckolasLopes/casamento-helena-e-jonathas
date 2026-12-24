import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  Database,
  Download,
  Link2,
  Lock,
  LogOut,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type { PixConfig } from '../config/weddingConfig';
import { isSupabaseConfigured } from '../lib/supabase';
import { formatCurrencyBRL, generatePixPayload, validatePixKey } from '../utils/pix';
import {
  exportRsvpsToCsv,
  type CoupleSession,
  type RsvpRecord,
} from '../utils/storage';

interface CoupleAdminModalProps {
  open: boolean;
  onClose: () => void;
  session: CoupleSession | null;
  onLogin: (email: string, password: string) => Promise<{ error?: string }>;
  onLogout: () => Promise<void>;
  pixConfig: PixConfig;
  onSavePixConfig: (next: PixConfig) => Promise<{ error?: string }>;
  webhookUrl: string;
  onSaveWebhookUrl: (url: string) => void;
  rsvps: RsvpRecord[];
  onUpdateRsvpGift: (
    id: string,
    giftAmount: number,
    giftConfirmed: boolean,
    giftNote: string
  ) => Promise<void>;
  onDeleteRsvp: (id: string) => Promise<void>;
}

interface GiftDraft {
  amount: string;
  confirmed: boolean;
  note: string;
}

export const CoupleAdminModal: React.FC<CoupleAdminModalProps> = ({
  open,
  onClose,
  session,
  onLogin,
  onLogout,
  pixConfig,
  onSavePixConfig,
  webhookUrl,
  onSaveWebhookUrl,
  rsvps,
  onUpdateRsvpGift,
  onDeleteRsvp,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<'rsvps' | 'pix' | 'integrations'>('rsvps');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'yes' | 'gifts'>('all');

  const [draftPix, setDraftPix] = useState<PixConfig>(pixConfig);
  const [draftWebhook, setDraftWebhook] = useState(webhookUrl);
  const [pixError, setPixError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [copiedShareLink, setCopiedShareLink] = useState(false);
  const [previewQr, setPreviewQr] = useState('');

  // Rascunhos inline de valor de presente por convidado
  const [giftDrafts, setGiftDrafts] = useState<Record<string, GiftDraft>>({});
  const [savingGuestId, setSavingGuestId] = useState<string | null>(null);

  useEffect(() => {
    setDraftPix(pixConfig);
  }, [pixConfig]);

  useEffect(() => {
    setDraftWebhook(webhookUrl);
  }, [webhookUrl]);

  useEffect(() => {
    const nextDrafts: Record<string, GiftDraft> = {};
    for (const r of rsvps) {
      nextDrafts[r.id] = {
        amount: r.giftAmount > 0 ? String(r.giftAmount).replace('.', ',') : '',
        confirmed: Boolean(r.giftConfirmed),
        note: r.giftNote || '',
      };
    }
    setGiftDrafts(nextDrafts);
  }, [rsvps]);

  // Preview instantâneo do QR Code dentro da aba Chave Pix
  useEffect(() => {
    let active = true;
    const valid = validatePixKey(draftPix.keyType, draftPix.key).valid;
    if (!valid) {
      setPreviewQr('');
      return;
    }
    const payload = generatePixPayload({
      keyType: draftPix.keyType,
      key: draftPix.key,
      merchantName: draftPix.merchantName,
      merchantCity: draftPix.merchantCity,
      txid: draftPix.txid || 'CASAMENTOHEJ',
    });
    QRCode.toDataURL(payload, {
      width: 220,
      margin: 3,
      color: { dark: '#1E2735', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) setPreviewQr(url);
      })
      .catch(() => {
        if (active) setPreviewQr('');
      });
    return () => {
      active = false;
    };
  }, [draftPix]);

  const confirmed = useMemo(() => rsvps.filter((r) => r.attending === 'yes'), [rsvps]);
  const declined = useMemo(() => rsvps.filter((r) => r.attending === 'no'), [rsvps]);
  const totalAdults = useMemo(() => confirmed.reduce((acc, r) => acc + r.adults, 0), [confirmed]);
  const totalChildren = useMemo(
    () => confirmed.reduce((acc, r) => acc + r.children, 0),
    [confirmed]
  );
  const totalGifts = useMemo(
    () => rsvps.reduce((acc, r) => acc + (Number(r.giftAmount) || 0), 0),
    [rsvps]
  );

  const filteredRsvps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rsvps.filter((r) => {
      if (filterMode === 'yes' && r.attending !== 'yes') return false;
      if (filterMode === 'gifts' && !(r.giftAmount > 0)) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.companionNames.toLowerCase().includes(q)
      );
    });
  }, [rsvps, searchQuery, filterMode]);

  const flashNotice = (msg: string) => {
    setSavedNotice(msg);
    window.setTimeout(() => setSavedNotice(null), 3000);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoggingIn(true);
    const res = await onLogin(email, password);
    setLoggingIn(false);
    if (res.error) {
      setAuthError(res.error);
    } else {
      setPassword('');
    }
  };

  const handleSavePix = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = validatePixKey(draftPix.keyType, draftPix.key);
    if (!check.valid) {
      setPixError(check.message || 'Chave Pix inválida.');
      return;
    }
    setPixError(null);
    const res = await onSavePixConfig({
      ...draftPix,
      key: draftPix.key.trim(),
      merchantName: (draftPix.merchantName || 'HELENA E JONATHAS').trim(),
      merchantCity: (draftPix.merchantCity || 'PORTO ALEGRE').trim(),
      txid: (draftPix.txid || 'CASAMENTOHEJ').trim(),
    });
    if (res.error) {
      setPixError(res.error);
    } else {
      flashNotice('Chave Pix salva e QR Code bancário atualizado!');
    }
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

  const handleSaveGuestGift = async (id: string) => {
    const draft = giftDrafts[id];
    if (!draft) return;
    const parsedAmount = draft.amount.trim()
      ? Number(draft.amount.replace(/\./g, '').replace(',', '.'))
      : 0;
    const safeAmount = Number.isFinite(parsedAmount) && parsedAmount >= 0 ? parsedAmount : 0;
    setSavingGuestId(id);
    await onUpdateRsvpGift(id, safeAmount, draft.confirmed, draft.note);
    setSavingGuestId(null);
    flashNotice('Valor do presente atualizado!');
  };

  const handleSaveIntegrations = async (e: React.FormEvent) => {
    e.preventDefault();
    onSaveWebhookUrl(draftWebhook);
    await onSavePixConfig({ ...pixConfig, whatsapp: draftPix.whatsapp });
    flashNotice('Configurações de integração salvas!');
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
          aria-label="Área dos Noivos"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="modal-panel"
            style={{ maxWidth: session ? '920px' : '460px' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabeçalho do Modal */}
            <div className="admin-header">
              <div>
                <span className="eyebrow eyebrow--accent">ÁREA DOS NOIVOS</span>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: 'clamp(1.65rem, 4vw, 2.15rem)',
                    marginTop: '4px',
                  }}
                >
                  {session ? 'Confirmados, Presentes & Pix' : 'Acesso Restrito'}
                </h2>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {session && (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="pill-btn pill-btn--sm pill-btn--ink"
                    title="Sair da Área dos Noivos"
                  >
                    <LogOut size={14} />
                    Sair
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="pill-btn pill-btn--sm pill-btn--ink"
                  aria-label="Fechar painel"
                  style={{ padding: '8px 12px' }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* =========================================================
                TELA DE LOGIN (antes de acessar os dados dos convidados)
                ========================================================= */}
            {!session ? (
              <form
                onSubmit={handleLoginSubmit}
                className="flat-card"
                style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.8 }}>
                  <Lock size={16} style={{ color: 'var(--color-rosa)' }} />
                  <p style={{ fontSize: '0.9rem' }}>
                    Entre com o acesso dos noivos para visualizar confirmados, valores de presentes
                    e configurar a chave Pix.
                  </p>
                </div>

                <div>
                  <label htmlFor="admin-email" className="editorial-label">
                    E-mail
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="username"
                    className="editorial-input"
                    placeholder="helena@casamento.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="admin-password" className="editorial-label">
                    Senha
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    className="editorial-input"
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {authError && (
                  <p role="alert" style={{ color: 'var(--color-rosa)', fontSize: '0.88rem', fontWeight: 500 }}>
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loggingIn}
                  className="pill-btn pill-btn--solid"
                  style={{ width: '100%' }}
                >
                  {loggingIn ? 'Entrando...' : 'Entrar na Área dos Noivos'}
                </button>

                <div
                  style={{
                    fontSize: '0.78rem',
                    opacity: 0.72,
                    borderTop: '1px solid var(--border-hairline)',
                    paddingTop: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <Database size={14} />
                  <span>
                    {isSupabaseConfigured
                      ? 'Autenticação conectada via Supabase Auth.'
                      : 'Modo local ativo (demo: helena@casamento.com / 24042027). Conecte o Supabase para login e dados na nuvem.'}
                  </span>
                </div>
              </form>
            ) : (
              /* =========================================================
                 PAINEL AUTENTICADO DOS NOIVOS
                 ========================================================= */
              <>
                <div className="admin-tabs">
                  <button
                    type="button"
                    onClick={() => setTab('rsvps')}
                    className={`pill-btn pill-btn--sm ${
                      tab === 'rsvps' ? 'pill-btn--active' : 'pill-btn--ink'
                    }`}
                  >
                    Confirmados &amp; Presentes ({rsvps.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('pix')}
                    className={`pill-btn pill-btn--sm ${
                      tab === 'pix' ? 'pill-btn--active' : 'pill-btn--ink'
                    }`}
                  >
                    Chave Pix
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('integrations')}
                    className={`pill-btn pill-btn--sm ${
                      tab === 'integrations' ? 'pill-btn--active' : 'pill-btn--ink'
                    }`}
                  >
                    Supabase &amp; WhatsApp
                  </button>
                </div>

                {savedNotice && (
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
                    {savedNotice}
                  </div>
                )}

                {/* ABA 1: CONFIRMADOS + DADOS + VALOR DE PRESENTE POR PESSOA */}
                {tab === 'rsvps' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div className="admin-kpi-grid">
                      <div className="flat-card admin-kpi">
                        <span className="eyebrow" style={{ fontSize: '0.6rem' }}>
                          CONFIRMADOS
                        </span>
                        <p className="admin-kpi__val" style={{ color: 'var(--color-forest-ink)' }}>
                          {confirmed.length}
                        </p>
                      </div>
                      <div className="flat-card admin-kpi">
                        <span className="eyebrow" style={{ fontSize: '0.6rem' }}>
                          ADULTOS
                        </span>
                        <p className="admin-kpi__val">{totalAdults}</p>
                      </div>
                      <div className="flat-card admin-kpi">
                        <span className="eyebrow" style={{ fontSize: '0.6rem' }}>
                          CRIANÇAS
                        </span>
                        <p className="admin-kpi__val">{totalChildren}</p>
                      </div>
                      <div className="flat-card admin-kpi">
                        <span className="eyebrow" style={{ fontSize: '0.6rem' }}>
                          AUSENTES
                        </span>
                        <p className="admin-kpi__val" style={{ color: 'var(--color-rosa)' }}>
                          {declined.length}
                        </p>
                      </div>
                      <div className="flat-card admin-kpi admin-kpi--highlight">
                        <span className="eyebrow eyebrow--accent" style={{ fontSize: '0.6rem' }}>
                          TOTAL PRESENTES
                        </span>
                        <p className="admin-kpi__val" style={{ fontSize: '1.45rem' }}>
                          {formatCurrencyBRL(totalGifts)}
                        </p>
                      </div>
                    </div>

                    {/* Barra de busca, filtros e exportação CSV */}
                    <div className="admin-toolbar">
                      <div style={{ position: 'relative', flex: '1 1 220px' }}>
                        <Search
                          size={15}
                          style={{
                            position: 'absolute',
                            left: '12px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            opacity: 0.55,
                          }}
                        />
                        <input
                          type="search"
                          className="editorial-input"
                          style={{ paddingLeft: '36px', paddingBlock: '10px' }}
                          placeholder="Buscar convidado..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        <button
                          type="button"
                          onClick={() => setFilterMode('all')}
                          className={`pill-btn pill-btn--sm ${
                            filterMode === 'all' ? 'pill-btn--active' : 'pill-btn--ink'
                          }`}
                        >
                          Todos
                        </button>
                        <button
                          type="button"
                          onClick={() => setFilterMode('yes')}
                          className={`pill-btn pill-btn--sm ${
                            filterMode === 'yes' ? 'pill-btn--active' : 'pill-btn--ink'
                          }`}
                        >
                          Sim
                        </button>
                        <button
                          type="button"
                          onClick={() => setFilterMode('gifts')}
                          className={`pill-btn pill-btn--sm ${
                            filterMode === 'gifts' ? 'pill-btn--active' : 'pill-btn--ink'
                          }`}
                        >
                          Com Presente
                        </button>
                        <button
                          type="button"
                          disabled={rsvps.length === 0}
                          onClick={() => exportRsvpsToCsv(rsvps)}
                          className="pill-btn pill-btn--sm pill-btn--solid"
                        >
                          <Download size={14} />
                          Exportar CSV
                        </button>
                      </div>
                    </div>

                    {filteredRsvps.length === 0 ? (
                      <div className="flat-card" style={{ textAlign: 'center', opacity: 0.78 }}>
                        Nenhum convidado encontrado. As confirmações enviadas no formulário do site
                        aparecerão aqui com todos os dados e o campo de valor de presente.
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {filteredRsvps.map((r) => {
                          const draft = giftDrafts[r.id] || {
                            amount: '',
                            confirmed: false,
                            note: '',
                          };
                          return (
                            <div key={r.id} className="flat-card admin-guest-card">
                              <div className="admin-guest-card__top">
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                    <strong style={{ fontSize: '1.02rem' }}>{r.name}</strong>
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
                                        ? `Confirmado · ${r.adults}A${
                                            r.children > 0 ? ` + ${r.children}C` : ''
                                          }`
                                        : 'Não comparecerá'}
                                    </span>
                                  </div>

                                  <p style={{ fontSize: '0.84rem', opacity: 0.8, overflowWrap: 'anywhere' }}>
                                    {r.phone || 'Sem telefone'}
                                    {r.email ? ` · ${r.email}` : ''}
                                    {r.dietary && r.dietary !== '—' ? ` · Dieta: ${r.dietary}` : ''}
                                  </p>

                                  {r.companionNames && (
                                    <p style={{ fontSize: '0.84rem' }}>
                                      <strong>Acompanhantes:</strong> {r.companionNames}
                                    </p>
                                  )}

                                  {r.message && (
                                    <p style={{ fontSize: '0.86rem', fontStyle: 'italic', opacity: 0.86 }}>
                                      “{r.message}”
                                    </p>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => onDeleteRsvp(r.id)}
                                  className="pill-btn pill-btn--sm pill-btn--ink"
                                  style={{ padding: '6px 10px', flexShrink: 0 }}
                                  aria-label={`Remover ${r.name}`}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>

                              {/* Campo de Valor do Presente por Pessoa */}
                              <div className="admin-gift-row">
                                <div style={{ minWidth: 0 }}>
                                  <label className="editorial-label" style={{ marginBottom: '4px' }}>
                                    Valor do presente (R$)
                                  </label>
                                  <input
                                    type="text"
                                    inputMode="decimal"
                                    className="editorial-input"
                                    style={{ paddingBlock: '8px' }}
                                    placeholder="0,00"
                                    value={draft.amount}
                                    onChange={(e) =>
                                      setGiftDrafts((prev) => ({
                                        ...prev,
                                        [r.id]: {
                                          ...draft,
                                          amount: e.target.value.replace(/[^0-9.,]/g, ''),
                                        },
                                      }))
                                    }
                                  />
                                </div>

                                <div style={{ minWidth: 0 }}>
                                  <label className="editorial-label" style={{ marginBottom: '4px' }}>
                                    Observação do presente
                                  </label>
                                  <input
                                    type="text"
                                    className="editorial-input"
                                    style={{ paddingBlock: '8px' }}
                                    placeholder="Ex.: Pix recebido no Nubank"
                                    value={draft.note}
                                    onChange={(e) =>
                                      setGiftDrafts((prev) => ({
                                        ...prev,
                                        [r.id]: { ...draft, note: e.target.value },
                                      }))
                                    }
                                  />
                                </div>

                                <label
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    fontSize: '0.84rem',
                                    cursor: 'pointer',
                                    alignSelf: 'end',
                                    paddingBottom: '10px',
                                  }}
                                >
                                  <input
                                    type="checkbox"
                                    checked={draft.confirmed}
                                    onChange={(e) =>
                                      setGiftDrafts((prev) => ({
                                        ...prev,
                                        [r.id]: { ...draft, confirmed: e.target.checked },
                                      }))
                                    }
                                    style={{ accentColor: 'var(--color-rosa)' }}
                                  />
                                  Recebido
                                </label>

                                <button
                                  type="button"
                                  disabled={savingGuestId === r.id}
                                  onClick={() => handleSaveGuestGift(r.id)}
                                  className="pill-btn pill-btn--sm pill-btn--solid"
                                  style={{ alignSelf: 'end' }}
                                >
                                  <Save size={13} />
                                  {savingGuestId === r.id ? 'Salvando...' : 'Salvar'}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* ABA 2: CHAVE PIX + PREVIEW QR CODE */}
                {tab === 'pix' && (
                  <form
                    onSubmit={handleSavePix}
                    className="flat-card"
                    style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
                  >
                    <p style={{ fontSize: '0.9rem', opacity: 0.82 }}>
                      A chave cadastrada aqui gera o QR Code bancário oficial (padrão BACEN/EMV) na
                      seção <strong>Presente</strong>, permitindo transferências diretas para a sua
                      conta em qualquer banco.
                    </p>

                    <div className="split-2" style={{ gap: '20px', alignItems: 'start' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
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
                            onChange={(e) =>
                              setDraftPix((prev) => ({ ...prev, key: e.target.value }))
                            }
                            placeholder="Digite a chave Pix"
                            required
                          />
                        </div>
                        <div>
                          <label className="editorial-label">Nome do Beneficiário (até 25 letras)</label>
                          <input
                            type="text"
                            className="editorial-input"
                            maxLength={25}
                            value={draftPix.merchantName}
                            onChange={(e) =>
                              setDraftPix((prev) => ({ ...prev, merchantName: e.target.value }))
                            }
                            required
                          />
                        </div>
                        <div>
                          <label className="editorial-label">Cidade (até 15 letras)</label>
                          <input
                            type="text"
                            className="editorial-input"
                            maxLength={15}
                            value={draftPix.merchantCity}
                            onChange={(e) =>
                              setDraftPix((prev) => ({ ...prev, merchantCity: e.target.value }))
                            }
                            required
                          />
                        </div>
                      </div>

                      <div
                        style={{
                          backgroundColor: 'var(--color-marfim)',
                          padding: '20px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          textAlign: 'center',
                          gap: '12px',
                        }}
                      >
                        <span className="eyebrow eyebrow--accent">PRÉVIA DO QR CODE</span>
                        {previewQr ? (
                          <img
                            src={previewQr}
                            alt="Prévia do QR Code Pix"
                            style={{
                              width: '180px',
                              height: '180px',
                              backgroundColor: '#FFFFFF',
                              padding: '8px',
                              border: '1px solid var(--border-hairline)',
                            }}
                          />
                        ) : (
                          <p style={{ fontSize: '0.84rem', opacity: 0.72, paddingBlock: '40px' }}>
                            Preencha uma chave Pix válida para visualizar o QR Code bancário.
                          </p>
                        )}
                        <p style={{ fontSize: '0.78rem', opacity: 0.72 }}>
                          Aponte a câmera do seu banco para testar antes de divulgar o site.
                        </p>
                      </div>
                    </div>

                    {pixError && (
                      <p style={{ color: 'var(--color-rosa)', fontSize: '0.86rem' }}>{pixError}</p>
                    )}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      <button type="submit" className="pill-btn pill-btn--sm pill-btn--solid">
                        Salvar Chave Pix
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyShareableUrl}
                        className="pill-btn pill-btn--sm pill-btn--ink"
                      >
                        {copiedShareLink ? <Check size={14} /> : <Copy size={14} />}
                        {copiedShareLink ? 'Link Copiado!' : 'Copiar Link com Pix'}
                      </button>
                    </div>
                  </form>
                )}

                {/* ABA 3: SUPABASE & WHATSAPP */}
                {tab === 'integrations' && (
                  <form
                    onSubmit={handleSaveIntegrations}
                    className="flat-card"
                    style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                  >
                    <div
                      style={{
                        backgroundColor: 'var(--color-marfim)',
                        padding: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Database size={16} style={{ color: isSupabaseConfigured ? 'var(--color-forest-ink)' : 'var(--color-rosa)' }} />
                        <strong style={{ fontSize: '0.92rem' }}>
                          {isSupabaseConfigured
                            ? 'Supabase Conectado (Banco de Dados & Login na Nuvem)'
                            : 'Supabase ainda não conectado (Modo Local)'}
                        </strong>
                      </div>
                      <p style={{ fontSize: '0.84rem', opacity: 0.8 }}>
                        {isSupabaseConfigured
                          ? 'Todas as confirmações de presença, valores de presentes e a chave Pix são salvos em tempo real no PostgreSQL do Supabase.'
                          : 'Para que confirmações feitas no celular dos convidados apareçam aqui no seu acesso, crie um projeto gratuito no Supabase, execute supabase/schema.sql e adicione VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no deploy (Vercel/Netlify).'}
                      </p>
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
                      <label className="editorial-label">
                        Webhook extra (Google Sheets / Formspree — opcional)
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
                      <button type="submit" className="pill-btn pill-btn--sm pill-btn--solid">
                        <Link2 size={14} />
                        Salvar Configurações
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
