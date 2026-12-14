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
  <svg viewBox="0 0 120 230" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    <line x1="60" y1="0" x2="60" y2="52" />
    <circle cx="60" cy="56" r="5" fill="currentColor" fillOpacity=".5" />
    <path d="M60 60 C38 60 16 78 10 112 M60 60 C82 60 104 78 110 112" />
    <path d="M60 60 L60 118" />
    <path d="M18 112 Q60 150 102 112" />
    {[10, 35, 60, 85, 110].map((x, i) => {
      const y = i === 2 ? 118 : i % 2 ? 128 : 112;
      return (
        <g key={x}>
          <line x1={x} y1={y} x2={x} y2={y + 16} />
          <rect x={x - 3} y={y - 22} width="6" height="22" fill="currentColor" fillOpacity=".25" />
          <ellipse cx={x} cy={y - 28} rx="2.6" ry="5" fill="#ffd98a" stroke="none" style={{ animation: `flicker ${2 + i * 0.3}s ease-in-out infinite` }} />
        </g>
      );
    })}
    {[22, 42, 60, 78, 98].map((x, i) => (
      <path key={x} d={`M${x} ${135 + (i % 2) * 6} l-3 12 l3 10 l3 -10 z`} fill="currentColor" fillOpacity=".35" />
    ))}
  </svg>
);

/** Botanical corner: deep-green leaves with cream blossoms */
export const Florals = ({ flip = false, className = '' }) => {
  const leaves = [[20, 170, 38, 12, -50], [50, 150, 40, 12, -25], [80, 170, 36, 11, -70], [34, 120, 34, 10, -80], [100, 140, 32, 10, -35], [14, 90, 30, 9, -95], [62, 185, 34, 10, -5]];
  const blooms = [[30, 150, 13], [58, 168, 11], [78, 140, 10], [20, 118, 9], [95, 172, 9], [48, 128, 8]];
  return (
    <svg viewBox="0 0 130 200" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden="true">
      {leaves.map(([cx, cy, rx, ry, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${r} ${cx} ${cy})`} fill={i % 2 ? '#2f4a37' : '#3b5a43'} opacity=".95" />)}
      {blooms.map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill="#f6f1e4" />
          <circle cx={cx} cy={cy} r={r * 0.4} fill="#e3c370" opacity=".8" />
        </g>
      ))}
    </svg>
  );
};

/* ---- small icons (stroke = currentColor) ---- */
const Icon = ({ children, size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
export const IconClock = () => <Icon><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>;
export const IconPin = () => <Icon><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></Icon>;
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
