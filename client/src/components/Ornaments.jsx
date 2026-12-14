import { motion } from 'framer-motion';

export const Heart = ({ className = '', size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.3 2.7 4.5 6.4 4.5c2 0 3.7 1.1 5.6 3.2 1.9-2.1 3.6-3.2 5.6-3.2 3.7 0 5.6 3.8 4 7.3C19.500 16.400 12 21 12 21z" />
  </svg>
);

/** line — heart — line */
export const Divider = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 text-gold ${className}`} aria-hidden="true">
    <span className="h-px w-20 bg-gradient-to-r from-transparent to-gold/60" />
    <Heart size={11} />
    <span className="h-px w-20 bg-gradient-to-l from-transparent to-gold/60" />
  </div>
);

/** Delicate wavy vine used between sections */
export const Vine = () => (
  <svg viewBox="0 0 400 24" className="mx-auto my-6 w-[88%] max-w-md text-gold/60" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M0 12 C 25 0, 50 24, 75 12 S 125 0, 150 12 S 200 24, 225 12 S 275 0, 300 12 S 350 24, 400 12" strokeWidth="1.2" />
    {[40, 120, 190, 270, 345].map((x, i) => <circle key={x} cx={x} cy={i % 2 ? 7 : 17} r="1.8" fill="currentColor" stroke="none" />)}
  </svg>
);

export const SectionTitle = ({ icon, children }) => (
  <div className="mb-8 text-center">
    {icon && <div className="mb-3 flex justify-center text-gold">{icon}</div>}
    <h2 className="font-script text-[2.4rem] leading-tight text-gold sm:text-5xl">{children}</h2>
    <Divider className="mt-3" />
  </div>
);

export const Section = ({ id, tone = 'light', children, className = '' }) => (
  <section id={id} className={`paper relative px-6 py-14 sm:py-20 ${tone === 'deep' ? 'bg-cream-deep' : 'bg-cream'} ${className}`}>
    <div className="mx-auto w-full max-w-xl">{children}</div>
  </section>
);

/** Subtle entrance used only on section headings/cards that carry content. */
export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div
    className={`print-show ${className}`}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.7, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

export const Chandelier = ({ className = '', style }) => (
  <svg viewBox="0 0 220 210" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
    <defs>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffe7a3" stopOpacity=".85" />
        <stop offset="100%" stopColor="#ffe7a3" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* beaded fairy-light strands across the top */}
    {[14, 30, 48, 68, 152, 172, 190, 206].map((x, i) => (
      <g key={x} opacity=".5">
        <line x1={x} y1="0" x2={x} y2={48 + (i % 3) * 22} strokeDasharray="1 5" strokeLinecap="round" />
        <circle cx={x} cy={50 + (i % 3) * 22} r="1.5" fill="#ffe49e" stroke="none" />
      </g>
    ))}
    {/* central chain & crown */}
    <line x1="110" y1="0" x2="110" y2="38" strokeWidth="1.6" />
    <circle cx="110" cy="42" r="5" fill="currentColor" fillOpacity=".45" />
    {/* upper & lower tiers */}
    <path d="M110 46 C82 46 62 66 56 92 M110 46 C138 46 158 66 164 92" />
    <path d="M110 46 C64 52 34 80 28 118 M110 46 C156 52 186 80 192 118" />
    <path d="M110 46 L110 126" />
    <path d="M56 92 Q110 124 164 92" />
    <path d="M28 118 Q110 162 192 118" />
    {[28, 56, 82, 110, 138, 164, 192].map((x, i) => {
      const y = i === 3 ? 126 : i === 1 || i === 5 ? 92 : i === 2 || i === 4 ? 132 : 118;
      return (
        <g key={x}>
          <circle cx={x} cy={y - 24} r="10" fill="url(#glow)" stroke="none" />
          <rect x={x - 2.5} y={y - 18} width="5" height="18" fill="currentColor" fillOpacity=".28" />
          <ellipse cx={x} cy={y - 24} rx="2.3" ry="4.5" fill="#ffe194" stroke="none" style={{ animation: `flicker ${2 + i * 0.25}s ease-in-out infinite` }} />
        </g>
      );
    })}
    {[42, 68, 92, 110, 128, 152, 178].map((x, i) => (
      <path key={x} d={`M${x} ${140 + (i % 2) * 8} l-2.5 11 l2.5 9 l2.5 -9 z`} fill="currentColor" fillOpacity=".4" />
    ))}
  </svg>
);

export const Lantern = ({ className = '', style }) => (
  <svg viewBox="0 0 64 140" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
    <defs>
      <radialGradient id="lglow" cx="50%" cy="58%" r="50%">
        <stop offset="0%" stopColor="#ffdfa0" stopOpacity=".8" />
        <stop offset="100%" stopColor="#ffdfa0" stopOpacity="0" />
      </radialGradient>
    </defs>
    <line x1="32" y1="0" x2="32" y2="38" />
    <path d="M22 48 L32 38 L42 48 Z" fill="currentColor" fillOpacity=".35" />
    <rect x="20" y="48" width="24" height="38" rx="4" fill="#ffb84d" fillOpacity=".22" />
    <circle cx="32" cy="67" r="24" fill="url(#lglow)" stroke="none" />
    <ellipse cx="32" cy="67" rx="4" ry="8" fill="#ffe6a8" stroke="none" style={{ animation: 'flicker 2.6s ease-in-out infinite' }} />
    <path d="M22 86 L32 95 L42 86" />
  </svg>
);

/** Botanical corner: deep-green leaves with cream blossoms & warm lantern glow */
export const Florals = ({ flip = false, className = '' }) => {
  const leaves = [[20, 170, 38, 12, -50], [50, 150, 40, 12, -25], [80, 170, 36, 11, -70], [34, 120, 34, 10, -80], [100, 140, 32, 10, -35], [14, 90, 30, 9, -95], [62, 185, 34, 10, -5]];
  const blooms = [[30, 150, 13], [58, 168, 11], [78, 140, 10], [20, 118, 9], [95, 172, 9], [48, 128, 8]];
  return (
    <svg viewBox="0 0 135 200" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden="true">
      {leaves.map(([cx, cy, rx, ry, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${r} ${cx} ${cy})`} fill={i % 2 ? '#2c4734' : '#3a5a42'} opacity=".95" />)}
      {blooms.map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill="#f6f1e4" />
          <circle cx={cx} cy={cy} r={r * 0.4} fill="#e3c370" opacity=".85" />
        </g>
      ))}
      {/* small warm lantern nestled in the flowers */}
      <g transform="translate(86, 148)">
        <circle cx="14" cy="18" r="18" fill="#ffd98a" opacity=".24" />
        <rect x="6" y="6" width="16" height="24" rx="3" stroke="#e3c370" strokeWidth="1.2" fill="#ffb84d" fillOpacity=".35" />
        <ellipse cx="14" cy="18" rx="2.5" ry="5" fill="#fff0b8" />
      </g>
    </svg>
  );
};

