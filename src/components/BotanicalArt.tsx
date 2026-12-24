import React from 'react';
import { motion } from 'framer-motion';

interface MonogramProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Monograma oficial H & J inspirado na papelaria "À sombra da figueira"
 */
export const MonogramHJ: React.FC<MonogramProps> = ({
  size = 56,
  className = '',
  animated = false,
}) => {
  const strokeTransition = { duration: 1.15, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 84 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Monograma Helena e Jonathas"
    >
      {/* Letra H serifada */}
      <motion.path
        d="M17 16H29M17 70H29M23 16V70"
        stroke="#303B4C"
        strokeWidth="2.8"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={strokeTransition}
      />
      <motion.path
        d="M50 16H62M50 70H62M56 16V70"
        stroke="#303B4C"
        strokeWidth="2.8"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ ...strokeTransition, delay: 0.12 }}
      />
      <motion.path
        d="M23 42.5H56"
        stroke="#303B4C"
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ ...strokeTransition, delay: 0.22 }}
      />
      {/* Letra J entrelaçada descendo com curva caligráfica */}
      <motion.path
        d="M41 25H63M52 25V68C52 79 44.5 85 35.5 85C28 85 24 80.8 24 76C24 72.8 26.5 70.5 29.5 70.5C32 70.5 33.8 72.2 33.8 74.3"
        stroke="#303B4C"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ ...strokeTransition, delay: 0.34 }}
      />
      {/* Ponto de cor sutil das tulipas */}
      <motion.circle
        cx="65.5"
        cy="20.5"
        r="2.4"
        fill="#D52D78"
        initial={animated ? { scale: 0, opacity: 0 } : false}
        animate={animated ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.45, delay: 0.85 }}
      />
    </svg>
  );
};

interface TulipClusterProps {
  variant?: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}

/**
 * Arranjos botânicos de tulipas e folhagens orgânicas (estilo editorial flat / risografia)
 * Paleta estrita da identidade visual: Rosa (#D52D78), Apricot (#EF9472), Amarelo (#E7B841),
 * Forest Ink (#193C35), Olive Grove (#7E813C), Sage Mist (#C6D7D0), Azul Fechado (#303B4C).
 */
export const TulipCluster: React.FC<TulipClusterProps> = ({
  variant = 'tl',
  className = '',
}) => {
  const flipTransform: Record<NonNullable<TulipClusterProps['variant']>, string> = {
    tl: 'none',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: flipTransform[variant] }}
      aria-hidden="true"
    >
      {/* Folhagem de fundo — Sage Mist */}
      <path
        d="M-10 20C54 24 114 58 148 112C102 104 42 84 -10 20Z"
        fill="#C6D7D0"
      />
      <path
        d="M14 -12C34 52 38 128 24 205C-4 152 -16 74 14 -12Z"
        fill="#C6D7D0"
      />
      <path
        d="M68 18C136 8 206 32 252 72C196 84 128 76 68 18Z"
        fill="#C6D7D0"
        opacity="0.85"
      />

      {/* Folhas escuras — Forest Ink */}
      <path
        d="M-6 66C52 84 102 128 130 184C72 172 24 134 -6 66Z"
        fill="#193C35"
      />
      <path
        d="M42 -8C92 14 144 58 176 116C116 106 68 62 42 -8Z"
        fill="#193C35"
      />
      <path
        d="M12 138C36 188 42 248 26 306C-4 256 -12 194 12 138Z"
        fill="#193C35"
      />

      {/* Folhas médias — Olive Grove */}
      <path
        d="M84 44C144 48 204 82 238 132C178 136 122 106 84 44Z"
        fill="#7E813C"
      />
      <path
        d="M28 112C68 148 92 204 88 264C46 232 24 176 28 112Z"
        fill="#7E813C"
      />

      {/* Hastes delicadas em Azul Fechado */}
      <path
        d="M22 24C86 58 142 108 184 166"
        stroke="#303B4C"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M34 10C112 22 184 54 242 96"
        stroke="#303B4C"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M18 60C46 132 54 198 48 268"
        stroke="#303B4C"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Tulipa Principal — Rosa (#D52D78) */}
      <g transform="translate(154 126) rotate(36)">
        <path
          d="M28 54C8 46 2 22 10 2C18 14 26 24 28 54Z"
          fill="#D52D78"
        />
        <path
          d="M28 54C48 46 54 22 46 2C38 14 30 24 28 54Z"
          fill="#B91F65"
        />
        <path
          d="M28 56C14 40 16 14 28 -4C40 14 42 40 28 56Z"
          fill="#D52D78"
        />
        <path
          d="M28 56V14"
          stroke="#F8F5EE"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>

      {/* Tulipa Secundária — Apricot (#EF9472) */}
      <g transform="translate(216 64) rotate(58)">
        <path
          d="M22 44C6 38 1 18 8 2C14 12 20 20 22 44Z"
          fill="#EF9472"
        />
        <path
          d="M22 44C38 38 43 18 36 2C30 12 24 20 22 44Z"
          fill="#E57B57"
        />
        <path
          d="M22 45C11 32 13 11 22 -3C31 11 33 32 22 45Z"
          fill="#EF9472"
        />
      </g>

      {/* Tulipa Lateral — Amarelo (#E7B841) */}
      <g transform="translate(36 226) rotate(14)">
        <path
          d="M20 40C5 34 1 16 7 2C13 11 18 18 20 40Z"
          fill="#E7B841"
        />
        <path
          d="M20 40C35 34 39 16 33 2C27 11 22 18 20 40Z"
          fill="#D4A42B"
        />
        <path
          d="M20 41C10 29 12 10 20 -2C28 10 30 29 20 41Z"
          fill="#E7B841"
        />
      </g>

      {/* Florzinha aberta — Apricot + centro Azul Fechado */}
      <g transform="translate(94 188)">
        <circle cx="0" cy="-10" r="8" fill="#EF9472" />
        <circle cx="10" cy="-3" r="8" fill="#EF9472" />
        <circle cx="6" cy="9" r="8" fill="#EF9472" />
        <circle cx="-6" cy="9" r="8" fill="#EF9472" />
        <circle cx="-10" cy="-3" r="8" fill="#EF9472" />
        <circle cx="0" cy="0" r="5" fill="#E7B841" />
        <circle cx="0" cy="0" r="2.2" fill="#303B4C" />
      </g>

      {/* Pontos de cor e botões (marca registrada do moodboard) */}
      <circle cx="136" cy="84" r="5.5" fill="#E7B841" />
      <circle cx="116" cy="116" r="4" fill="#D52D78" />
      <circle cx="272" cy="122" r="4.5" fill="#D52D78" />
      <circle cx="182" cy="212" r="4" fill="#E7B841" />
      <circle cx="64" cy="154" r="3.5" fill="#EC4F22" />
      <circle cx="152" cy="48" r="3.5" fill="#EC4F22" />
      <circle cx="96" cy="248" r="3.2" fill="#D52D78" />

      {/* Traços botânicos finos (Ink details) */}
      <path
        d="M52 72C74 88 94 108 110 132"
        stroke="#F8F5EE"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M112 58C144 64 176 80 202 104"
        stroke="#F8F5EE"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
};

