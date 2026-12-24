import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MonogramHJ } from './BotanicalArt';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const EditorialReveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 26,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.14 }}
    transition={{ duration: 0.78, delay, ease: EDITORIAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.12 }}
    variants={{
      hidden: {},
      visible: {
        transition: { staggerChildren: 0.1 },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 24 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.72, ease: EDITORIAL_EASE },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

interface IntroCurtainProps {
  visible: boolean;
  onDismiss: () => void;
}

/**
 * Abertura poética inspirada na introdução do site original ("H & J" + "À sombra da figueira"),
 * desenhada como uma folha de convite que se eleva suavemente.
 */
export const IntroCurtain: React.FC<IntroCurtainProps> = ({ visible, onDismiss }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        exit={{ y: '-100%', opacity: 0.96 }}
        transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
        onClick={onDismiss}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 300,
          backgroundColor: '#F8F5EE',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px',
          cursor: 'pointer',
          padding: '24px',
        }}
        role="button"
        aria-label="Entrar no site de Helena e Jonathas"
      >
        <MonogramHJ size={76} animated />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: EDITORIAL_EASE }}
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.3rem, 3vw, 1.85rem)',
            color: '#303B4C',
          }}
        >
          À sombra da figueira
        </motion.p>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.65 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="eyebrow"
          style={{ fontSize: '0.68rem', marginTop: '6px' }}
        >
          24 · 04 · 2027 · PORTO ALEGRE
        </motion.span>
      </motion.div>
    )}
  </AnimatePresence>
);
