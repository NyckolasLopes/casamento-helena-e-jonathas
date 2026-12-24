import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WEDDING_INFO } from '../config/weddingConfig';
import { EditorialReveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

export const StoryGallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = WEDDING_INFO.photos;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, photos.length]);

  return (
    <section id="historia" className="section section--blush">
      <div className="container">
        <EditorialReveal className="section-header">
          <span className="eyebrow eyebrow--accent">{WEDDING_INFO.welcome.eyebrow}</span>
          <h2 className="section-heading">{WEDDING_INFO.story.title}</h2>
          <div className="section-divider" />
          <p className="section-subheading" style={{ maxWidth: '640px' }}>
            “{WEDDING_INFO.concept.poeticLead}”
          </p>
        </EditorialReveal>

        {/* Texto editorial em duas passagens (Boas-vindas + Nossa História do site original) */}
        <EditorialReveal delay={0.1}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <p className="editorial-prose">{WEDDING_INFO.welcome.body}</p>
            <p className="editorial-prose">{WEDDING_INFO.story.body}</p>
          </div>
        </EditorialReveal>

        {/* Álbum Editorial Assimétrico com as 4 fotos reais em alta resolução */}
        <StaggerGroup className="editorial-gallery">
          {photos.map((photo, idx) => (
            <StaggerItem key={photo.id} className={`gallery-card gallery-card--${idx + 1}`}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  padding: 0,
                  width: '100%',
                  textAlign: 'inherit',
                  cursor: 'pointer',
                }}
                aria-label={`Ampliar foto: ${photo.alt}`}
              >
                <div
                  className="gallery-card__img-wrap"
                  style={{
                    aspectRatio: photo.aspect === 'landscape' ? '16 / 9' : '3 / 4',
                  }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="gallery-card__img"
                    style={{ objectPosition: photo.focal }}
                  />
                </div>
                <p className="gallery-card__caption">{photo.caption}</p>
              </button>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <EditorialReveal delay={0.15}>
          <p
            className="script-accent"
            style={{
              textAlign: 'center',
              fontSize: 'clamp(1.7rem, 3.2vw, 2.35rem)',
              marginTop: '52px',
              color: 'var(--color-azul-fechado)',
            }}
          >
            {WEDDING_INFO.concept.closingQuote}
          </p>
        </EditorialReveal>
      </div>

      {/* Lightbox Editorial */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-backdrop"
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Visualização ampliada de foto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                maxWidth: '940px',
                width: '100%',
                backgroundColor: '#FFFFFF',
                padding: '16px 16px 24px',
              }}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Fechar foto"
                className="pill-btn pill-btn--sm pill-btn--ink"
                style={{
                  position: 'absolute',
                  top: '24px',
                  right: '24px',
                  zIndex: 4,
                  backgroundColor: 'rgba(248, 245, 238, 0.92)',
                  padding: '8px 14px',
                }}
              >
                <X size={16} />
              </button>

              <img
                src={photos[activeIndex].src}
                alt={photos[activeIndex].alt}
                style={{
                  width: '100%',
                  maxHeight: '72vh',
                  objectFit: 'contain',
                  backgroundColor: '#F8F5EE',
                }}
              />

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  marginTop: '16px',
                  flexWrap: 'wrap',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '1.2rem',
                    color: 'var(--color-azul-fechado)',
                  }}
                >
                  {photos[activeIndex].caption}
                </p>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    className="pill-btn pill-btn--sm pill-btn--ink"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + photos.length) % photos.length)
                    }
                    aria-label="Foto anterior"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="pill-btn pill-btn--sm pill-btn--ink"
                    onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                    aria-label="Próxima foto"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
