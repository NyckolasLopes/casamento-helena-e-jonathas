import React from 'react';
import { WEDDING_INFO } from '../config/weddingConfig';
import { MonogramHJ } from './BotanicalArt';
import { EditorialReveal } from './MotionPrimitives';

export const GodparentsSection: React.FC = () => {
  const { godparents } = WEDDING_INFO;

  return (
    <section id="padrinhos" className="section">
      <div className="container">
        <EditorialReveal className="section-header">
          <span className="section-num-tag">04 · Manual dos Padrinhos</span>
          <h2 className="section-heading">Nossa Singela Homenagem</h2>
          <p className="section-subheading" style={{ maxWidth: '580px' }}>
            {godparents.subtitle}
          </p>
        </EditorialReveal>

        {/* Frente e verso fiel ao 04 Manual dos padrinhos — sem ornamentos florais nos cantos */}
        <div className="split-2">
          {/* Card Madrinhas com aquarela oficial dos 7 vestidos vibrantes */}
          <EditorialReveal>
            <div
              className="flat-card"
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '16px',
                padding: 'clamp(28px, 4vw, 44px)',
              }}
            >
              <span className="eyebrow" style={{ fontSize: '0.64rem', letterSpacing: '0.24em' }}>
                MANUAL DOS PADRINHOS
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: 'clamp(2rem, 3.6vw, 2.5rem)',
                  color: 'var(--color-azul-fechado)',
                  lineHeight: 1.1,
                }}
              >
                {godparents.madrinhas.title}
              </h3>

              <p
                style={{
                  fontSize: '0.92rem',
                  lineHeight: 1.75,
                  color: 'var(--color-ink-muted)',
                  maxWidth: '410px',
                }}
              >
                {godparents.madrinhas.text}
              </p>

              <div style={{ width: '100%', maxWidth: '420px', marginBlock: '8px' }}>
                <img
                  src="./images/stationery/madrinhas-aquarela.jpg"
                  alt="Ilustração em aquarela de vestidos vibrantes para madrinhas"
                  className="watercolor-blend"
                  style={{ width: '100%', height: 'auto', marginInline: 'auto' }}
                />
              </div>

              <p
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--color-ink-muted)',
                  marginTop: 'auto',
                }}
              >
                As cores acima são apenas referências!
              </p>
            </div>
          </EditorialReveal>

          {/* Card Padrinhos com aquarela oficial do terno azul sem gravata */}
          <EditorialReveal delay={0.1}>
            <div
              className="flat-card"
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '16px',
                padding: 'clamp(28px, 4vw, 44px)',
              }}
            >
              <span className="eyebrow" style={{ fontSize: '0.64rem', letterSpacing: '0.24em' }}>
                MANUAL DOS PADRINHOS
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: 'clamp(2rem, 3.6vw, 2.5rem)',
                  color: 'var(--color-azul-fechado)',
                  lineHeight: 1.1,
                }}
              >
                {godparents.padrinhos.title}
              </h3>

              <p
                style={{
                  fontSize: '0.92rem',
                  lineHeight: 1.75,
                  color: 'var(--color-ink-muted)',
                  maxWidth: '410px',
                }}
              >
                {godparents.padrinhos.text}
              </p>

              <div style={{ width: '100%', maxWidth: '210px', marginBlock: '6px' }}>
                <img
                  src="./images/stationery/padrinhos-aquarela.jpg"
                  alt="Ilustração em aquarela de terno azul com camisa branca e sem gravata"
                  className="watercolor-blend"
                  style={{ width: '100%', height: 'auto', marginInline: 'auto' }}
                />
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '14px',
                  borderTop: '1px solid var(--border-hairline)',
                  width: '100%',
                  maxWidth: '280px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <MonogramHJ size={26} />
                <span className="eyebrow" style={{ fontSize: '0.62rem' }}>
                  HELENA E JONATHAS · 24 DE ABRIL · PORTO ALEGRE
                </span>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
