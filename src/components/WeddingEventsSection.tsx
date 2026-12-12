import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Download, MapPin } from 'lucide-react';
import { GENERATED_IMAGES, WeddingData, WeddingEventDetails } from '../types/wedding';
import {
  BengaliAlponaDivider,
  BloomingFloralCluster,
  HangingLantern,
  IslamicGeometricPattern,
} from './RoyalOrnaments';

interface WeddingEventsSectionProps {
  data: WeddingData;
}

function downloadIcsEvent(event: WeddingEventDetails, coupleLabel: string) {
  const parsed = new Date(`${event.date} ${event.time}`);
  const start = Number.isNaN(parsed.getTime())
    ? new Date('2027-02-18T18:00:00+06:00')
    : parsed;
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);

  const fmt = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Bengali Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${event.title.toLowerCase().replace(/\s+/g, '-')}-${start.getTime()}@wedding`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${coupleLabel} — ${event.title}`,
    `LOCATION:${event.venue}`,
    `DESCRIPTION:${event.description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.title.toLowerCase().replace(/\s+/g, '-')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function CountdownRibbon({ targetDate, targetTime }: { targetDate: string; targetTime: string }) {
  const [remaining, setRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const compute = () => {
      const target = new Date(`${targetDate} ${targetTime}`);
      const fallback = new Date('2027-02-18T18:00:00+06:00');
      const targetMs = Number.isNaN(target.getTime()) ? fallback.getTime() : target.getTime();
      const diff = Math.max(0, targetMs - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setRemaining({ days, hours, minutes, seconds });
    };

    compute();
    const timer = window.setInterval(compute, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate, targetTime]);

  const items = [
    { label: 'Days', value: remaining.days },
    { label: 'Hours', value: remaining.hours },
    { label: 'Minutes', value: remaining.minutes },
    { label: 'Seconds', value: remaining.seconds },
  ];

  return (
    <div className="mx-auto mb-14 max-w-2xl rounded-2xl border border-[#D4AF37]/45 bg-[#3B0611]/75 px-4 py-5 backdrop-blur-sm sm:px-8">
      <p className="font-cinzel mb-3 text-center text-[11px] tracking-[0.24em] text-[#F2D27A] uppercase">
        Counting Down to the Royal Nikah
      </p>
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {items.map((item) => (
          <div key={item.label} className="text-center">
            <div className="font-cinzel tabular-nums text-2xl font-semibold text-[#FFF4CE] sm:text-4xl">
              {String(item.value).padStart(2, '0')}
            </div>
            <div className="font-cormorant mt-0.5 text-xs tracking-wider text-[#F5D5D8]/80 uppercase sm:text-sm">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WeddingEventsSection({ data }: WeddingEventsSectionProps) {
  const [nikahImgErr, setNikahImgErr] = useState(false);
  const [receptionImgErr, setReceptionImgErr] = useState(false);
  const coupleShort = `${data.brideName.split(' ')[0]} & ${
    data.groomName.split(' ')[1] || data.groomName.split(' ')[0]
  }`;

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-gradient-to-b from-[#082B21] via-[#0B3B2E] to-[#07241C] py-20 text-[#FBF6EE] sm:py-28"
    >
      <IslamicGeometricPattern opacity={0.1} color="#F2D27A" />

      {/* Hanging Brass Lanterns */}
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex max-w-6xl justify-between px-6 sm:px-14">
        <HangingLantern size="md" delay={0.3} />
        <HangingLantern size="md" delay={1.0} slow />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 text-center"
        >
          <p className="font-cinzel text-xs tracking-[0.26em] text-[#F2D27A] uppercase">
            Royal Celebrations
          </p>
          <h2 className="font-cinzel gold-shimmer-text mt-2 text-3xl font-semibold tracking-[0.06em] uppercase text-balance sm:text-4xl">
            Wedding Ceremonies
          </h2>
          <p className="font-bengali mt-1.5 text-base text-[#F5D5D8]/90">
            শুভ বিবাহের রাজকীয় অনুষ্ঠানসূচি
          </p>
          <BengaliAlponaDivider light className="mt-3" />
        </motion.div>

        <CountdownRibbon targetDate={data.nikah.date} targetTime={data.nikah.time} />

        {/* Two Visually Distinct Royal Event Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* EVENT 01 — NIKAH CEREMONY (Ivory, Emerald & White Jasmine Motif) */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col overflow-hidden rounded-t-[3rem] rounded-b-3xl border-2 border-[#D4AF37]/75 bg-gradient-to-b from-[#FFFDF8] to-[#F3E9D8] p-3 text-[#2B0910] shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-4"
          >
            <div className="relative flex flex-1 flex-col overflow-hidden rounded-t-[2.4rem] rounded-b-2xl border border-[#0B3B2E]/25">
              {/* Illustrated Nikah Pavilion Scene */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D352B]">
                {!nikahImgErr ? (
                  <img
                    src={GENERATED_IMAGES.nikahScene}
                    alt="Royal Bengali Muslim Nikah pavilion decorated with white jasmine, ivory roses, Islamic geometric screens, and golden lanterns"
                    referrerPolicy="no-referrer"
                    onError={() => setNikahImgErr(true)}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0B3B2E] text-[#F5DA82]">
                    <span className="font-cinzel text-lg">Nikah Ceremony</span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07241C]/80 to-transparent"
                />
                <div className="pointer-events-none absolute -bottom-3 right-2 w-28 sm:w-32">
                  <BloomingFloralCluster variant="ivory" />
                </div>
              </div>

              {/* Event 01 Typography & Details */}
              <div className="flex flex-1 flex-col justify-between p-6 text-center sm:p-8">
                <div>
                  <p className="font-cinzel text-xs font-semibold tracking-[0.22em] text-[#0B3B2E] uppercase">
                    Event 01 · Sacred Union
                  </p>
                  <h3 className="font-cinzel mt-2 text-2xl font-semibold tracking-wide text-[#4A0815] uppercase sm:text-3xl">
                    {data.nikah.title}
                  </h3>
                  <p className="font-bengali mt-1 text-base font-medium text-[#0B3B2E]">
                    {data.nikah.bengaliTitle}
                  </p>

                  <BengaliAlponaDivider className="my-4" />

                  <p className="font-cormorant mx-auto max-w-md text-lg leading-relaxed text-[#3F121C]">
                    {data.nikah.description}
                  </p>

                  <div className="mt-6 space-y-2.5 border-t border-[#D4AF37]/35 pt-5 text-base text-[#2B0910]">
                    <div className="flex items-center justify-center gap-2.5">
                      <Calendar className="h-4 w-4 shrink-0 text-[#8F6512]" aria-hidden="true" />
                      <span className="font-cinzel text-sm font-semibold tracking-wider">
                        {data.nikah.date}
                      </span>
                    </div>
                    <div className="flex items-center justify-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-[#8F6512]" aria-hidden="true" />
                      <span className="font-cormorant text-lg font-semibold">
                        {data.nikah.time}
                      </span>
                    </div>
                    <div className="flex items-start justify-center gap-2">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#0B3B2E]" aria-hidden="true" />
                      <span className="font-cormorant max-w-xs text-base leading-snug text-[#4A0815]">
                        {data.nikah.venue}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex justify-center">
                  <button
                    type="button"
                    onClick={() => downloadIcsEvent(data.nikah, coupleShort)}
                    className="font-cinzel inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#0B3B2E] bg-[#0B3B2E] px-5 py-2 text-xs font-medium tracking-[0.14em] text-[#FFF8E6] uppercase transition-colors hover:bg-[#135442] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Save Nikah Date</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.article>

          {/* EVENT 02 — WEDDING RECEPTION (Royal Maroon, Burgundy Roses & Gold Chandelier Motif) */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col overflow-hidden rounded-t-[3rem] rounded-b-3xl border-2 border-[#D4AF37]/80 bg-gradient-to-b from-[#5C0A1B] via-[#4A0815] to-[#36050F] p-3 text-[#FBF6EE] shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-4"
          >
            <div className="relative flex flex-1 flex-col overflow-hidden rounded-t-[2.4rem] rounded-b-2xl border border-[#F2D27A]/35">
              {/* Illustrated Reception Ballroom Scene */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2A050D]">
                {!receptionImgErr ? (
                  <img
                    src={GENERATED_IMAGES.receptionScene}
                    alt="Grand Royal Bengali Wedding Reception ballroom with golden chandeliers, maroon velvet stage drapery, and deep maroon roses"
                    referrerPolicy="no-referrer"
                    onError={() => setReceptionImgErr(true)}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#5C0A1B] text-[#F5DA82]">
                    <span className="font-cinzel text-lg">Wedding Reception</span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#36050F]/85 to-transparent"
                />
                <div className="pointer-events-none absolute -bottom-3 right-2 w-28 sm:w-32">
                  <BloomingFloralCluster variant="maroon" />
                </div>
              </div>

              {/* Event 02 Typography & Details */}
              <div className="flex flex-1 flex-col justify-between p-6 text-center sm:p-8">
                <div>
                  <p className="font-cinzel text-xs font-semibold tracking-[0.22em] text-[#F2D27A] uppercase">
                    Event 02 · Grand Walima
                  </p>
                  <h3 className="font-cinzel gold-shimmer-text mt-2 text-2xl font-semibold tracking-wide uppercase sm:text-3xl">
                    {data.reception.title}
                  </h3>
                  <p className="font-bengali mt-1 text-base font-medium text-[#F5D5D8]">
                    {data.reception.bengaliTitle}
                  </p>

                  <BengaliAlponaDivider light className="my-4" />

                  <p className="font-cormorant mx-auto max-w-md text-lg leading-relaxed text-[#FBF6EE]/90">
                    {data.reception.description}
                  </p>

                  <div className="mt-6 space-y-2.5 border-t border-[#D4AF37]/30 pt-5 text-base text-[#FBF6EE]">
                    <div className="flex items-center justify-center gap-2.5">
                      <Calendar className="h-4 w-4 shrink-0 text-[#F2D27A]" aria-hidden="true" />
                      <span className="font-cinzel text-sm font-semibold tracking-wider">
                        {data.reception.date}
                      </span>
                    </div>
                    <div className="flex items-center justify-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-[#F2D27A]" aria-hidden="true" />
                      <span className="font-cormorant text-lg font-semibold">
                        {data.reception.time}
                      </span>
                    </div>
                    <div className="flex items-start justify-center gap-2">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#F2D27A]" aria-hidden="true" />
                      <span className="font-cormorant max-w-xs text-base leading-snug text-[#F5D5D8]">
                        {data.reception.venue}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex justify-center">
                  <button
                    type="button"
                    onClick={() => downloadIcsEvent(data.reception, coupleShort)}
                    className="font-cinzel inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F2D27A] bg-gradient-to-r from-[#B88926] to-[#D4AF37] px-5 py-2 text-xs font-semibold tracking-[0.14em] text-[#2B0910] uppercase transition-all hover:from-[#D4AF37] hover:to-[#F2D27A] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF1B8]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Save Reception Date</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
