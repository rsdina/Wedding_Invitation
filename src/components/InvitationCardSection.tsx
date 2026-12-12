import { motion } from 'motion/react';
import { WeddingData } from '../types/wedding';
import {
  BengaliAlponaDivider,
  BloomingFloralCluster,
  IslamicGeometricPattern,
} from './RoyalOrnaments';

interface InvitationCardSectionProps {
  data: WeddingData;
  guestName?: string;
}

export function InvitationCardSection({ data, guestName }: InvitationCardSectionProps) {
  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-[#F6EFE2] py-20 text-[#2B0910] sm:py-28"
    >
      <IslamicGeometricPattern opacity={0.055} color="#9C731D" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
        {/* Royal Mughal Arch Ivory Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto rounded-t-[13rem] rounded-b-3xl border-2 border-[#C99B35] bg-gradient-to-b from-[#FFFDF9] via-[#FBF6EE] to-[#F5EBD8] p-3 shadow-[0_24px_60px_rgba(74,8,21,0.12)] sm:p-5"
        >
          {/* Inner Filigree Arch Border */}
          <div className="relative rounded-t-[12.2rem] rounded-b-2xl border border-[#7A162B]/30 px-6 pt-16 pb-14 text-center sm:px-14 sm:pt-20 sm:pb-16">
            {/* Top Floral Arch Crown */}
            <div className="pointer-events-none mx-auto -mt-10 mb-4 w-44 sm:-mt-12 sm:w-52">
              <BloomingFloralCluster variant="maroon" />
            </div>

            {/* Arabic Marriage Dua */}
            <p
              className="font-arabic text-2xl leading-relaxed text-[#0B3B2E] sm:text-3xl"
              dir="rtl"
              lang="ar"
            >
              بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
            </p>
            <p className="font-cormorant mt-1 text-sm italic text-[#6E1226]/80 sm:text-base">
              May Allah bless you both and unite you together in goodness
            </p>

            <BengaliAlponaDivider className="my-5" />

            <h2 className="font-cinzel gold-shimmer-dark text-2xl font-semibold tracking-[0.08em] uppercase text-balance sm:text-3xl">
              Royal Wedding Invitation
            </h2>
            <p className="font-bengali mt-1.5 text-base font-medium text-[#0B3B2E]">
              শুভ পরিণয় · আন্তরিক আমন্ত্রণ
            </p>

            {guestName && (
              <p className="font-cormorant mt-6 text-2xl font-semibold italic text-[#5C0A1B] sm:text-3xl">
                Dear {guestName},
              </p>
            )}

            <blockquote className="font-cormorant mx-auto mt-5 max-w-2xl text-xl leading-relaxed font-medium text-[#3A0C16] sm:text-2xl sm:leading-relaxed">
              {data.invitationMessage}
            </blockquote>

            <div className="mt-8 flex flex-col items-center gap-2 text-sm text-[#6E1226]">
              <p className="font-cinzel text-xs tracking-[0.2em] uppercase">
                {data.nikah.date} &amp; {data.reception.date} · {data.venueCity}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
