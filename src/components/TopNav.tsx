import { MapPin } from 'lucide-react';
import { WeddingData } from '../types/wedding';

interface TopNavProps {
  data: WeddingData;
}

export function TopNav({ data }: TopNavProps) {
  const brideFirst = data.brideName.trim().split(' ')[0] || 'Atika';
  const groomParts = data.groomName.trim().split(' ');
  const groomShort = groomParts.length > 1 && groomParts[0].toLowerCase() === 'md'
    ? groomParts[1]
    : groomParts[0] || 'Nadim';

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/30 bg-[#430713]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        <a
          href="#couple"
          className="font-cinzel text-base font-semibold tracking-wider text-[#F5DA82] whitespace-nowrap shrink-0 sm:text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D27A] rounded"
        >
          {brideFirst} &amp; {groomShort}
        </a>

        <nav
          aria-label="Wedding Sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#FBF6EE]/85"
        >
          <a
            href="#couple"
            className="font-cinzel text-xs tracking-[0.14em] uppercase transition-colors hover:text-[#F5DA82] whitespace-nowrap shrink-0"
          >
            Couple
          </a>
          <a
            href="#invitation"
            className="font-cinzel text-xs tracking-[0.14em] uppercase transition-colors hover:text-[#F5DA82] whitespace-nowrap shrink-0"
          >
            Invitation
          </a>
          <a
            href="#events"
            className="font-cinzel text-xs tracking-[0.14em] uppercase transition-colors hover:text-[#F5DA82] whitespace-nowrap shrink-0"
          >
            Events
          </a>
          <a
            href="#venue"
            className="font-cinzel text-xs tracking-[0.14em] uppercase transition-colors hover:text-[#F5DA82] whitespace-nowrap shrink-0"
          >
            Venue
          </a>
          <a
            href="#blessings"
            className="font-cinzel text-xs tracking-[0.14em] uppercase transition-colors hover:text-[#F5DA82] whitespace-nowrap shrink-0"
          >
            Blessings
          </a>
        </nav>

        <a
          href="#venue"
          className="font-cinzel inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#D4AF37]/65 bg-[#5C0A1B] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] text-[#F5DA82] uppercase transition-colors hover:bg-[#7A162B] hover:border-[#F2D27A] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D27A]"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View Venue</span>
        </a>
      </div>
    </header>
  );
}
