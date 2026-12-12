import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { AmbientParticles } from './components/AmbientParticles';
import { ClosingBlessingsSection } from './components/ClosingBlessingsSection';
import { CoupleShowcase } from './components/CoupleShowcase';
import { EnvelopeOpening } from './components/EnvelopeOpening';
import { HostGuestStudio } from './components/HostGuestStudio';
import { InvitationCardSection } from './components/InvitationCardSection';
import { TopNav } from './components/TopNav';
import { VenueSection } from './components/VenueSection';
import { WeddingEventsSection } from './components/WeddingEventsSection';
import { DEFAULT_WEDDING_DATA } from './types/wedding';

function getInitialUrlState() {
  const params = new URLSearchParams(window.location.search);
  const rawGuest = params.get('guest') ?? params.get('to') ?? '';
  const cleanedGuest = rawGuest.trim().slice(0, 80);
  const hostParam = params.get('host');
  const isHost = hostParam === '1' || hostParam === 'true' || window.location.hash === '#host';
  return {
    guestName: cleanedGuest || undefined,
    isHost,
  };
}

export default function App() {
  const initial = getInitialUrlState();
  const [guestName, setGuestName] = useState<string | undefined>(initial.guestName);
  const [isHostMode, setIsHostMode] = useState<boolean>(initial.isHost);
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [envelopeKey, setEnvelopeKey] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'g') {
        e.preventDefault();
        setIsHostMode((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (isHostMode) {
    return (
      <HostGuestStudio
        data={DEFAULT_WEDDING_DATA}
        onExitHostMode={() => {
          setGuestName(undefined);
          setIsHostMode(false);
        }}
        onPreviewGuest={(name) => {
          setGuestName(name);
          setIsHostMode(false);
          setEnvelopeKey((k) => k + 1);
          setIsEnvelopeOpen(false);
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  const handleReplayEnvelope = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setEnvelopeKey((k) => k + 1);
    setIsEnvelopeOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[#2C050D] text-[#2B0910] selection:bg-[#6E1226] selection:text-[#FBF6EE]">
      <AmbientParticles density={38} />

      {!isEnvelopeOpen && (
        <EnvelopeOpening
          key={envelopeKey}
          data={DEFAULT_WEDDING_DATA}
          guestName={guestName}
          onOpenComplete={() => {
            setIsEnvelopeOpen(true);
            window.scrollTo({ top: 0 });
          }}
        />
      )}

      {isEnvelopeOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <TopNav data={DEFAULT_WEDDING_DATA} />
          <main>
            <CoupleShowcase data={DEFAULT_WEDDING_DATA} />
            <InvitationCardSection data={DEFAULT_WEDDING_DATA} guestName={guestName} />
            <WeddingEventsSection data={DEFAULT_WEDDING_DATA} />
            <VenueSection data={DEFAULT_WEDDING_DATA} />
          </main>
          <ClosingBlessingsSection
            data={DEFAULT_WEDDING_DATA}
            onReplayEnvelope={handleReplayEnvelope}
            onSecretHostOpen={() => setIsHostMode(true)}
          />
        </motion.div>
      )}
    </div>
  );
}
