import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_INFO } from '../config/weddingConfig';
import { FigueiraLineArt, FloralCorner, MonogramHJ } from './BotanicalArt';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(WEDDING_INFO.date.iso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const HeroSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section id="inicio" className="hero">
      {/* Cartão editorial fiel ao 02 Convite + 01 Save the Date */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="hero-card"
      >
        {/* Florais oficiais em aquarela exatamente nos cantos superior esquerdo e inferior direito */}
        <div className="hero-card__floral-tl animate-sway">
          <FloralCorner variant="tl" />
        </div>
        <div className="hero-card__floral-br animate-sway-br">
          <FloralCorner variant="br" />
        </div>

        {/* Figueira em traço azul em transparência ao fundo — exatamente como no convite */}
        <div className="hero-card__watermark">
          <FigueiraLineArt />
        </div>

        <div className="hero-card__content">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginBottom: '12px' }}
          >
            <MonogramHJ size={48} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            style={{
              fontSize: 'clamp(0.84rem, 1.5vw, 0.94rem)',
              fontWeight: 400,
              color: 'var(--color-azul-fechado)',
              maxWidth: '340px',
              lineHeight: 1.55,
            }}
          >
            {WEDDING_INFO.concept.poeticLead}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="hero__names-script"
          >
            <span>{WEDDING_INFO.couple.bride}</span>
            <span className="hero__names-e">e</span>
            <span>{WEDDING_INFO.couple.groom}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            style={{
              fontSize: 'clamp(0.82rem, 1.4vw, 0.92rem)',
              color: 'var(--color-azul-fechado)',
              maxWidth: '340px',
              lineHeight: 1.55,
            }}
          >
            É com alegria que convidamos você para celebrar a nossa.
          </motion.p>

          {/* Bloco de data fiel ao 02 Convite: SÁBADO | 24 ABRIL 2027 | 16:00 */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38 }}
            className="invite-date-lockup"
          >
            <span className="invite-date-lockup__side invite-date-lockup__side--left">
              {WEDDING_INFO.date.dayOfWeek}
            </span>
            <div className="invite-date-lockup__center">
              <span className="invite-date-lockup__day">{WEDDING_INFO.date.day}</span>
              <span className="invite-date-lockup__month">
                {WEDDING_INFO.date.month} · {WEDDING_INFO.date.year}
              </span>
            </div>
            <span className="invite-date-lockup__side invite-date-lockup__side--right">
              {WEDDING_INFO.date.time}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.44 }}
            style={{ marginBottom: '4px' }}
          >
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.25rem, 2.4vw, 1.5rem)',
                fontWeight: 500,
                color: 'var(--color-azul-fechado)',
              }}
            >
              {WEDDING_INFO.venue.name}
            </p>
            <p
              style={{
                fontSize: '0.78rem',
                color: 'var(--color-ink-muted)',
                marginTop: '2px',
              }}
            >
              {WEDDING_INFO.venue.address} · {WEDDING_INFO.venue.neighborhood}
            </p>
          </motion.div>

          {/* Contagem regressiva discreta */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5 }}
            className="hero__countdown"
            aria-label="Contagem regressiva para o casamento"
          >
            <div className="hero__countdown-cell">
              <span className="hero__countdown-num">{timeLeft.days}</span>
              <span className="hero__countdown-label">Dias</span>
            </div>
            <div className="hero__countdown-cell">
              <span className="hero__countdown-num">{pad(timeLeft.hours)}</span>
              <span className="hero__countdown-label">Horas</span>
            </div>
            <div className="hero__countdown-cell">
              <span className="hero__countdown-num">{pad(timeLeft.minutes)}</span>
              <span className="hero__countdown-label">Min</span>
            </div>
            <div className="hero__countdown-cell">
              <span className="hero__countdown-num">{pad(timeLeft.seconds)}</span>
              <span className="hero__countdown-label">Seg</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56 }}
            className="hero__actions"
          >
            <a href="#rsvp" className="pill-btn pill-btn--solid">
              Confirmar Presença
            </a>
            <a href="#pix" className="pill-btn">
              Presente
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
