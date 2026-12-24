import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_INFO } from '../config/weddingConfig';
import { FloralCorner } from './BotanicalArt';
import { EditorialReveal } from './MotionPrimitives';

type MenuTabId = string;

export const MenuSection: React.FC = () => {
  const [activeId, setActiveId] = useState<MenuTabId>(WEDDING_INFO.menu[0].id);

  const isAll = activeId === 'todos';
  const currentCategory =
    WEDDING_INFO.menu.find((cat) => cat.id === activeId) ?? WEDDING_INFO.menu[0];

  return (
    <section id="cardapio" className="section">
      <div className="container container--narrow" style={{ position: 'relative', zIndex: 2 }}>
        <EditorialReveal className="section-header">
          <span className="section-num-tag">03 · Cardápio</span>
          <h2 className="section-heading">Menu da Celebração</h2>
          <p className="section-subheading" style={{ maxWidth: '580px' }}>
            Explore cada momento gastronômico pensado com carinho para celebrarmos do entardecer
            até a madrugada.
          </p>
        </EditorialReveal>

        {/* Abas Pill Interativas */}
        <EditorialReveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Categorias do cardápio"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '8px',
              marginBottom: '28px',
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
                  className={`pill-btn pill-btn--sm ${
                    isActive ? 'pill-btn--active' : 'pill-btn--ink'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={isAll}
              onClick={() => setActiveId('todos')}
              className={`pill-btn pill-btn--sm ${isAll ? 'pill-btn--active' : 'pill-btn--ink'}`}
            >
              Ver Completo
            </button>
          </div>
        </EditorialReveal>

        {/* Conteúdo Animado Integrado ao Site */}
        <EditorialReveal delay={0.14}>
          <div className="menu-stage flat-card">
            <div className="menu-stage__floral-br">
              <FloralCorner variant="br" />
            </div>

            <AnimatePresence mode="wait">
              {isAll ? (
                <motion.div
                  key="menu-all"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="menu-all-grid"
                  style={{ position: 'relative', zIndex: 2 }}
                >
                  {WEDDING_INFO.menu.map((cat) => (
                    <div key={cat.id} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div>
                        <h3
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 500,
                            fontSize: '1.65rem',
                            color: 'var(--color-azul-fechado)',
                          }}
                        >
                          {cat.title}
                        </h3>
                        <p
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontStyle: 'italic',
                            fontSize: '0.96rem',
                            color: 'var(--color-ink-muted)',
                          }}
                        >
                          {cat.note}
                        </p>
                      </div>
                      <ul className="menu-dish-list">
                        {cat.items.map((item) => (
                          <li key={item} className="menu-dish-item">
                            <span className="menu-dish-dot" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key={currentCategory.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: 'relative', zIndex: 2 }}
                >
                  <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 400,
                        fontSize: 'clamp(1.85rem, 3.4vw, 2.5rem)',
                        color: 'var(--color-azul-fechado)',
                      }}
                    >
                      {currentCategory.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontStyle: 'italic',
                        fontSize: '1.08rem',
                        color: 'var(--color-rosa)',
                        marginTop: '4px',
                      }}
                    >
                      {currentCategory.note}
                    </p>
                  </div>

                  <ul
                    className="menu-dish-list"
                    style={{
                      display: 'grid',
                      gridTemplateColumns:
                        currentCategory.items.length > 4
                          ? 'repeat(auto-fit, minmax(250px, 1fr))'
                          : '1fr',
                      gap: '14px 32px',
                      maxWidth: currentCategory.items.length > 4 ? '100%' : '520px',
                      marginInline: 'auto',
                    }}
                  >
                    {currentCategory.items.map((item) => (
                      <li key={item} className="menu-dish-item menu-dish-item--bordered">
                        <span className="menu-dish-dot" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
