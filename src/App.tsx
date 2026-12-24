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
  addGuestbookEntry,
  createRsvp,
  deleteRsvpRecord,
  fetchGuestbook,
  fetchPixConfig,
  fetchRsvps,
  getCoupleSession,
  loadPixConfigSync,
  loadWebhookUrl,
  registerPixGiftFromGuest,
  savePixConfig,
  saveWebhookUrl,
  signInCouple,
  signOutCouple,
  updateRsvpGift,
  type CoupleSession,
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

  const [session, setSession] = useState<CoupleSession | null>(null);
  const [pixConfig, setPixConfig] = useState<PixConfig>(() => loadPixConfigSync());
  const [webhookUrl, setWebhookUrl] = useState<string>(() => loadWebhookUrl());
  const [rsvps, setRsvps] = useState<RsvpRecord[]>([]);
  const [guestbook, setGuestbook] = useState<GuestbookEntry[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 1650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    fetchPixConfig().then(setPixConfig);
    fetchGuestbook().then(setGuestbook);
    getCoupleSession().then((activeSession) => {
      setSession(activeSession);
      if (activeSession) {
        fetchRsvps().then(setRsvps);
      }
    });
  }, []);

  const handleLogin = async (email: string, password: string) => {
    const res = await signInCouple(email, password);
    if (res.session) {
      setSession(res.session);
      const list = await fetchRsvps();
      setRsvps(list);
    }
    return { error: res.error };
  };

  const handleLogout = async () => {
    await signOutCouple();
    setSession(null);
    setRsvps([]);
  };

  const handleSavePixConfig = async (next: PixConfig) => {
    const res = await savePixConfig(next);
    if (!res.error) {
      setPixConfig(next);
    }
    return res;
  };

  const handleSaveWebhookUrl = (url: string) => {
    setWebhookUrl(url);
    saveWebhookUrl(url);
  };

  const handleAddRsvp = async (input: Omit<RsvpRecord, 'id' | 'createdAt'>) => {
    const { record, list } = await createRsvp(input);
    if (session) {
      setRsvps(list);
    }
    return record;
  };

  const handleUpdateRsvpGift = async (
    id: string,
    giftAmount: number,
    giftConfirmed: boolean,
    giftNote: string
  ) => {
    const updated = await updateRsvpGift(id, giftAmount, giftConfirmed, giftNote);
    setRsvps(updated);
  };

  const handleDeleteRsvp = async (id: string) => {
    const updated = await deleteRsvpRecord(id);
    setRsvps(updated);
  };

  const handleRegisterGift = async (params: {
    name: string;
    amount: number;
    note?: string;
  }) => {
    const updated = await registerPixGiftFromGuest(params);
    if (session) {
      setRsvps(updated);
    }
  };

  const handleAddGuestbook = async (entry: Omit<GuestbookEntry, 'id' | 'createdAt'>) => {
    const updated = await addGuestbookEntry(entry);
    setGuestbook(updated);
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
          onOpenAdmin={() => setAdminOpen(true)}
          onRegisterGift={handleRegisterGift}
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
        session={session}
        onLogin={handleLogin}
        onLogout={handleLogout}
        pixConfig={pixConfig}
        onSavePixConfig={handleSavePixConfig}
        webhookUrl={webhookUrl}
        onSaveWebhookUrl={handleSaveWebhookUrl}
        rsvps={rsvps}
        onUpdateRsvpGift={handleUpdateRsvpGift}
        onDeleteRsvp={handleDeleteRsvp}
      />
    </>
  );
};

export default App;
