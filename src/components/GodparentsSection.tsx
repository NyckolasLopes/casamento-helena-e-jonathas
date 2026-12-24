import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_INFO } from '../config/weddingConfig';
import { EditorialLineIcon } from './BotanicalArt';
import { EditorialReveal } from './MotionPrimitives';

export const GodparentsSection: React.FC = () => {
  const { godparents } = WEDDING_INFO;
  const [selectedColor, setSelectedColor] = useState(godparents.madrinhas.swatches[1]);

  return (
    <section id="padrinhos" className="section">
      <div className="container">
        <EditorialReveal className="section-header">
          <span className="eyebrow eyebrow--accent">{godparents.eyebrow}</span>
          <h2 className="section-heading">{godparents.title}</h2>
          <div className="section-divider" />
          <p className="section-subheading" style={{ maxWidth: '640px' }}>
            {godparents.subtitle}
          </p>
        </EditorialReveal>

        <div className="split-2">
          {/* Card Madrinhas */}
          <EditorialReveal>
            <div
              className="flat-card"
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '20px',
                padding: 'clamp(32px, 4vw, 48px)',
              }}
            >
              <EditorialLineIcon name="dress" size={64} />
              <span className="eyebrow eyebrow--accent">INSPIRAÇÃO DE CORES</span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: '2.2rem',
                  color: 'var(--color-azul-fechado)',
                }}
              >
                {godparents.madrinhas.title}
              </h3>

              <p
                style={{
                  fontSize: '0.98rem',
                  lineHeight: 1.8,
                  color: 'rgba(48, 59, 76, 0.88)',
                  maxWidth: '420px',
                }}
              >
                {godparents.madrinhas.text}
              </p>

              {/* Swatches interativos das cores vibrantes do Manual dos Padrinhos */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '12px',
                  marginTop: '8px',
                }}
              >
                {godparents.madrinhas.swatches.map((swatch) => {
                  const active = selectedColor.name === swatch.name;
                  return (
                    <motion.button
                      key={swatch.name}
                      type="button"
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedColor(swatch)}
                      aria-label={`Selecionar cor referência ${swatch.name}`}
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '200px',
                        backgroundColor: swatch.hex,
                        border: active
                          ? '3px solid var(--color-azul-fechado)'
                          : '2px solid transparent',
                        outline: active ? '2px solid #FFFFFF' : 'none',
                        outlineOffset: '-5px',
                        cursor: 'pointer',
                      }}
                    />
                  );
                })}
              </div>

              <div
                style={{
                  padding: '8px 20px',
                  borderRadius: '200px',
                  border: '1px solid var(--border-hairline)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <span
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: selectedColor.hex,
                  }}
                />
                <span className="eyebrow" style={{ fontSize: '0.68rem' }}>
                  {selectedColor.name}
                </span>
              </div>

              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: '0.98rem',
                  opacity: 0.72,
                  marginTop: 'auto',
                }}
              >
                {godparents.madrinhas.footnote}
              </p>
            </div>
          </EditorialReveal>

          {/* Card Padrinhos */}
          <EditorialReveal delay={0.1}>
            <div
              className="flat-card"
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '20px',
                padding: 'clamp(32px, 4vw, 48px)',
              }}
            >
              <EditorialLineIcon name="suit" size={64} />
              <span className="eyebrow eyebrow--accent">TRAJE OFICIAL</span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: '2.2rem',
                  color: 'var(--color-azul-fechado)',
                }}
              >
                {godparents.padrinhos.title}
              </h3>

              <p
                style={{
                  fontSize: '0.98rem',
                  lineHeight: 1.8,
                  color: 'rgba(48, 59, 76, 0.88)',
                  maxWidth: '420px',
                }}
              >
                {godparents.padrinhos.text}
              </p>

              {/* Paleta visual do traje masculino */}
              <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginTop: '8px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '200px',
                      backgroundColor: '#303B4C',
                      marginInline: 'auto',
                    }}
                  />
                  <span className="eyebrow" style={{ fontSize: '0.62rem', marginTop: '6px' }}>
                    Azul
                  </span>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '200px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid rgba(48, 59, 76, 0.25)',
                      marginInline: 'auto',
                    }}
                  />
                  <span className="eyebrow" style={{ fontSize: '0.62rem', marginTop: '6px' }}>
                    Branco
                  </span>
                </div>
              </div>

              <ul
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  width: '100%',
                  maxWidth: '340px',
                  marginTop: '6px',
                  textAlign: 'left',
                }}
              >
                {godparents.padrinhos.details.map((detail) => (
                  <li
                    key={detail}
                    style={{
                      padding: '10px 14px',
                      backgroundColor: 'var(--color-marfim)',
                      fontSize: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--color-azul-fechado)',
                        flexShrink: 0,
                      }}
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