interface FigTreeProps {
  mode?: 'watermark' | 'editorial';
  className?: string;
}

/**
 * A Figueira Centenária — símbolo central de "À sombra da figueira"
 * Inspirada no painel visual do Sítio da Figueira (copa ampla, tronco entrelaçado e altar/banco de madeira).
 */
export const FigTreeIllustration: React.FC<FigTreeProps> = ({
  mode = 'watermark',
  className = '',
}) => {
  const isWatermark = mode === 'watermark';
  const strokeColor = isWatermark ? '#303B4C' : '#303B4C';
  const canopyLight = isWatermark ? 'none' : '#C6D7D0';
  const canopyMid = isWatermark ? 'none' : '#7E813C';
  const canopyDark = isWatermark ? 'none' : '#193C35';

  return (
    <svg
      viewBox="0 0 640 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Nuvens de copa orgânica da figueira */}
      {!isWatermark && (
        <g opacity="0.26">
          <ellipse cx="320" cy="134" rx="228" ry="86" fill={canopyLight} />
          <ellipse cx="194" cy="148" rx="112" ry="62" fill={canopyMid} opacity="0.55" />
          <ellipse cx="448" cy="146" rx="116" ry="60" fill={canopyMid} opacity="0.5" />
          <ellipse cx="320" cy="112" rx="146" ry="64" fill={canopyDark} opacity="0.35" />
        </g>
      )}

      {/* Contorno desenhado à mão da copa */}
      <path
        d="M84 196C52 178 58 128 96 112C102 74 148 48 194 60C226 30 288 20 332 42C374 20 442 28 468 62C516 54 562 84 562 124C594 140 592 188 552 200C520 212 462 214 422 204"
        stroke={strokeColor}
        strokeWidth={isWatermark ? '1.3' : '1.6'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M116 172C142 152 182 148 214 162M426 164C462 148 504 152 528 172M232 98C268 78 318 76 356 92M372 104C408 88 452 92 482 114"
        stroke={strokeColor}
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Galhos amplos e tronco escultural da figueira */}
      <path
        d="M294 328C298 282 294 248 274 214C244 176 184 164 134 174"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M348 328C344 282 348 246 370 212C402 174 464 164 514 174"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M312 328C314 274 308 228 284 186C262 148 228 124 196 112"
        stroke={strokeColor}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M330 328C328 274 334 226 360 184C384 146 418 122 452 110"
        stroke={strokeColor}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M321 246V128M321 174L282 128M321 164L364 122"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Raízes aéreas e raízes no gramado */}
      <path
        d="M214 182C212 224 214 268 218 316M428 184C430 226 428 268 424 316"
        stroke={strokeColor}
        strokeWidth="1"
        strokeDasharray="3 5"
        opacity="0.65"
      />
      <path
        d="M254 332C282 326 300 324 320 326C342 324 362 326 392 332"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Pórtico / banco de madeira da cerimônia sob a figueira */}
      <path
        d="M174 348H466M238 348V304H402V348M268 348V324H372V348"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      />
      {/* Caminho editorial ao centro */}
      <path
        d="M286 348L244 406M354 348L396 406"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Pontos florais sob a figueira no modo editorial */}
      {!isWatermark && (
        <g>
          <circle cx="242" cy="306" r="4" fill="#D52D78" />
          <circle cx="250" cy="302" r="3" fill="#EF9472" />
          <circle cx="396" cy="306" r="4" fill="#E7B841" />
          <circle cx="388" cy="302" r="3" fill="#D52D78" />
          <circle cx="152" cy="146" r="3.5" fill="#EF9472" opacity="0.85" />
          <circle cx="486" cy="144" r="3.5" fill="#E7B841" opacity="0.85" />
          <circle cx="322" cy="94" r="3.5" fill="#D52D78" opacity="0.85" />
        </g>
      )}
    </svg>
  );
};

