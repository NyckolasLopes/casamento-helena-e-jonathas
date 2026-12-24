import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { WEDDING_INFO } from '../config/weddingConfig';
import { EditorialReveal } from './MotionPrimitives';

const MADRINHA_COLORS = [
  {
    name: 'Vermelho Tulipa',
    hex: '#D62839',
    tip: 'Clássico, vibrante e radiante sob a luz dourada do pôr do sol.',
  },
  {
    name: 'Verde Esmeralda',
    hex: '#1F7A53',
    tip: 'Elegante e em harmonia natural com o gramado e a copa da figueira.',
  },
  {
    name: 'Amarelo Sol',
    hex: '#E7B841',
    tip: 'Luminoso e alegre — traz a energia solar da nossa paleta floral.',
  },
  {
    name: 'Roxo Ametista',
    hex: '#6D3B9E',
    tip: 'Sofisticado e marcante para brilhar da cerimônia até a pista.',
  },
  {
    name: 'Rosa Fúcsia',
    hex: '#D52D78',
    tip: 'A cor das nossas tulipas — romântica, viva e inesquecível.',
  },
  {
    name: 'Laranja Apricot',
    hex: '#EE7633',
    tip: 'Quente e acolhedor, perfeito para a cerimônia ao ar livre às 16h.',
  },
  {
    name: 'Azul Royal',
    hex: '#1F57B5',
    tip: 'Intenso e atemporal, criando um contraste lindo ao lado do azul fechado.',
  },
];

const PADRINHO_ITEMS = [
  {
    id: 'terno',
    label: 'Terno Azul',
    detail: 'Terno em tom azul marinho ou azul fechado — corte clássico e elegante.',
  },
  {
    id: 'camisa',
    label: 'Camisa Branca',
    detail: 'Camisa social branca lisa, bem alinhada e leve para o fim de tarde.',
  },
  {
    id: 'gravata',
    label: 'Sem Gravata',
    detail: 'Colarinho aberto sem gravata, trazendo leveza e sofisticação para o jardim.',
  },
];

export const GodparentsSection: React.FC = () => {
  const { godparents } = WEDDING_INFO;
  const [selectedColor, setSelectedColor] = useState(MADRINHA_COLORS[4]);
  const [selectedPadrinhoItem, setSelectedPadrinhoItem] = useState(PADRINHO_ITEMS[0]);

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

        <div className="split-2">
          {/* Card Madrinhas — Bolinhas de cores clicáveis + Aquarela transparente integrada */}
          <EditorialReveal>
            <div className="flat-card godparents-card">
              <span className="eyebrow eyebrow--accent">PALETA INTERATIVA</span>
              <h3 className="godparents-card__title">{godparents.madrinhas.title}</h3>

              <p className="godparents-card__desc">{godparents.madrinhas.text}</p>

              {/* Aquarela transparente integrada diretamente ao card */}
              <div style={{ width: '100%', maxWidth: '400px', marginBlock: '4px' }}>
                <img
                  src="./images/stationery/madrinhas-aquarela.webp"
                  alt="Ilustração em aquarela de vestidos vibrantes para madrinhas"
                  style={{ width: '100%', height: 'auto', marginInline: 'auto' }}
                />
              </div>

              {/* Bolinhas de cores interativas para selecionar */}
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
                <span className="eyebrow" style={{ fontSize: '0.64rem' }}>
                  TOQUE EM UMA COR PARA EXPLORAR
                </span>

                <div
                  role="radiogroup"
                  aria-label="Paleta de referência das madrinhas"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '10px',
                  }}
                >
                  {MADRINHA_COLORS.map((swatch) => {
                    const active = selectedColor.name === swatch.name;
                    return (
                      <motion.button
                        key={swatch.name}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        aria-label={`Selecionar cor ${swatch.name}`}
                        whileHover={{ scale: 1.14 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setSelectedColor(swatch)}
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '200px',
                          backgroundColor: swatch.hex,
                          border: active
                            ? '2.5px solid var(--color-azul-fechado)'
                            : '2px solid transparent',
                          outline: active ? '2px solid #FFFFFF' : 'none',
                          outlineOffset: '-5px',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#FFFFFF',
                        }}
                      >
                        {active && <Check size={16} strokeWidth={2.5} />}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Detalhe animado da cor selecionada */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedColor.name}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    style={{
                      width: '100%',
                      maxWidth: '400px',
                      backgroundColor: 'var(--color-marfim)',
                      borderLeft: `3px solid ${selectedColor.hex}`,
                      padding: '12px 16px',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span
                        style={{
                          width: '9px',
                          height: '9px',
                          borderRadius: '50%',
                          backgroundColor: selectedColor.hex,
                          flexShrink: 0,
                        }}
                      />
                      <span className="eyebrow" style={{ fontSize: '0.67rem', color: 'var(--color-azul-fechado)', fontWeight: 500 }}>
                        {selectedColor.name}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--color-ink-muted)', lineHeight: 1.55 }}>
                      {selectedColor.tip}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <p style={{ fontSize: '0.78rem', color: 'var(--color-ink-muted)' }}>
                  As cores acima são apenas referências — escolha a cor lisa vibrante que mais
                  valoriza você!
                </p>
              </div>
            </div>
          </EditorialReveal>

          {/* Card Padrinhos — Aquarela transparente + Guia interativo do traje */}
          <EditorialReveal delay={0.1}>
            <div className="flat-card godparents-card">
              <span className="eyebrow eyebrow--accent">TRAJE OFICIAL</span>
              <h3 className="godparents-card__title">{godparents.padrinhos.title}</h3>

              <p className="godparents-card__desc">{godparents.padrinhos.text}</p>

              <div style={{ width: '100%', maxWidth: '195px', marginBlock: '4px' }}>
                <img
                  src="./images/stationery/padrinhos-aquarela.webp"
                  alt="Ilustração em aquarela de terno azul com camisa branca e sem gravata"
                  style={{ width: '100%', height: 'auto', marginInline: 'auto' }}
                />
              </div>

              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', marginTop: 'auto' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
                  {PADRINHO_ITEMS.map((item) => {
                    const active = selectedPadrinhoItem.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedPadrinhoItem(item)}
                        className={`pill-btn pill-btn--sm ${
                          active ? 'pill-btn--active' : 'pill-btn--ink'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedPadrinhoItem.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    style={{
                      width: '100%',
                      maxWidth: '400px',
                      backgroundColor: 'var(--color-marfim)',
                      borderLeft: '3px solid var(--color-azul-fechado)',
                      padding: '12px 16px',
                      textAlign: 'left',
                    }}
                  >
                    <span
                      className="eyebrow"
                      style={{
                        fontSize: '0.67rem',
                        color: 'var(--color-azul-fechado)',
                        fontWeight: 500,
                        display: 'block',
                        marginBottom: '4px',
                      }}
                    >
                      {selectedPadrinhoItem.label}
                    </span>
                    <p style={{ fontSize: '0.86rem', color: 'var(--color-ink-muted)', lineHeight: 1.55 }}>
                      {selectedPadrinhoItem.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <p style={{ fontSize: '0.78rem', color: 'var(--color-ink-muted)' }}>
                  Elegância leve e confortável para a cerimônia ao ar livre no gramado.
                </p>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
