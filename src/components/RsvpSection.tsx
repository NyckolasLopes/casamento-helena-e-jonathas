import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarPlus, Check, Heart, MessageCircle, Send, Users } from 'lucide-react';
import { WEDDING_INFO, type PixConfig } from '../config/weddingConfig';
import type { GuestbookEntry, RsvpRecord } from '../utils/storage';
import { EditorialLineIcon } from './BotanicalArt';
import { EditorialReveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

interface RsvpSectionProps {
  pixConfig: PixConfig;
  webhookUrl: string;
  onAddRsvp: (record: RsvpRecord) => void;
  guestbook: GuestbookEntry[];
  onAddGuestbook: (entry: GuestbookEntry) => void;
}

const DIETARY_OPTIONS = [
  'Nenhuma restrição',
  'Vegetariano(a)',
  'Vegano(a)',
  'Sem glúten',
  'Sem lactose',
  'Outra (informar no recado)',
];

function buildGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Casamento Helena e Jonathas — À sombra da figueira',
    dates: '20270424T190000Z/20270425T040000Z',
    details:
      'Celebração do casamento de Helena e Jonathas no Sítio da Figueira. Toda grande história encontra um lugar para florescer.',
    location: WEDDING_INFO.venue.fullAddress,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export const RsvpSection: React.FC<RsvpSectionProps> = ({
  pixConfig,
  webhookUrl,
  onAddRsvp,
  guestbook,
  onAddGuestbook,
}) => {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [companionNames, setCompanionNames] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [dietary, setDietary] = useState(DIETARY_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [publishToWall, setPublishToWall] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<RsvpRecord | null>(null);

  // Formulário independente do Mural de Recados
  const [wallName, setWallName] = useState('');
  const [wallRelation, setWallRelation] = useState('');
  const [wallMessage, setWallMessage] = useState('');
  const [wallSuccess, setWallSuccess] = useState(false);

  const handleSubmitRsvp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSubmitting(true);
    const record: RsvpRecord = {
      id: `rsvp_${Date.now()}`,
      name: name.trim(),
      attending,
      adults: attending === 'yes' ? adults : 0,
      children: attending === 'yes' ? children : 0,
      companionNames: attending === 'yes' ? companionNames.trim() : '',
      phone: phone.trim(),
      email: email.trim(),
      dietary: attending === 'yes' ? dietary : '—',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    onAddRsvp(record);

    if (publishToWall && message.trim()) {
      onAddGuestbook({
        id: `msg_${Date.now()}`,
        name: name.trim(),
        relation: attending === 'yes' ? 'Presença confirmada' : 'Com carinho',
        message: message.trim(),
        createdAt: new Date().toISOString(),
      });
    }

    // Integração opcional com Webhook (Google Sheets Apps Script ou Formspree)
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          mode: 'no-cors',
          body: JSON.stringify(record),
        });
      } catch {
        // Mantém salvo localmente mesmo se webhook estiver indisponível
      }
    }

    setSubmitting(false);
    setSubmittedRecord(record);
  };

  const resetRsvp = () => {
    setSubmittedRecord(null);
    setName('');
    setAttending('yes');
    setAdults(1);
    setChildren(0);
    setCompanionNames('');
    setPhone('');
    setEmail('');
    setDietary(DIETARY_OPTIONS[0]);
    setMessage('');
  };

  const handleAddWallOnly = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wallName.trim() || !wallMessage.trim()) return;
    onAddGuestbook({
      id: `msg_${Date.now()}`,
      name: wallName.trim(),
      relation: wallRelation.trim() || 'Convidado(a)',
      message: wallMessage.trim(),
      createdAt: new Date().toISOString(),
    });
    setWallName('');
    setWallRelation('');
    setWallMessage('');
    setWallSuccess(true);
    window.setTimeout(() => setWallSuccess(false), 3000);
  };

  const whatsappConfirmLink = (() => {
    if (!submittedRecord || !pixConfig.whatsapp) return '';
    const digits = pixConfig.whatsapp.replace(/\D/g, '');
    if (!digits) return '';
    const phoneWithCountry = digits.startsWith('55') ? digits : `55${digits}`;
    const summary =
      submittedRecord.attending === 'yes'
        ? `Olá Helena e Jonathas! Confirmei minha presença no casamento (24/04/2027): ${submittedRecord.name} — ${submittedRecord.adults} adulto(s)${
            submittedRecord.children > 0 ? ` e ${submittedRecord.children} criança(s)` : ''
          }.${submittedRecord.companionNames ? ` Acompanhantes: ${submittedRecord.companionNames}.` : ''}`
        : `Olá Helena e Jonathas! Registrei no site que infelizmente não poderei comparecer (${submittedRecord.name}), mas envio todo o meu carinho!`;
    return `https://wa.me/${phoneWithCountry}?text=${encodeURIComponent(summary)}`;
  })();

  return (
    <section id="rsvp" className="section">
      <div className="container container--narrow">
        <EditorialReveal className="section-header">
          <EditorialLineIcon name="rsvp" size={56} />
          <span className="eyebrow eyebrow--accent">CONFIRMAÇÃO DE PRESENÇA</span>
          <h2 className="section-heading">FAÇA PARTE DO NOSSO DIA</h2>
          <div className="section-divider" />
          <p className="section-subheading" style={{ maxWidth: '600px' }}>
            Faça parte da nossa história de amor — confirme sua presença para que possamos receber
            você com todo carinho.
          </p>
        </EditorialReveal>

        <EditorialReveal delay={0.1}>
          <div className="editorial-grid-frame">
            <div className="flat-card" style={{ padding: 'clamp(28px, 5vw, 52px)' }}>
              <AnimatePresence mode="wait">
                {submittedRecord ? (
                  <motion.div
                    key="rsvp-success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    style={{
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '18px',
                      paddingBlock: '16px',
                    }}
                  >
                    <div
                      style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '200px',
                        border: '1.5px solid var(--color-rosa)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-rosa)',
                      }}
                    >
                      <Check size={28} />
                    </div>

                    <span className="eyebrow eyebrow--accent">RESPOSTA REGISTRADA</span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 400,
                        fontSize: 'clamp(1.9rem, 3.6vw, 2.5rem)',
                      }}
                    >
                      {submittedRecord.attending === 'yes'
                        ? `Mal podemos esperar para te abraçar, ${submittedRecord.name}!`
                        : `Obrigado por avisar com carinho, ${submittedRecord.name}.`}
                    </h3>

                    <p style={{ maxWidth: '480px', opacity: 0.82 }}>
                      {submittedRecord.attending === 'yes'
                        ? `Sua presença foi confirmada para ${submittedRecord.adults} adulto(s)${
                            submittedRecord.children > 0
                              ? ` e ${submittedRecord.children} criança(s)`
                              : ''
                          } no dia 24 de abril de 2027, às 16h00, no Sítio da Figueira.`
                        : 'Sentiremos a sua falta à sombra da figueira, mas guardaremos o seu carinho conosco nesse dia tão especial.'}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: '12px',
                        marginTop: '10px',
                      }}
                    >
                      {submittedRecord.attending === 'yes' && (
                        <a
                          href={buildGoogleCalendarUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill-btn pill-btn--solid"
                        >
                          <CalendarPlus size={16} />
                          Salvar na Agenda
                        </a>
                      )}
                      {whatsappConfirmLink && (
                        <a
                          href={whatsappConfirmLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill-btn"
                        >
                          <MessageCircle size={16} />
                          Avisar no WhatsApp
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={resetRsvp}
                        className="pill-btn pill-btn--ink"
                      >
                        Confirmar outro convidado
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="rsvp-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmitRsvp}
                    style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}
                  >
                    {/* Seletor de comparecimento em pills */}
                    <div>
                      <span className="editorial-label">Você vai comparecer?</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
                        <button
                          type="button"
                          onClick={() => setAttending('yes')}
                          className={`pill-btn pill-btn--sm ${
                            attending === 'yes' ? 'pill-btn--solid' : 'pill-btn--ink'
                          }`}
                        >
                          <Check size={14} />
                          Sim, estarei lá!
                        </button>
                        <button
                          type="button"
                          onClick={() => setAttending('no')}
                          className={`pill-btn pill-btn--sm ${
                            attending === 'no' ? 'pill-btn--active' : 'pill-btn--ink'
                          }`}
                        >
                          Infelizmente não poderei ir
                        </button>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                        gap: '18px',
                      }}
                    >
                      <div>
                        <label htmlFor="rsvp-name" className="editorial-label">
                          Nome completo *
                        </label>
                        <input
                          id="rsvp-name"
                          type="text"
                          className="editorial-input"
                          placeholder="Seu nome e sobrenome"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="rsvp-phone" className="editorial-label">
                          WhatsApp / Telefone *
                        </label>
                        <input
                          id="rsvp-phone"
                          type="tel"
                          className="editorial-input"
                          placeholder="(51) 99999-9999"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {attending === 'yes' && (
                      <>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                            gap: '18px',
                          }}
                        >
                          <div>
                            <label htmlFor="rsvp-adults" className="editorial-label">
                              Adultos (incluindo você)
                            </label>
                            <select
                              id="rsvp-adults"
                              className="editorial-select"
                              value={adults}
                              onChange={(e) => setAdults(Number(e.target.value))}
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                <option key={n} value={n}>
                                  {n} {n === 1 ? 'adulto' : 'adultos'}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label htmlFor="rsvp-children" className="editorial-label">
                              Crianças
                            </label>
                            <select
                              id="rsvp-children"
                              className="editorial-select"
                              value={children}
                              onChange={(e) => setChildren(Number(e.target.value))}
                            >
                              {[0, 1, 2, 3, 4, 5].map((n) => (
                                <option key={n} value={n}>
                                  {n === 0
                                    ? 'Nenhuma'
                                    : `${n} ${n === 1 ? 'criança' : 'crianças'}`}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label htmlFor="rsvp-dietary" className="editorial-label">
                              Restrição alimentar
                            </label>
                            <select
                              id="rsvp-dietary"
                              className="editorial-select"
                              value={dietary}
                              onChange={(e) => setDietary(e.target.value)}
                            >
                              {DIETARY_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {(adults > 1 || children > 0) && (
                          <div>
                            <label htmlFor="rsvp-companions" className="editorial-label">
                              Nome dos acompanhantes
                            </label>
                            <input
                              id="rsvp-companions"
                              type="text"
                              className="editorial-input"
                              placeholder="Ex.: Maria Silva, Pedro Silva"
                              value={companionNames}
                              onChange={(e) => setCompanionNames(e.target.value)}
                            />
                          </div>
                        )}
                      </>
                    )}

                    <div>
                      <label htmlFor="rsvp-email" className="editorial-label">
                        E-mail (opcional)
                      </label>
                      <input
                        id="rsvp-email"
                        type="email"
                        className="editorial-input"
                        placeholder="voce@exemplo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div>
                      <label htmlFor="rsvp-message" className="editorial-label">
                        Recado de carinho para os noivos (opcional)
                      </label>
                      <textarea
                        id="rsvp-message"
                        rows={3}
                        className="editorial-textarea"
                        placeholder="Escreva uma mensagem especial para Helena e Jonathas..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                      <label
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          marginTop: '10px',
                          fontSize: '0.84rem',
                          cursor: 'pointer',
                          opacity: 0.82,
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={publishToWall}
                          onChange={(e) => setPublishToWall(e.target.checked)}
                          style={{ accentColor: 'var(--color-rosa)' }}
                        />
                        Publicar também no Mural de Carinho abaixo
                      </label>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '8px' }}>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="pill-btn pill-btn--solid"
                      >
                        <Users size={16} />
                        {submitting ? 'Confirmando...' : 'Confirmar Presença'}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </EditorialReveal>

        {/* Mural de Carinho — inspirado na seção Mensagens do iCasei */}
        <div id="mensagens" style={{ marginTop: 'clamp(64px, 8vw, 96px)' }}>
          <EditorialReveal className="section-header" delay={0.08}>
            <span className="eyebrow eyebrow--accent">MURAL DE CARINHO</span>
            <h3 className="section-heading" style={{ fontSize: 'clamp(1.65rem, 3.4vw, 2.4rem)' }}>
              PALAVRAS SÃO CARINHOS DOADOS
            </h3>
            <p className="section-subheading" style={{ maxWidth: '580px' }}>
              Obrigado por nos dar o seu carinho. Iremos lembrar para sempre deste momento tão
              esperado.
            </p>
          </EditorialReveal>

          {guestbook.length > 0 ? (
            <StaggerGroup
              className="split-2"
            >
              {guestbook.map((entry) => (
                <StaggerItem key={entry.id} className="flat-card">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '100%' }}>
                    <Heart size={18} style={{ color: 'var(--color-rosa)' }} />
                    <p
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontStyle: 'italic',
                        fontSize: '1.22rem',
                        lineHeight: 1.55,
                        color: 'var(--color-azul-fechado)',
                      }}
                    >
                      “{entry.message}”
                    </p>
                    <div style={{ marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid var(--border-hairline)' }}>
                      <p style={{ fontWeight: 500, fontSize: '0.92rem' }}>{entry.name}</p>
                      <span className="eyebrow" style={{ fontSize: '0.64rem', opacity: 0.65 }}>
                        {entry.relation}
                      </span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          ) : (
            <EditorialReveal>
              <div
                className="flat-card"
                style={{ textAlign: 'center', paddingBlock: '36px' }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '1.25rem',
                    opacity: 0.76,
                  }}
                >
                  Nenhuma mensagem ainda — seja o primeiro a deixar um carinho para Helena e
                  Jonathas!
                </p>
              </div>
            </EditorialReveal>
          )}

          {/* Formulário rápido para enviar mensagem direto no mural */}
          <EditorialReveal delay={0.12}>
            <form
              onSubmit={handleAddWallOnly}
              className="flat-card"
              style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <span className="eyebrow">DEIXE SUA MENSAGEM</span>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '14px',
                }}
              >
                <input
                  type="text"
                  className="editorial-input"
                  placeholder="Seu nome *"
                  value={wallName}
                  onChange={(e) => setWallName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  className="editorial-input"
                  placeholder="Relação (ex.: Amigo, Madrinha, Primo)"
                  value={wallRelation}
                  onChange={(e) => setWallRelation(e.target.value)}
                />
              </div>
              <textarea
                rows={2}
                className="editorial-textarea"
                placeholder="Escreva uma mensagem carinhosa para o casal... *"
                value={wallMessage}
                onChange={(e) => setWallMessage(e.target.value)}
                required
              />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                <button type="submit" className="pill-btn pill-btn--sm">
                  <Send size={14} />
                  Enviar Mensagem
                </button>
                {wallSuccess && (
                  <span style={{ fontSize: '0.86rem', color: 'var(--color-forest-ink)' }}>
                    ✓ Mensagem publicada com carinho!
                  </span>
                )}
              </div>
            </form>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