export type EditorialIconName =
  | 'tree'
  | 'champagne'
  | 'glasses'
  | 'tulip'
  | 'suit'
  | 'dress'
  | 'pix'
  | 'rsvp';

/**
 * Ícones editoriais line-art 64px de traço fino (1.3px), sem preenchimento pesado —
 * assinatura visual dos cards brancos planos da referência Daniela & Moe.
 */
export const EditorialLineIcon: React.FC<{
  name: EditorialIconName;
  size?: number;
}> = ({ name, size = 60 }) => {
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
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M32 52V28M32 36L24 27M32 34L40 26M22 52H42"
            stroke="#303B4C"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="25" cy="21" r="2" fill="#D52D78" />
          <circle cx="41" cy="22" r="2" fill="#E7B841" />
        </svg>
      );

    case 'champagne':
      return (
        <svg {...common}>
          <path
            d="M21 15L26 30C27 33 25 36 22 37C19 38 16 36 15 33L13 18L21 15Z"
            stroke="#303B4C"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M22 37L25 49M20 51L30 48" stroke="#303B4C" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M43 15L38 30C37 33 39 36 42 37C45 38 48 36 49 33L51 18L43 15Z"
            stroke="#303B4C"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M42 37L39 49M44 51L34 48" stroke="#303B4C" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M32 10V15M28 12L30 15M36 12L34 15" stroke="#D52D78" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'glasses':
      return (
        <svg {...common}>
          <path
            d="M22 18H42L39 34C38.4 37.5 35.5 40 32 40C28.5 40 25.6 37.5 25 34L22 18Z"
            stroke="#303B4C"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M32 40V52M25 52H39" stroke="#303B4C" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M24 27C28 25.5 36 28.5 40 27" stroke="#EF9472" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="38" cy="14" r="2.2" stroke="#D52D78" strokeWidth="1.3" />
        </svg>
      );

    case 'tulip':
      return (
        <svg {...common}>
          <path
            d="M32 36C24 34 21 24 23 14C27 18 30 21 32 25C34 21 37 18 41 14C43 24 40 34 32 36Z"
            stroke="#303B4C"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M27 21C29 15 32 11 32 11C32 11 35 15 37 21"
            stroke="#D52D78"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M32 36V53" stroke="#303B4C" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M32 49C25 48 22 43 21 39C26 40 30 43 32 49ZM32 47C39 46 42 41 43 37C38 38 34 41 32 47Z"
            stroke="#303B4C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'suit':
      return (
        <svg {...common}>
          <path
            d="M22 14L32 27L42 14M22 14L14 21L17 52H47L50 21L42 14"
            stroke="#303B4C"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M26 14L32 21L38 14M32 27V52"
            stroke="#303B4C"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="36" cy="34" r="1.5" fill="#303B4C" />
          <circle cx="36" cy="41" r="1.5" fill="#303B4C" />
          <path d="M21 31H26" stroke="#D52D78" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'dress':
      return (
        <svg {...common}>
          <path
            d="M25 14L27 24L22 29L15 52H49L42 29L37 24L39 14"
            stroke="#303B4C"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M25 14C28 18 36 18 39 14M23 29H41"
            stroke="#D52D78"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'pix':
      return (
        <svg {...common}>
          <path
            d="M32 13L47 28L32 43L17 28L32 13Z"
            stroke="#303B4C"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M24 28L30 22C31.2 20.8 32.8 20.8 34 22L40 28M24 28L30 34C31.2 35.2 32.8 35.2 34 34L40 28"
            stroke="#D52D78"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M22 51H42" stroke="#303B4C" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'rsvp':
      return (
        <svg {...common}>
          <rect x="13" y="17" width="38" height="28" stroke="#303B4C" strokeWidth="1.4" />
          <path d="M13 18L32 33L51 18" stroke="#303B4C" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="32" cy="33" r="4" fill="#F8F5EE" stroke="#D52D78" strokeWidth="1.4" />
        </svg>
      );
  }
};
