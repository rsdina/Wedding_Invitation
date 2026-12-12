import { motion } from 'motion/react';

export function IslamicGeometricPattern({
  className = '',
  opacity = 0.08,
  color = '#D4AF37',
}: {
  className?: string;
  opacity?: number;
  color?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg className="h-full w-full animate-pattern-drift" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="mughal-star-lattice"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <g fill="none" stroke={color} strokeWidth="0.9" strokeOpacity={opacity * 10}>
              <polygon points="48,6 59,37 90,48 59,59 48,90 37,59 6,48 37,37" />
              <polygon points="48,18 69,27 78,48 69,69 48,78 27,69 18,48 27,27" />
              <circle cx="48" cy="48" r="9" />
              <circle cx="0" cy="0" r="14" />
              <circle cx="96" cy="0" r="14" />
              <circle cx="0" cy="96" r="14" />
              <circle cx="96" cy="96" r="14" />
              <path d="M0 48 L18 48 M78 48 L96 48 M48 0 L48 18 M48 78 L48 96" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mughal-star-lattice)" opacity={opacity * 1.4} />
      </svg>
    </div>
  );
}

export function HangingLantern({
  className = '',
  size = 'md',
  delay = 0,
  slow = false,
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  delay?: number;
  slow?: boolean;
}) {
  const dimensions =
    size === 'lg'
      ? 'w-14 h-44 sm:w-16 sm:h-52'
      : size === 'sm'
        ? 'w-9 h-28 sm:w-11 sm:h-32'
        : 'w-12 h-36 sm:w-14 sm:h-40';

  return (
    <div
      className={`pointer-events-none select-none ${dimensions} ${
        slow ? 'animate-lantern-slow' : 'animate-lantern'
      } ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 220" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id={`lantern-halo-${delay}`} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FFEFA8" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#E6B64B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="brass-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5DA82" />
            <stop offset="50%" stopColor="#C99A2E" />
            <stop offset="100%" stopColor="#855E12" />
          </linearGradient>
        </defs>

        {/* Hanging Chain */}
        <line x1="40" y1="0" x2="40" y2="74" stroke="url(#brass-gold)" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="40" cy="76" r="4" fill="url(#brass-gold)" />

        {/* Ambient Candlelight Halo */}
        <circle
          cx="40"
          cy="142"
          r="52"
          fill={`url(#lantern-halo-${delay})`}
          className="animate-lantern-glow"
        />

        {/* Lantern Dome */}
        <path
          d="M40 80 C28 84 22 96 18 106 L62 106 C58 96 52 84 40 80 Z"
          fill="url(#brass-gold)"
        />
        <rect x="15" y="106" width="50" height="5" rx="2.5" fill="#F2D27A" />

        {/* Lantern Glass Body */}
        <path
          d="M20 111 L60 111 L54 166 L26 166 Z"
          fill="#FFF3C4"
          fillOpacity="0.88"
          stroke="url(#brass-gold)"
          strokeWidth="2.5"
        />
        {/* Filigree Lattice Inside Glass */}
        <path
          d="M40 111 L40 166 M24 128 Q40 116 56 128 M25 148 Q40 136 55 148"
          stroke="#A87A19"
          strokeWidth="1.2"
          fill="none"
        />
        {/* Inner Flame */}
        <path
          d="M40 128 C44 135 45 143 40 148 C35 143 36 135 40 128 Z"
          fill="#FFFBDF"
        />

        {/* Lantern Base & Tassel */}
        <rect x="22" y="166" width="36" height="5" rx="2" fill="url(#brass-gold)" />
        <path d="M26 171 L54 171 L40 186 Z" fill="url(#brass-gold)" />
        <line x1="40" y1="186" x2="40" y2="206" stroke="#D4AF37" strokeWidth="1.8" />
        <circle cx="40" cy="208" r="3" fill="#F2D27A" />
      </svg>
    </div>
  );
}

export function BengaliAlponaDivider({
  className = '',
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const strokeColor = light ? '#F2D27A' : '#9C731D';
  const fillColor = light ? '#F5D5D8' : '#7A162B';

  return (
    <div className={`flex items-center justify-center gap-3 py-2 ${className}`} aria-hidden="true">
      <div
        className={`h-px w-14 sm:w-28 bg-gradient-to-r from-transparent ${
          light ? 'to-[#F2D27A]/70' : 'to-[#B88B2B]/60'
        }`}
      />
      <svg viewBox="0 0 120 36" className="h-7 w-24 shrink-0">
        <g fill="none" stroke={strokeColor} strokeWidth="1.3">
          {/* Center Lotus Motif */}
          <path d="M60 5 C65 13 65 21 60 29 C55 21 55 13 60 5 Z" fill={fillColor} fillOpacity="0.22" />
          <path d="M60 28 C48 24 44 14 48 9 C53 13 57 20 60 28 Z" />
          <path d="M60 28 C72 24 76 14 72 9 C67 13 63 20 60 28 Z" />
          {/* Bengali Alpona Paisley Scrolls */}
          <path d="M44 18 C34 18 28 11 22 14 C18 16 20 22 26 21 C31 20 34 18 39 18" />
          <path d="M76 18 C86 18 92 11 98 14 C102 16 100 22 94 21 C89 20 86 18 81 18" />
          <circle cx="12" cy="18" r="2" fill={strokeColor} />
          <circle cx="108" cy="18" r="2" fill={strokeColor} />
        </g>
      </svg>
      <div
        className={`h-px w-14 sm:w-28 bg-gradient-to-l from-transparent ${
          light ? 'to-[#F2D27A]/70' : 'to-[#B88B2B]/60'
        }`}
      />
    </div>
  );
}

export function BloomingFloralCluster({
  className = '',
  variant = 'maroon',
}: {
  className?: string;
  variant?: 'maroon' | 'ivory' | 'garden';
}) {
  const rosePrimary = variant === 'ivory' ? '#FAF1E4' : '#8A152C';
  const roseSecondary = variant === 'ivory' ? '#F3D2D6' : '#C85266';
  const marigold = '#EFA01E';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.72, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 220 110" className="h-full w-full overflow-visible">
        {/* Emerald Foliage Leaves */}
        <g fill="#0E4A39" stroke="#D4AF37" strokeWidth="0.6">
          <path d="M110 84 C75 68 55 82 32 95 C62 96 86 95 110 84 Z" />
          <path d="M110 84 C145 68 165 82 188 95 C158 96 134 95 110 84 Z" />
          <path d="M110 78 C95 45 72 42 52 54 C74 66 92 75 110 78 Z" fill="#145D48" />
          <path d="M110 78 C125 45 148 42 168 54 C146 66 128 75 110 78 Z" fill="#145D48" />
        </g>

        {/* Left Marigold */}
        <motion.g
          initial={{ scale: 0.4, rotate: -18 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.15 }}
          style={{ transformOrigin: '60px 72px' }}
        >
          <circle cx="60" cy="72" r="15" fill={marigold} />
          <circle cx="60" cy="72" r="10" fill="#F8BE46" />
          <circle cx="60" cy="72" r="4" fill="#9E520A" />
        </motion.g>

        {/* Right Jasmine / Beli Cluster */}
        <motion.g
          initial={{ scale: 0.4, rotate: 18 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.2 }}
          style={{ transformOrigin: '162px 72px' }}
        >
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="162"
              cy="61"
              rx="5"
              ry="10"
              fill="#FFFDF8"
              stroke="#E6D5B8"
              strokeWidth="0.6"
              transform={`rotate(${deg} 162 72)`}
            />
          ))}
          <circle cx="162" cy="72" r="4.5" fill="#F4C44E" />
        </motion.g>

        {/* Center Royal Rose */}
        <motion.g
          initial={{ scale: 0.35 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.25, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '110px 64px' }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="110"
              cy="47"
              rx="11"
              ry="16"
              fill={rosePrimary}
              stroke="#D4AF37"
              strokeWidth="0.6"
              transform={`rotate(${deg} 110 64)`}
            />
          ))}
          {[22, 82, 142, 202, 262, 322].map((deg) => (
            <ellipse
              key={deg}
              cx="110"
              cy="53"
              rx="8"
              ry="11"
              fill={roseSecondary}
              transform={`rotate(${deg} 110 64)`}
            />
          ))}
          <circle cx="110" cy="64" r="6" fill="#F2D27A" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

