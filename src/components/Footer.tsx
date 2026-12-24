import React from 'react';
import { Lock } from 'lucide-react';
import { WEDDING_INFO } from '../config/weddingConfig';
import { FloralCorner, MonogramHJ } from './BotanicalArt';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  return (
    <footer className="site-footer">
      <div className="site-footer__floral-bl">
        <FloralCorner variant="bl" />
      </div>
      <div className="site-footer__floral-br">
        <FloralCorner variant="br" />
      </div>

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        <MonogramHJ size={46} />

        <p
          className="script-accent"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 3.1rem)', marginTop: '4px' }}
        >
          {WEDDING_INFO.couple.fullName}
        </p>

        <span className="eyebrow" style={{ lineHeight: 1.7 }}>
          {WEDDING_INFO.date.formattedShort} · {WEDDING_INFO.venue.name} · {WEDDING_INFO.date.city}
        </span>

        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.15rem',
            color: 'var(--color-ink-muted)',
            maxWidth: '460px',
            marginTop: '4px',
          }}
        >
          {WEDDING_INFO.concept.identityNote}
        </p>

        <div style={{ marginTop: '20px' }}>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="pill-btn pill-btn--sm pill-btn--ink"
            style={{ opacity: 0.78 }}
          >
            <Lock size={13} />
            Área dos Noivos
          </button>
        </div>
      </div>
    </footer>
  );
};
