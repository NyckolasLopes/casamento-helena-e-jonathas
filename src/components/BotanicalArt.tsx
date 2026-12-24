import React from 'react';
import { motion } from 'framer-motion';

interface MonogramProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Monograma oficial H & J restaurado em alta definição da papelaria "À sombra da figueira"
 */
export const MonogramHJ: React.FC<MonogramProps> = ({
  size = 56,
  className = '',
  animated = false,
}) => {
  const height = Math.round(size * 1.22);

  if (animated) {
    return (
      <motion.img
        src="./images/stationery/monogram-hj.png"
        alt="Monograma Helena e Jonathas"
        width={size}
        height={height}
        className={className}
        style={{ width: size, height: 'auto', objectFit: 'contain' }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    );
  }

  return (
    <img
      src="./images/stationery/monogram-hj.png"
      alt="Monograma Helena e Jonathas"
      width={size}
      height={height}
      className={className}
      style={{ width: size, height: 'auto', objectFit: 'contain' }}
    />
  );
};

interface FloralCornerProps {
  variant?: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}

/**
 * Arranjo floral oficial em aquarela (gloriosa, tulipa rosa, tulipa apricot, flor laranja e botões amarelos)
 * aplicado com mix-blend-mode: multiply sobre o papel marfim/algodão.
 */
export const FloralCorner: React.FC<FloralCornerProps> = ({
  variant = 'tl',
  className = '',
}) => {
  const transformMap: Record<NonNullable<FloralCornerProps['variant']>, string> = {
    tl: 'none',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'rotate(180deg)',
  };

  return (
    <img
      src="./images/stationery/floral-corner.webp"
      alt=""
      aria-hidden="true"
      className={className}
      style={{
        width: '100%',
        height: 'auto',
        transform: transformMap[variant],
        userSelect: 'none',
      }}
    />
  );
};

export const FigueiraLineArt: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src="./images/stationery/figueira-lineart.webp"
    alt=""
    aria-hidden="true"
    className={className}
    style={{ width: '100%', height: 'auto', userSelect: 'none' }}
  />
);

export const FigueiraAquarela: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src="./images/stationery/figueira-aquarela.jpg"
    alt="Ilustração em aquarela da figueira e cerimônia ao ar livre no Sítio da Figueira"
    className={`watercolor-blend ${className}`}
    style={{ width: '100%', height: 'auto' }}
  />
);

export type EditorialIconName =
  | 'tree'
  | 'champagne'
  | 'glasses'
  | 'tulip'
  | 'pix'
  | 'rsvp';

/**
 * Ícones finos em Azul Fechado (#303B4C) harmonizados com a papelaria clássica
 */
export const EditorialLineIcon: React.FC<{
  name: EditorialIconName;
  size?: number;
}> = ({ name, size = 48 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'tree':
      return (
        <svg {...common}>
          <path
            d="M16 32C11 29 12 20 19 18C21 12 29 9 35 12C41 9 49 12 50 19C56 21 56 30 49 33C45 35 39 35 35 34"
            stroke="#303B4C"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M32 52V28M32 36L24 27M32 34L40 26M22 52H42"
            stroke="#303B4C"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'champagne':
      return (
        <svg {...common}>
          <path
            d="M21 15L26 30C27 33 25 36 22 37C19 38 16 36 15 33L13 18L21 15Z"
            stroke="#303B4C"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path d="M22 37L25 49M20 51L30 48" stroke="#303B4C" strokeWidth="1.25" strokeLinecap="round" />
          <path
            d="M43 15L38 30C37 33 39 36 42 37C45 38 48 36 49 33L51 18L43 15Z"
            stroke="#303B4C"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path d="M42 37L39 49M44 51L34 48" stroke="#303B4C" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M32 10V15M28 12L30 15M36 12L34 15" stroke="#303B4C" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'glasses':
      return (
        <svg {...common}>
          <path
            d="M22 18H42L39 34C38.4 37.5 35.5 40 32 40C28.5 40 25.6 37.5 25 34L22 18Z"
            stroke="#303B4C"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path d="M32 40V52M25 52H39" stroke="#303B4C" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M24 27C28 25.5 36 28.5 40 27" stroke="#303B4C" strokeWidth="1.15" strokeLinecap="round" opacity="0.65" />
        </svg>
      );

    case 'tulip':
      return (
        <svg {...common}>
          <path
            d="M32 36C24 34 21 24 23 14C27 18 30 21 32 25C34 21 37 18 41 14C43 24 40 34 32 36Z"
            stroke="#303B4C"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path d="M32 36V53" stroke="#303B4C" strokeWidth="1.25" strokeLinecap="round" />
          <path
            d="M32 49C25 48 22 43 21 39C26 40 30 43 32 49ZM32 47C39 46 42 41 43 37C38 38 34 41 32 47Z"
            stroke="#303B4C"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pix':
      return (
        <svg {...common}>
          <path
            d="M32 14L46 28L32 42L18 28L32 14Z"
            stroke="#303B4C"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M25 28L30 23C31.1 21.9 32.9 21.9 34 23L39 28M25 28L30 33C31.1 34.1 32.9 34.1 34 33L39 28"
            stroke="#303B4C"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M23 50H41" stroke="#303B4C" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );

    case 'rsvp':
      return (
        <svg {...common}>
          <rect x="13" y="18" width="38" height="27" stroke="#303B4C" strokeWidth="1.25" />
          <path d="M13 19L32 33L51 19" stroke="#303B4C" strokeWidth="1.25" strokeLinejoin="round" />
        </svg>
      );
  }
};
