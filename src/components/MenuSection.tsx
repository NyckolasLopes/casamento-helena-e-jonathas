import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_INFO } from '../config/weddingConfig';
import { EditorialReveal } from './MotionPrimitives';
import { TulipCluster } from './BotanicalArt';

export const MenuSection: React.FC = () => {
  const [activeId, setActiveId] = useState(WEDDING_INFO.menu[0].id);
  const currentCategory =
    WEDDING_INFO.menu.find((cat) => cat.id === activeId) ?? WEDDING_INFO.menu[0];

  return (
    <section id="cardapio" className="section section--blush">
      <div className="botanical-corner botanical-corner--tr animate-sway" style={{ opacity: 0.45 }}>
        <TulipCluster variant="tr" />
      </div>

      <div className="container container--narrow" style={{ position: 'relative', zIndex: 2 }}>
        <EditorialReveal className="section-header">
          <span className="eyebrow eyebrow--accent">GASTRONOMIA DA FESTA</span>
          <h2 className="section-heading">CARDÁPIO</h2>
          <div className="section-divider" />
          <p className="section-subheading">
            Sabores pensados com carinho para celebrarmos juntos do entardecer até a madrugada.
          </p>
        </EditorialReveal>

        {/* Pill Tabs Interativas */}
        <EditorialReveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Categorias do cardápio"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '10px',
              marginBottom: '36px',
            }}
          >
            {WEDDING_INFO.menu.map((cat) => {
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(cat.id)}
                  className={`pill-btn pill-btn--sm ${isActive ? 'pill-btn--active' : 'pill-btn--ink'}`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </EditorialReveal>

        {/* Folha Editorial do Cardápio (Flat White Card) */}
        <EditorialReveal delay={0.14}>
          <div
            className="flat-card"
            style={{
              padding: 'clamp(32px, 5vw, 56px)',
              borderTop: '2px solid var(--color-azul-fechado)',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCategory.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 400,
                      fontSize: 'clamp(1.85rem, 3.2vw, 2.45rem)',
                      color: 'var(--color-azul-fechado)',
                    }}
                  >
                    {currentCategory.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontStyle: 'italic',
                      fontSize: '1.1rem',
                      color: 'var(--color-rosa)',
                      marginTop: '6px',
                    }}
                  >
                    {currentCategory.note}
                  </p>
                </div>

                <ul
                  style={{
                    listStyle: 'none',
                    display: 'grid',
                    gridTemplateColumns:
                      currentCategory.items.length > 4
                        ? 'repeat(auto-fit, minmax(260px, 1fr))'
                        : '1fr',
                    gap: '18px 36px',
                    maxWidth: currentCategory.items.length > 4 ? '100%' : '520px',
                    marginInline: 'auto',
                  }}
                >
                  {currentCategory.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '12px',
                        paddingBottom: '12px',
                        borderBottom: '1px solid rgba(48, 59, 76, 0.09)',
                        fontSize: '0.98rem',
                        lineHeight: 1.6,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--color-apricot)',
                          flexShrink: 0,
                          transform: 'translateY(-2px)',
                        }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
