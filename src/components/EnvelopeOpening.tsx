import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BengaliAlponaDivider,
  HangingLantern,
  IslamicGeometricPattern,
  WaxSealEmblem,
} from './RoyalOrnaments';
import { WeddingData } from '../types/wedding';

interface EnvelopeOpeningProps {
  data: WeddingData;
  guestName?: string;
  onOpenComplete: () => void;
}

export function EnvelopeOpening({ data, guestName, onOpenComplete }: EnvelopeOpeningProps) {
  const [stage, setStage] = useState<'sealed' | 'unsealing' | 'rising' | 'fading'>('sealed');

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    setStage('unsealing');
    window.setTimeout(() => setStage('rising'), 620);
    window.setTimeout(() => setStage('fading'), 1950);
    window.setTimeout(() => onOpenComplete(), 2500);
  };

  const isFlapOpen = stage === 'unsealing' || stage === 'rising' || stage === 'fading';
  const isCardRising = stage === 'rising' || stage === 'fading';

  return (
    <AnimatePresence>
      <motion.section
        key="royal-envelope-stage"
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === 'fading' ? 0 : 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center overflow-y-auto overflow-x-hidden bg-gradient-to-b from-[#07281F] via-[#0B3B2E] to-[#061F18] px-4 py-8 text-[#FBF6EE]"
        aria-label="Royal Wedding Envelope Opening"
      >
        {/* Warm Ivory & Emerald Palace Glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(251,246,238,0.16) 0%, rgba(212,175,55,0.08) 38%, rgba(7,40,31,0.92) 85%)',
          }}
          aria-hidden="true"
        />

        <IslamicGeometricPattern opacity={0.11} color="#E6C465" />

        {/* Mughal Scalloped Arch Framing */}
        <div
          className="pointer-events-none absolute inset-x-4 top-4 bottom-4 mx-auto max-w-4xl rounded-t-[16rem] rounded-b-3xl border border-[#D4AF37]/30"
          aria-hidden="true"
        >
          <div className="absolute inset-2 rounded-t-[15.5rem] rounded-b-2xl border border-[#FBF6EE]/15" />
        </div>

        {/* Hanging Royal Brass Lanterns */}
        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex max-w-4xl justify-between px-6 sm:px-14">
          <HangingLantern size="md" delay={0.1} />
          <HangingLantern size="sm" delay={0.9} slow className="hidden sm:block" />
          <HangingLantern size="sm" delay={0.4} slow className="hidden sm:block" />
          <HangingLantern size="md" delay={1.2} />
        </div>

        {/* Main Content Stack */}
        <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
          {/* Arabic Calligraphy Bismillah */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 sm:mb-6"
          >
            <p
              className="font-arabic text-3xl leading-relaxed tracking-normal text-[#F5DA82] drop-shadow-[0_2px_12px_rgba(212,175,55,0.4)] sm:text-4xl"
              dir="rtl"
              lang="ar"
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p className="font-cormorant mt-2 text-base italic tracking-wide text-[#FBF6EE]/90 sm:text-lg">
              Together with the blessings of Almighty Allah
            </p>
            <p className="font-bengali mt-1 text-xs tracking-wide text-[#F2D27A]/80 sm:text-sm">
              বিসমিল্লাহির রাহমানির রাহিম · শুভ বিবাহের আমন্ত্রণ
            </p>
          </motion.div>

          {/* 3D Royal Maroon Wedding Envelope */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-2 mb-7 w-full max-w-[360px] sm:max-w-[430px]"
            style={{ perspective: '1400px' }}
          >
            <div
              onClick={handleOpen}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpen();
                }
              }}
              aria-label="Open Royal Wedding Invitation Envelope"
              className="group relative mx-auto aspect-[4/2.75] w-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D27A]"
            >
              {/* Envelope Back Interior */}
              <div className="absolute inset-0 rounded-xl border border-[#D4AF37]/50 bg-gradient-to-b from-[#3A0510] to-[#5C0A1B] shadow-[0_28px_60px_rgba(0,0,0,0.65)]" />

              {/* Rising Golden Invitation Card Inside Envelope */}
              <motion.div
                initial={false}
                animate={
                  isCardRising
                    ? { y: -115, scale: 1.04, opacity: 1 }
                    : { y: 8, scale: 0.95, opacity: 0.95 }
                }
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-lg border-2 border-[#D4AF37] bg-gradient-to-br from-[#FFF9EC] via-[#F9EDD4] to-[#EED9A5] px-4 py-3 text-center shadow-[0_12px_35px_rgba(0,0,0,0.45)]"
              >
                <div className="flex h-full w-full flex-col items-center justify-center rounded border border-[#B88926]/45 px-3 py-2">
                  <span className="font-cinzel text-[10px] tracking-[0.25em] text-[#7A162B] uppercase">
                    {guestName ? `Cordially For ${guestName}` : 'Royal Wedding Invitation'}
                  </span>
                  <h2 className="font-cinzel mt-1.5 text-lg font-semibold text-[#4A0815] sm:text-xl">
                    {data.brideName.split(' ')[0]} &amp; {data.groomName.split(' ')[1] || data.groomName.split(' ')[0]}
                  </h2>
                  <BengaliAlponaDivider className="py-1" />
                  <p className="font-cormorant text-xs italic text-[#5C0A1B] sm:text-sm">
                    {data.nikah.date} · Dhaka
                  </p>
                </div>
              </motion.div>

              {/* Envelope Pocket Front (Left, Right, Bottom Triangular Folds) */}
              <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-xl border border-[#D4AF37]/55">
                {/* Left Fold */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#680E21] to-[#490614]"
                  style={{ clipPath: 'polygon(0 0, 52% 52%, 0 100%)' }}
                />
                {/* Right Fold */}
                <div
                  className="absolute inset-0 bg-gradient-to-bl from-[#680E21] to-[#490614]"
                  style={{ clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)' }}
                />
                {/* Bottom Fold */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#4A0715] via-[#6E1226] to-[#7D152C]"
                  style={{ clipPath: 'polygon(0 100%, 50% 42%, 100% 100%)' }}
                />
                {/* Gold Foil Filigree Trim Along Pocket Seams */}
                <svg
                  viewBox="0 0 400 275"
                  className="absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 275 L200 116 L400 275"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="1.5"
                    strokeOpacity="0.65"
                  />
                  <rect
                    x="10"
                    y="10"
                    width="380"
                    height="255"
                    rx="8"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="1"
                    strokeOpacity="0.45"
                  />
                </svg>
              </div>

              {/* Envelope Top Flap (3D Hinged) */}
              <motion.div
                initial={false}
                animate={{ rotateX: isFlapOpen ? 175 : 0 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  zIndex: isFlapOpen ? 5 : 30,
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[58%]"
              >
                <svg viewBox="0 0 400 160" className="h-full w-full drop-shadow-lg" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="maroon-flap" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#7C142B" />
                      <stop offset="100%" stopColor="#520817" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 0 L396 0 L200 154 Z"
                    fill="url(#maroon-flap)"
                    stroke="#D4AF37"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M28 8 L372 8 L200 140 Z"
                    fill="none"
                    stroke="#F2D27A"
                    strokeOpacity="0.4"
                    strokeWidth="1"
                  />
                </svg>
              </motion.div>

              {/* Golden Floral Wax Seal */}
              <motion.div
                initial={false}
                animate={
                  isFlapOpen
                    ? { scale: 1.35, opacity: 0, y: -16 }
                    : { scale: 1, opacity: 1, y: 0 }
                }
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute top-[50%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="animate-seal-pulse rounded-full transition-transform duration-300 group-hover:scale-105">
                  <WaxSealEmblem className="h-20 w-20 sm:h-24 sm:w-24" />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {guestName && (
            <p className="font-cormorant mb-4 text-xl italic tracking-wide text-[#F5DA82] sm:text-2xl">
              Specially addressed to <span className="font-semibold not-italic text-[#FFF8E6]">{guestName}</span>
            </p>
          )}

          {/* Animated CTA Button */}
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={stage !== 'sealed'}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="font-cinzel relative inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#F2D27A] bg-gradient-to-r from-[#5C0A1B] via-[#7B1328] to-[#5C0A1B] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#FFF3CA] shadow-[0_10px_30px_rgba(212,175,55,0.28)] transition-all duration-200 hover:border-[#FFF1B8] hover:shadow-[0_12px_36px_rgba(242,210,122,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D27A] disabled:opacity-60 sm:px-9 sm:text-sm whitespace-nowrap shrink-0"
          >
            {stage === 'sealed' ? 'OPEN YOUR ROYAL INVITATION' : 'UNVEILING ROYAL INVITATION...'}
          </motion.button>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
