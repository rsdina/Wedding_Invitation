import { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { GENERATED_IMAGES, WeddingData } from '../types/wedding';
import {
  BengaliAlponaDivider,
  BloomingFloralCluster,
  HangingLantern,
  IslamicGeometricPattern,
} from './RoyalOrnaments';

interface CoupleShowcaseProps {
  data: WeddingData;
}

export function CoupleShowcase({ data }: CoupleShowcaseProps) {
  const [replayKey, setReplayKey] = useState(0);
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="couple"
      className="relative overflow-hidden bg-[#2C050D] pt-10 pb-20 text-[#FBF6EE] sm:pt-14 sm:pb-24"
    >
      {/* Royal Mughal Palace Courtyard Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={GENERATED_IMAGES.palaceBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-28 scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(44,5,13,0.88) 0%, rgba(11,59,46,0.58) 42%, rgba(74,8,21,0.94) 88%, #3B0611 100%)',
          }}
        />
      </div>

      <IslamicGeometricPattern opacity={0.09} color="#F2D27A" />

      {/* Hanging Palace Lanterns */}
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex max-w-6xl justify-between px-4 sm:px-12">
        <HangingLantern size="lg" delay={0.2} />
        <HangingLantern size="md" delay={0.9} slow className="hidden md:block" />
        <HangingLantern size="md" delay={0.5} slow className="hidden md:block" />
        <HangingLantern size="lg" delay={1.3} />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 sm:px-6">
        {/* Sacred Arabic Calligraphy Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 text-center"
        >
          <p
            className="font-arabic text-2xl text-[#F5DA82] drop-shadow-[0_2px_10px_rgba(212,175,55,0.35)] sm:text-3xl"
            dir="rtl"
            lang="ar"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p className="font-bengali mt-1.5 text-sm text-[#F5D5D8]/90 sm:text-base">
            রয়েল বেঙ্গলি মুসলিম বিবাহের শুভ আমন্ত্রণ
          </p>
        </motion.div>

        {/* Main Attraction: Animated 3D Fairytale Bride & Groom in Mughal Arch */}
        <div key={replayKey} className="relative mx-auto w-full max-w-[460px] sm:max-w-[520px]">
          {/* Radiant Golden Palace Halo Behind Arch */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute -inset-6 rounded-t-[20rem] bg-[radial-gradient(circle_at_50%_40%,rgba(242,210,122,0.35),rgba(110,18,38,0.1)_60%,transparent_80%)] blur-2xl"
            aria-hidden="true"
          />

          {/* Outer Ornate Mughal Arch Border */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-t-[16rem] rounded-b-3xl border-2 border-[#D4AF37]/80 bg-[#3B0611] p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.65)] sm:p-3.5"
          >
            <div className="relative overflow-hidden rounded-t-[15.2rem] rounded-b-2xl border border-[#F2D27A]/50 bg-[#1B0509]">
              {/* Couple Scene with Gentle Breathing & Groom-to-Bride Romantic Motion */}
              <motion.div
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{
                  opacity: 1,
                  scale: [1.02, 1.035, 1.02],
                  y: [0, -3, 0],
                }}
                transition={{
                  opacity: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
                  scale: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
                  y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="relative aspect-[3/4] w-full overflow-hidden"
              >
                {!imageError ? (
                  <img
                    src={GENERATED_IMAGES.coupleHero}
                    alt="3D fairytale illustration of Bengali Muslim bride Atika in royal maroon and gold lehenga and groom Nadim in black embroidered sherwani standing together in a Mughal palace garden"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#5C0A1B] to-[#0B3B2E] p-8 text-center">
                    <Sparkles className="mb-3 h-10 w-10 text-[#F2D27A]" />
                    <p className="font-cinzel text-xl text-[#F5DA82]">
                      {data.brideName} &amp; {data.groomName}
                    </p>
                  </div>
                )}

                {/* Animated Sheer Bridal Veil Shimmer & Soft Breeze Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[18%] left-[12%] h-[58%] w-[44%] rounded-full bg-gradient-to-br from-[#9E1933]/30 via-[#F2D27A]/15 to-transparent blur-md animate-veil-breeze"
                />

                {/* Soft Golden Light Sweep Across Couple */}
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-120%', opacity: 0 }}
                  animate={{ x: '130%', opacity: [0, 0.35, 0] }}
                  transition={{ duration: 2.8, delay: 0.4, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#FFF2B8]/35 to-transparent"
                />

                {/* Subtle Bottom Vignette Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#24040A]/85 via-[#24040A]/25 to-transparent"
                />

                {/* Animated Sparkle Motes Floating Around Couple */}
                <motion.div
                  aria-hidden="true"
                  animate={{ opacity: [0.35, 0.9, 0.35], y: [0, -10, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute top-[26%] left-[22%] h-2 w-2 rounded-full bg-[#FFF2B8] shadow-[0_0_12px_4px_rgba(242,210,122,0.85)]"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ opacity: [0.25, 0.85, 0.25], y: [0, -14, 0] }}
                  transition={{ duration: 5.2, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute top-[32%] right-[20%] h-1.5 w-1.5 rounded-full bg-[#FFF2B8] shadow-[0_0_10px_3px_rgba(242,210,122,0.85)]"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ opacity: [0.3, 0.9, 0.3], y: [0, -8, 0] }}
                  transition={{ duration: 4.1, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute bottom-[26%] left-[48%] h-2 w-2 rounded-full bg-[#F5DA82] shadow-[0_0_12px_4px_rgba(242,210,122,0.8)]"
                />
              </motion.div>
            </div>

            {/* Blooming Flowers Around Their Feet */}
            <div className="pointer-events-none absolute -bottom-3 -left-4 z-20 w-36 sm:-bottom-4 sm:-left-6 sm:w-44">
              <BloomingFloralCluster variant="maroon" />
            </div>
            <div className="pointer-events-none absolute -right-4 -bottom-3 z-20 w-36 sm:-right-6 sm:-bottom-4 sm:w-44">
              <BloomingFloralCluster variant="ivory" />
            </div>
          </motion.div>

          {/* Subtle Replay Entrance Action */}
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="font-cinzel inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#4A0815]/70 px-4 py-1.5 text-[11px] tracking-[0.14em] text-[#F5DA82]/90 uppercase transition-colors hover:border-[#F2D27A] hover:bg-[#5C0A1B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D27A]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Replay Royal Entrance</span>
            </button>
          </div>
        </div>

        {/* Couple Name Reveal */}
        <motion.div
          key={`names-${replayKey}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-3xl text-center"
        >
          <p className="font-cinzel text-xs tracking-[0.28em] text-[#F5D5D8]/85 uppercase sm:text-sm">
            By the Grace of Almighty Allah
          </p>

          <h1 className="font-cinzel gold-shimmer-text mt-4 text-3xl font-semibold tracking-[0.06em] uppercase text-balance sm:text-5xl">
            {data.brideName}
          </h1>

          <div className="my-2 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#D4AF37]/50 sm:w-16" aria-hidden="true" />
            <span className="font-cormorant text-3xl italic text-[#F5DA82] sm:text-4xl">&amp;</span>
            <span className="h-px w-10 bg-[#D4AF37]/50 sm:w-16" aria-hidden="true" />
          </div>

          <h2 className="font-cinzel gold-shimmer-text text-3xl font-semibold tracking-[0.06em] uppercase text-balance sm:text-5xl">
            {data.groomName}
          </h2>

          <BengaliAlponaDivider light className="mt-5 mb-3" />

          <p className="font-cormorant text-xl italic tracking-wide text-[#FBF6EE] sm:text-2xl">
            “{data.tagline}”
          </p>
          <p className="font-bengali mt-1.5 text-sm text-[#F2D27A]/85 sm:text-base">
            দুটি হৃদয়, এক সুন্দর পথচলা · ঢাকা, বাংলাদেশ
          </p>
        </motion.div>
      </div>
    </section>
  );
}
