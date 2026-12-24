import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { MonogramHJ } from './BotanicalArt';

const NAV_ITEMS = [
  { href: '#historia', label: 'História' },
  { href: '#o-dia', label: 'O Grande Dia' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#padrinhos', label: 'Padrinhos' },
  { href: '#pix', label: 'Presente Pix' },
  { href: '#rsvp', label: 'Presença' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a href="#inicio" className="site-header__brand" aria-label="Início Helena e Jonathas">
            <MonogramHJ size={34} />
            <span className="eyebrow" style={{ fontSize: '0.7rem' }}>
              24.04.2027
            </span>
          </a>

          <nav className="site-header__nav" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-pill-link">
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="site-header__mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            <span className="eyebrow" style={{ fontSize: '0.68rem' }}>
              Menu
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 85,
              backgroundColor: 'rgba(248, 245, 238, 0.98)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '22px',
              padding: '24px',
            }}
          >
            <MonogramHJ size={54} />
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-pill-link"
                style={{ fontSize: '0.92rem' }}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#rsvp"
              className="pill-btn pill-btn--solid"
              style={{ marginTop: '12px' }}
              onClick={() => setMobileOpen(false)}
            >
              Confirmar Presença
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
