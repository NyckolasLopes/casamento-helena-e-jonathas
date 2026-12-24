import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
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
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const floralY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const figueiraY = useTransform(scrollYProgress, [0, 1], [0, 52]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section id="inicio" ref={heroRef} className="hero-stage">
      {/* Florais oficiais em aquarela sangrando diretamente das bordas da tela com parallax */}
      <motion.div
        style={{ y: floralY }}
        className="hero-stage__floral-tl animate-sway"
      >
        <FloralCorner variant="tl" />
      </motion.div>

      <motion.div
        style={{ y: floralY }}
        className="hero-stage__floral-br animate-sway-br"
      >
        <FloralCorner variant="br" />
      </motion.div>

      {/* Figueira em traço azul ampla e etérea integrada ao fundo do site */}
      <motion.div style={{ y: figueiraY }} className="hero-stage__watermark">
        <FigueiraLineArt />
      </motion.div>

      <motion.div style={{ opacity: contentOpacity }} className="hero-stage__content">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '12px' }}
        >
          <MonogramHJ size={48} />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="eyebrow"
        >
          {WEDDING_INFO.concept.poeticLead}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="hero__names-script"
        >
          <span>{WEDDING_INFO.couple.bride}</span>
          <span className="hero__names-e">e</span>
          <span>{WEDDING_INFO.couple.groom}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.26 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.15rem, 2.2vw, 1.48rem)',
            color: 'var(--color-ink-muted)',
            marginBottom: '6px',
          }}
        >
          {WEDDING_INFO.concept.title}
        </motion.p>

        {/* Bloco de data editorial com filetes verticais */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32 }}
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

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          className="eyebrow"
          style={{ fontSize: '0.7rem', color: 'var(--color-azul-fechado)' }}
        >
          {WEDDING_INFO.venue.name} · {WEDDING_INFO.date.city}
        </motion.p>

        {/* Contagem Regressiva */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.44 }}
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
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.5 }}
          className="hero__actions"
        >
          <a href="#rsvp" className="pill-btn pill-btn--solid">
            Confirmar Presença
          </a>
          <a href="#pix" className="pill-btn">
            Presente
          </a>
        </motion.div>

        <motion.a
          href="#historia"
          aria-label="Rolar para Nossa História"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="hero-stage__scroll-cue"
        >
          <ChevronDown size={20} />
        </motion.a>
      </motion.div>
    </section>
  );
};
