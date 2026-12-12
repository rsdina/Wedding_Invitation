import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, MapPin } from 'lucide-react';
import { GENERATED_IMAGES, WeddingData } from '../types/wedding';
import { BengaliAlponaDivider, IslamicGeometricPattern } from './RoyalOrnaments';

interface VenueSectionProps {
  data: WeddingData;
}

export function VenueSection({ data }: VenueSectionProps) {
  const [mapImgError, setMapImgError] = useState(false);

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-[#FBF6EE] py-20 text-[#2B0910] sm:py-28"
    >
      <IslamicGeometricPattern opacity={0.05} color="#7A162B" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-center"
        >
          <p className="font-cinzel text-xs tracking-[0.26em] text-[#0B3B2E] uppercase">
            Royal Destination
          </p>
          <h2 className="font-cinzel gold-shimmer-dark mt-2 text-3xl font-semibold tracking-[0.06em] uppercase text-balance sm:text-4xl">
            Venue &amp; Location
          </h2>
          <p className="font-bengali mt-1.5 text-base text-[#6E1226]">
            অনুষ্ঠানস্থল · ঢাকা, বাংলাদেশ
          </p>
          <BengaliAlponaDivider className="mt-3" />
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Illustrated Palace Map Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl border-2 border-[#C99B35] bg-[#EFE4CE] p-2.5 shadow-[0_20px_50px_rgba(74,8,21,0.12)] lg:col-span-7"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#8E6516]/40">
              {!mapImgError ? (
                <img
                  src={GENERATED_IMAGES.venueMapArt}
                  alt="Luxury illustrated architectural map of Radisson Blu Dhaka Water Garden palace surrounded by emerald water gardens in Dhaka"
                  referrerPolicy="no-referrer"
                  onError={() => setMapImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center bg-[#0B3B2E] p-8 text-[#F5DA82]">
                  <MapPin className="mb-2 h-8 w-8" />
                  <p className="font-cinzel text-lg">{data.venueLine2}</p>
                </div>
              )}

              {/* Animated Gold Location Beacon Over Palace Entrance */}
              <div
                className="pointer-events-none absolute top-[46%] left-[52%] -translate-x-1/2 -translate-y-1/2"
                aria-hidden="true"
              >
                <span className="absolute -inset-3 rounded-full bg-[#D4AF37]/45 animate-ping" />
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFF4CE] bg-[#6E1226] text-[#F5DA82] shadow-lg">
                  <MapPin className="h-4 w-4" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Address & Google Maps CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center rounded-3xl border border-[#C99B35]/60 bg-gradient-to-b from-[#FFFDF9] to-[#F3E9D8] p-8 text-center shadow-[0_18px_45px_rgba(74,8,21,0.08)] lg:col-span-5 lg:p-10"
          >
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#5C0A1B] text-[#F5DA82]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>

            <h3 className="font-cinzel text-xl font-semibold tracking-wide text-[#4A0815] uppercase sm:text-2xl">
              {data.venueLine1}
            </h3>
            <p className="font-cormorant mt-2 text-2xl font-semibold text-[#0B3B2E]">
              {data.venueLine2}
            </p>
            <p className="font-cormorant mt-1 text-xl italic text-[#6E1226]">
              {data.venueCity}
            </p>

            <BengaliAlponaDivider className="my-5" />

            <p className="font-cormorant text-base leading-relaxed text-[#4E1C26]">
              Airport Road, Dhaka Cantonment · Surrounded by serene water gardens and royal hospitality for both the Nikah and Reception evenings.
            </p>

            <div className="mt-8">
              <a
                href={data.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-cinzel inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#5C0A1B] via-[#7A162B] to-[#5C0A1B] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFF3CA] uppercase shadow-[0_12px_28px_rgba(92,10,27,0.28)] transition-all hover:shadow-[0_14px_34px_rgba(212,175,55,0.38)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <span>VIEW VENUE ON GOOGLE MAPS</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
