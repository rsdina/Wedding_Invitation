import { useState } from 'react';
import { motion } from 'motion/react';
import { MailOpen } from 'lucide-react';
import { GENERATED_IMAGES, WeddingData } from '../types/wedding';
import {
  BengaliAlponaDivider,
  BloomingFloralCluster,
  HangingLantern,
  IslamicGeometricPattern,
} from './RoyalOrnaments';

interface ClosingBlessingsSectionProps {
  data: WeddingData;
  onReplayEnvelope: () => void;
  onSecretHostOpen?: () => void;
}

export function ClosingBlessingsSection({
  data,
  onReplayEnvelope,
  onSecretHostOpen,
}: ClosingBlessingsSectionProps) {
  const [imgErr, setImgErr] = useState(false);

  const brideFirst = data.brideName.trim().split(' ')[0] || 'Atika';
  const groomParts = data.groomName.trim().split(' ');
  const groomShort =
    groomParts.length > 1 && groomParts[0].toLowerCase() === 'md'
      ? groomParts[1]
      : groomParts[0] || 'Nadim';

  return (
    <footer
      id="blessings"
      className="relative overflow-hidden bg-gradient-to-b from-[#3A0611] via-[#27040B] to-[#130206] pt-20 pb-14 text-[#FBF6EE] sm:pt-28"
    >
      <IslamicGeometricPattern opacity={0.1} color="#F2D27A" />

      {/* Hanging Glowing Lanterns */}
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex max-w-5xl justify-between px-6 sm:px-14">
        <HangingLantern size="lg" delay={0.2} />
        <HangingLantern size="md" delay={0.8} slow className="hidden sm:block" />
        <HangingLantern size="lg" delay={1.3} />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        {/* Consistent Couple Standing Beneath Royal Floral Arch */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mb-10 w-full max-w-[400px] sm:max-w-[440px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 rounded-t-[18rem] bg-[radial-gradient(circle_at_50%_45%,rgba(242,210,122,0.28),transparent_72%)] blur-2xl"
          />

          <div className="relative overflow-hidden rounded-t-[15rem] rounded-b-3xl border-2 border-[#D4AF37]/75 bg-[#2A050D] p-2.5 shadow-[0_26px_65px_rgba(0,0,0,0.65)] sm:p-3">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-[14.2rem] rounded-b-2xl border border-[#F2D27A]/40">
              {!imgErr ? (
                <motion.img
                  src={GENERATED_IMAGES.coupleClosing}
                  alt="Bengali Muslim bride Atika in maroon and gold lehenga and groom Nadim in black sherwani standing hand in hand beneath a royal maroon and ivory floral arch with hanging lanterns"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErr(true)}
                  animate={{ scale: [1.01, 1.03, 1.01] }}
                  transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#4A0815] text-[#F5DA82]">
                  <span className="font-cinzel text-xl">
                    {brideFirst} &amp; {groomShort}
                  </span>
                </div>
              )}

              {/* Veil Breeze Shimmer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[24%] left-[20%] h-[50%] w-[34%] rounded-full bg-gradient-to-br from-[#9E1933]/25 via-[#F2D27A]/15 to-transparent blur-md animate-veil-breeze"
              />
            </div>

            {/* Blooming Flowers Along Base */}
            <div className="pointer-events-none absolute -bottom-3 -left-3 w-32 sm:w-40">
              <BloomingFloralCluster variant="maroon" />
            </div>
            <div className="pointer-events-none absolute -right-3 -bottom-3 w-32 sm:w-40">
              <BloomingFloralCluster variant="ivory" />
            </div>
          </div>
        </motion.div>

        {/* Closing Blessings Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p
            className="font-arabic text-2xl text-[#F5DA82] sm:text-3xl"
            dir="rtl"
            lang="ar"
          >
            جَزَاكُمُ اللَّهُ خَيْرًا
          </p>

          <h2 className="font-cinzel gold-shimmer-text mt-4 text-2xl font-semibold tracking-[0.07em] uppercase text-balance sm:text-4xl">
            Your Presence Is Our Greatest Gift
          </h2>

          <p className="font-cormorant mt-3 text-xl italic text-[#FBF6EE]/90 sm:text-2xl">
            Please keep the couple in your prayers.
          </p>

          <p className="font-bengali mt-2 text-sm text-[#F5D5D8]/85 sm:text-base">
            আপনাদের দোয়া ও ভালোবাসা আমাদের চিরন্তন পাথেয়
          </p>

          <BengaliAlponaDivider light className="my-6" />

          <p className="font-cormorant text-lg italic text-[#F5D5D8]/90 sm:text-xl">
            With Love,
          </p>
          <p className="font-cinzel gold-shimmer-text mt-1 text-2xl font-semibold tracking-[0.12em] uppercase sm:text-3xl">
            {brideFirst} &amp; {groomShort}
          </p>
        </motion.div>

        {/* Quiet Controls */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 border-t border-[#D4AF37]/20 pt-8">
          <button
            type="button"
            onClick={onReplayEnvelope}
            className="font-cinzel inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#4A0815]/70 px-5 py-2 text-[11px] tracking-[0.14em] text-[#F5DA82] uppercase transition-colors hover:border-[#F2D27A] hover:bg-[#5C0A1B] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D27A]"
          >
            <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Replay Royal Envelope</span>
          </button>
        </div>

        <p
          onClick={(e) => {
            if (e.detail >= 3 && onSecretHostOpen) {
              onSecretHostOpen();
            }
          }}
          className="font-cormorant mt-5 text-sm italic text-[#FBF6EE]/60 select-none"
        >
          {brideFirst} &amp; {groomShort} · Royal Bengali Muslim Wedding · {data.venueCity}
        </p>
      </div>
    </footer>
  );
}
