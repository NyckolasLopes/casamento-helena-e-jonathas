import React from 'react';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { WEDDING_INFO } from '../config/weddingConfig';
import { EditorialLineIcon, FigueiraAquarela } from './BotanicalArt';
import { EditorialReveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

export const DayDetailsSection: React.FC = () => {
  return (
    <section id="o-dia" className="section">
      <div className="container">
        <EditorialReveal className="section-header">
          <span className="section-num-tag">02 · O Grande Dia</span>
          <h2 className="section-heading">Cerimônia &amp; Celebração</h2>
          <p className="section-subheading" style={{ maxWidth: '600px' }}>
            É com alegria que convidamos vocês para celebrar a nossa história no Sítio da Figueira.
          </p>
        </EditorialReveal>

        <EditorialReveal>
          <StaggerGroup className="editorial-grid-4">
            {WEDDING_INFO.events.map((event) => (
              <StaggerItem key={event.id} className="flat-card">
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: '12px',
                    height: '100%',
                  }}
                >
                  <EditorialLineIcon name={event.icon} size={48} />
                  <span className="eyebrow" style={{ fontSize: '0.67rem' }}>
                    {event.label}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 500,
                      fontSize: '1.48rem',
                      lineHeight: 1.2,
                      color: 'var(--color-azul-fechado)',
                    }}
                  >
                    {event.title}
                  </h3>
                  <span className="eyebrow" style={{ fontSize: '0.64rem', opacity: 0.72 }}>
                    {event.subtitle}
                  </span>
                  <p
                    style={{
                      fontSize: '0.89rem',
                      lineHeight: 1.7,
                      color: 'var(--color-ink-muted)',
                      marginTop: '4px',
                    }}
                  >
                    {event.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </EditorialReveal>

        {/* Localização Editorial com a Figueira em Aquarela Oficial */}
        <EditorialReveal delay={0.12}>
          <div
            className="split-2 flat-card"
            style={{
              marginTop: '32px',
              padding: 'clamp(24px, 4vw, 48px)',
              gap: '36px',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <span className="eyebrow">LOCAL DA CERIMÔNIA E FESTA</span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: 'clamp(1.95rem, 3.6vw, 2.7rem)',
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
                <MapPin size={17} style={{ flexShrink: 0, marginTop: '4px', opacity: 0.75 }} />
                <div>
                  <p style={{ fontWeight: 400, fontSize: '0.98rem' }}>{WEDDING_INFO.venue.address}</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-muted)' }}>
                    {WEDDING_INFO.venue.neighborhood}
                  </p>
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
                  <span className="eyebrow" style={{ fontSize: '0.6rem' }}>
                    DATA
                  </span>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.05rem, 3.4vw, 1.35rem)' }}>
                    24 · Abr · 2027
                  </p>
                </div>
                <div>
                  <span className="eyebrow" style={{ fontSize: '0.6rem' }}>
                    HORÁRIO
                  </span>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.05rem, 3.4vw, 1.35rem)' }}>
                    16h00
                  </p>
                </div>
                <div>
                  <span className="eyebrow" style={{ fontSize: '0.6rem' }}>
                    CHEGADA
                  </span>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.05rem, 3.4vw, 1.35rem)' }}>
                    15h30
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '4px' }}>
                <a
                  href={WEDDING_INFO.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn pill-btn--sm pill-btn--solid"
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
                  padding: '18px 14px 12px',
                  textAlign: 'center',
                  border: '1px solid rgba(48, 59, 76, 0.08)',
                }}
              >
                <FigueiraAquarela />
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '0.98rem',
                    color: 'var(--color-ink-muted)',
                    marginTop: '10px',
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
                  height: '200px',
                  border: '1px solid var(--border-hairline)',
                  filter: 'sepia(14%) saturate(75%) contrast(95%)',
                }}
              />
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
