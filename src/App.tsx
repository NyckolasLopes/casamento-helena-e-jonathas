import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StoryGallerySection } from './components/StoryGallerySection';
import { DayDetailsSection } from './components/DayDetailsSection';
import { MenuSection } from './components/MenuSection';
import { GodparentsSection } from './components/GodparentsSection';
import { PixGiftSection } from './components/PixGiftSection';
import { RsvpSection } from './components/RsvpSection';
import { Footer } from './components/Footer';
import { CoupleAdminModal } from './components/CoupleAdminModal';
import { IntroCurtain } from './components/MotionPrimitives';
import type { PixConfig } from './config/weddingConfig';
import {
  deleteRsvp,
  loadGuestbook,
  loadPixConfig,
  loadRsvps,
  loadWebhookUrl,
  saveGuestbookEntry,
  savePixConfig,
  saveRsvp,
  saveWebhookUrl,
  type GuestbookEntry,
  type RsvpRecord,
} from './utils/storage';

export const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const [showIntro, setShowIntro] = useState(true);
  const [adminOpen, setAdminOpen] = useState(false);

  const [pixConfig, setPixConfig] = useState<PixConfig>(() => loadPixConfig());
  const [webhookUrl, setWebhookUrl] = useState<string>(() => loadWebhookUrl());
  const [rsvps, setRsvps] = useState<RsvpRecord[]>(() => loadRsvps());
  const [guestbook, setGuestbook] = useState<GuestbookEntry[]>(() => loadGuestbook());

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 1650);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSavePixConfig = (next: PixConfig) => {
    setPixConfig(next);
    savePixConfig(next);
  };

  const handleSaveWebhookUrl = (url: string) => {
    setWebhookUrl(url);
    saveWebhookUrl(url);
  };

  const handleAddRsvp = (record: RsvpRecord) => {
    setRsvps(saveRsvp(record));
  };

  const handleDeleteRsvp = (id: string) => {
    setRsvps(deleteRsvp(id));
  };

  const handleAddGuestbook = (entry: GuestbookEntry) => {
    setGuestbook(saveGuestbookEntry(entry));
  };

  return (
    <>
      <IntroCurtain visible={showIntro} onDismiss={() => setShowIntro(false)} />

      <motion.div
        className="scroll-progress"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />

      <Navbar />

      <main>
        <HeroSection />
        <StoryGallerySection />
        <DayDetailsSection />
        <MenuSection />
        <GodparentsSection />
        <PixGiftSection
          pixConfig={pixConfig}
          onSavePixConfig={handleSavePixConfig}
        />
        <RsvpSection
          pixConfig={pixConfig}
          webhookUrl={webhookUrl}
          onAddRsvp={handleAddRsvp}
          guestbook={guestbook}
          onAddGuestbook={handleAddGuestbook}
        />
      </main>

      <Footer onOpenAdmin={() => setAdminOpen(true)} />

      <CoupleAdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        pixConfig={pixConfig}
        onSavePixConfig={handleSavePixConfig}
        webhookUrl={webhookUrl}
        onSaveWebhookUrl={handleSaveWebhookUrl}
        rsvps={rsvps}
        onDeleteRsvp={handleDeleteRsvp}
      />
    </>
  );
};

export default App;
