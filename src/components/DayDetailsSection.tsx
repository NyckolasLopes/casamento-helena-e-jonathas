import React from 'react';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { WEDDING_INFO } from '../config/weddingConfig';
import { EditorialLineIcon, FigTreeIllustration } from './BotanicalArt';
import { EditorialReveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

export const DayDetailsSection: React.FC = () => {
  return (
    <section id="o-dia" className="section">
      <div className="container">
        <EditorialReveal className="section-header">
          <span className="eyebrow eyebrow--accent">PROGRAMAÇÃO &amp; DETALHES</span>
          <h2 className="section-heading">O GRANDE DIA</h2>
          <div className="section-divider" />
          <p className="section-subheading" style={{ maxWidth: '620px' }}>
            É com alegria que convidamos vocês para celebrar a nossa história sob a figueira.
          </p>
        </EditorialReveal>

        {/* Grid Editorial 4 Colunas — Cards brancos planos sem sombra com ícones line-art (Referência Daniela & Moe) */}
        <EditorialReveal>
          <div className="editorial-grid-frame">
            <StaggerGroup className="editorial-grid-4">
              {WEDDING_INFO.events.map((event) => (
                <StaggerItem key={event.id} className="flat-card">
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      gap: '14px',
                      height: '100%',
                    }}
                  >
                    <EditorialLineIcon name={event.icon} size={64} />
                    <span className="eyebrow eyebrow--accent" style={{ fontSize: '0.7rem' }}>
                      {event.label}
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 500,
                        fontSize: '1.55rem',
                        lineHeight: 1.2,
                        color: 'var(--color-azul-fechado)',
                      }}
                    >
                      {event.title}
                    </h3>
                    <span
                      className="eyebrow"
                      style={{ fontSize: '0.68rem', opacity: 0.72 }}
                    >
                      {event.subtitle}
                    </span>
                    <p
                      style={{
                        fontSize: '0.92rem',
                        lineHeight: 1.72,
                        color: 'rgba(48, 59, 76, 0.85)',
                        marginTop: '4px',
                      }}
                    >
                      {event.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </EditorialReveal>

        {/* Localização Editorial — Sítio da Figueira */}
        <EditorialReveal delay={0.12}>
          <div
            className="split-2"
            style={{
              marginTop: '48px',
              backgroundColor: 'var(--color-pure-white)',
              padding: 'clamp(28px, 4vw, 48px)',
              gap: '36px',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <span className="eyebrow eyebrow--accent">LOCAL DA CERIMÔNIA E FESTA</span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: 'clamp(2rem, 3.6vw, 2.75rem)',
                  lineHeight: 1.1,
                  color: 'var(--color-azul-fechado)',
                }}
              >
                {WEDDING_INFO.venue.name}
              </h3>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  color: 'var(--color-azul-fechado)',
                }}
              >
                <MapPin size={18} style={{ flexShrink: 0, marginTop: '4px', color: 'var(--color-rosa)' }} />
                <div>
                  <p style={{ fontWeight: 400, fontSize: '1rem' }}>{WEDDING_INFO.venue.address}</p>
                  <p style={{ fontSize: '0.92rem', opacity: 0.76 }}>{WEDDING_INFO.venue.neighborhood}</p>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '10px',
                  paddingBlock: '16px',
                  borderTop: '1px solid var(--border-hairline)',
                  borderBottom: '1px solid var(--border-hairline)',
                }}
              >
                <div>
                  <span className="eyebrow" style={{ fontSize: '0.62rem', opacity: 0.65 }}>
                    DATA
                  </span>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.05rem, 3.6vw, 1.35rem)' }}>
                    24 · Abr · 2027
                  </p>
                </div>
                <div>
                  <span className="eyebrow" style={{ fontSize: '0.62rem', opacity: 0.65 }}>
                    HORÁRIO
                  </span>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.05rem, 3.6vw, 1.35rem)' }}>
                    16h00
                  </p>
                </div>
                <div>
                  <span className="eyebrow" style={{ fontSize: '0.62rem', opacity: 0.65 }}>
                    CHEGADA
                  </span>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.05rem, 3.6vw, 1.35rem)' }}>
                    15h30
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
                <a
                  href={WEDDING_INFO.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn pill-btn--sm"
                >
                  <ExternalLink size={14} />
                  Google Maps
                </a>
                <a
                  href={WEDDING_INFO.venue.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn pill-btn--sm pill-btn--ink"
                >
                  <Navigation size={14} />
                  Abrir no Waze
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div
                style={{
                  backgroundColor: 'var(--color-marfim)',
                  padding: '20px 16px 8px',
                  textAlign: 'center',
                }}
              >
                <FigTreeIllustration mode="editorial" />
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '0.98rem',
                    opacity: 0.78,
                    marginTop: '-10px',
                    paddingBottom: '12px',
                  }}
                >
                  {WEDDING_INFO.concept.identityNote}
                </p>
              </div>

              <iframe
                title="Mapa do Sítio da Figueira em Ponta Grossa, Porto Alegre"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-51.238%2C-30.193%2C-51.211%2C-30.176&layer=mapnik&marker=-30.1846%2C-51.2248"
                loading="lazy"
                style={{
                  width: '100%',
                  height: '210px',
                  border: '1px solid var(--border-hairline)',
                  filter: 'sepia(14%) saturate(82%) contrast(96%)',
                }}
              />
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
