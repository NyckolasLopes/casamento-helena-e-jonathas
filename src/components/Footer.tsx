import React from 'react';
import { Lock } from 'lucide-react';
import { WEDDING_INFO } from '../config/weddingConfig';
import { MonogramHJ, TulipCluster } from './BotanicalArt';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  return (
    <footer className="site-footer">
      <div className="botanical-corner botanical-corner--bl animate-sway" style={{ opacity: 0.42 }}>
        <TulipCluster variant="bl" />
      </div>
      <div className="botanical-corner botanical-corner--br animate-sway-delayed" style={{ opacity: 0.42 }}>
        <TulipCluster variant="br" />
      </div>

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <MonogramHJ size={52} />

        <p
          className="script-accent"
          style={{ fontSize: 'clamp(2.1rem, 5vw, 3.1rem)', marginTop: '4px' }}
        >
          {WEDDING_INFO.couple.fullName}
        </p>

        <span className="eyebrow" style={{ lineHeight: 1.7 }}>
          {WEDDING_INFO.date.formattedShort} · {WEDDING_INFO.venue.name} · {WEDDING_INFO.date.city}
        </span>

        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: '1.15rem',
            opacity: 0.78,
            maxWidth: '460px',
            marginTop: '6px',
          }}
        >
          “{WEDDING_INFO.concept.closingQuote}”
        </p>

        <div style={{ marginTop: '24px' }}>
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