/* ---- small icons (stroke = currentColor) ---- */
const Icon = ({ children, size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
export const IconClock = () => <Icon><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>;
export const IconPin = ({ size = 30 }) => <Icon size={size}><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></Icon>;
export const IconShirt = () => <Icon><path d="M8 3 3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 0 1-8 0z" /></Icon>;
export const IconSparkle = () => <Icon><path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z" /></Icon>;
export const IconBus = () => <Icon><rect x="4" y="4" width="16" height="13" rx="2" /><path d="M4 11h16M7 21v-4M17 21v-4" /><circle cx="8" cy="14" r=".8" /><circle cx="16" cy="14" r=".8" /></Icon>;
export const IconBed = () => <Icon><path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" /><circle cx="7" cy="11" r="1.500" /></Icon>;
export const IconGift = () => <Icon><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13M5 12v9h14v-9M12 8c-2.500 0-4.500-1-4.500-3S10 3 12 8c2-5 4.500-4 4.500-3s-2 3-4.500 3z" /></Icon>;
export const IconMail = () => <Icon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icon>;
export const IconGlobe = ({ size = 16 }) => <Icon size={size}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></Icon>;
export const IconWhatsApp = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm5.300 14.200c-.2.600-1.300 1.200-1.800 1.200-.5.100-1 .2-3.300-.7-2.800-1.200-4.600-4.100-4.700-4.300-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.2.1.400 0 .6l-.4.600-.3.400c-.1.100-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.100 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.400-.2.700-.1l1.900.9c.3.100.5.200.6.300.1.200.1.700-.1 1.300z" /></svg>
);
export const IconSound = ({ muted }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5 6 9H2v6h4l5 4z" fill="currentColor" />
    {muted ? <path d="m16 9 5 6M21 9l-5 6" /> : <path d="M15.500 8.500a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
  </svg>
);
export const IconPrint = ({ size = 16 }) => <Icon size={size}><path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z" /></Icon>;