export function WaxSealEmblem({ className = '' }: { className?: string }) {
  return (
    <div className={`relative select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-xl">
        <defs>
          <radialGradient id="gold-wax-grad" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FFF0B3" />
            <stop offset="35%" stopColor="#E4BE55" />
            <stop offset="75%" stopColor="#B8861B" />
            <stop offset="100%" stopColor="#7C5409" />
          </radialGradient>
        </defs>
        {/* Irregular Wax Edge */}
        <path
          d="M60 6 C72 5 80 12 90 16 C100 20 107 29 111 40 C115 51 116 64 111 76 C106 88 99 98 88 105 C77 112 65 116 52 114 C39 112 27 107 18 97 C9 87 5 73 6 59 C7 45 12 31 21 21 C30 11 45 7 60 6 Z"
          fill="url(#gold-wax-grad)"
          stroke="#75500A"
          strokeWidth="1.5"
        />
        {/* Inner Embossed Ring */}
        <circle cx="60" cy="60" r="41" fill="none" stroke="#6E4907" strokeWidth="1.5" strokeOpacity="0.65" />
        <circle cx="60" cy="60" r="36" fill="none" stroke="#FFF2C2" strokeWidth="1" strokeOpacity="0.65" />
        {/* Floral Embossed Petals */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse
            key={deg}
            cx="60"
            cy="31"
            rx="4.2"
            ry="8.5"
            fill="#85590B"
            fillOpacity="0.32"
            transform={`rotate(${deg} 60 60)`}
          />
        ))}
        {/* Monogram A & N */}
        <text
          x="60"
          y="66"
          textAnchor="middle"
          className="font-cinzel"
          fontSize="21"
          fontWeight="700"
          fill="#4A2D03"
          letterSpacing="1"
        >
          A &amp; N
        </text>
      </svg>
    </div>
  );
}
