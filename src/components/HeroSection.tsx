import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { WEDDING_INFO } from '../config/weddingConfig';
import { FigTreeIllustration, MonogramHJ, TulipCluster } from './BotanicalArt';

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

  const foliageY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.25]);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section id="inicio" ref={heroRef} className="hero">
      {/* Ilustrações botânicas sangrando nas quatro bordas com parallax suave */}
      <motion.div
        style={{ y: foliageY }}
        className="botanical-corner botanical-corner--tl animate-sway"
      >
        <TulipCluster variant="tl" />
      </motion.div>

      <motion.div
        style={{ y: foliageY }}
        className="botanical-corner botanical-corner--tr animate-sway-delayed"
      >
        <TulipCluster variant="tr" />
      </motion.div>

      <motion.div
        style={{ y: foliageY }}
        className="botanical-corner botanical-corner--bl animate-sway-delayed"
      >
        <TulipCluster variant="bl" />
      </motion.div>

      <motion.div
        style={{ y: foliageY }}
        className="botanical-corner botanical-corner--br animate-sway"
      >
        <TulipCluster variant="br" />
      </motion.div>

      {/* Figueira em transparência ao fundo — exatamente como no convite do moodboard */}
      <motion.div style={{ y: watermarkY }} className="hero__watermark">
        <FigTreeIllustration
          mode="watermark"
          className="w-full"
        />
      </motion.div>

      <motion.div style={{ opacity: contentOpacity }} className="hero__content">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '18px' }}
        >
          <MonogramHJ size={48} />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow"
        >
          {WEDDING_INFO.date.dayOfWeek} · {WEDDING_INFO.date.day} de {WEDDING_INFO.date.month} de{' '}
          {WEDDING_INFO.date.year} · {WEDDING_INFO.date.time}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="hero__names"
        >
          <span>{WEDDING_INFO.couple.bride}</span>
          <span className="hero__ampersand">&amp;</span>
          <span>{WEDDING_INFO.couple.groom}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="script-accent"
          style={{ fontSize: 'clamp(2rem, 4.4vw, 3.2rem)', marginBottom: '10px' }}
        >
          {WEDDING_INFO.concept.title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow"
          style={{ opacity: 0.78, fontSize: '0.72rem' }}
        >
          {WEDDING_INFO.venue.name} · {WEDDING_INFO.date.city}
        </motion.p>

        {/* Contagem Regressiva Editorial */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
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
            <span className="hero__countdown-label">Minutos</span>
          </div>
          <div className="hero__countdown-cell">
            <span className="hero__countdown-num">{pad(timeLeft.seconds)}</span>
            <span className="hero__countdown-label">Segundos</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="hero__actions"
        >
          <a href="#rsvp" className="pill-btn pill-btn--solid">
            Confirmar Presença
          </a>
          <a href="#pix" className="pill-btn">
            Mimo via Pix
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};
