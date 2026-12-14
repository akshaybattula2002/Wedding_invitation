import { motion } from 'framer-motion';
import { useSite } from '../context/SiteContext.jsx';

const curtain = {
  backgroundColor: '#761216',
  backgroundImage:
    'repeating-linear-gradient(90deg, rgba(25,2,4,.36) 0 12px, rgba(168,38,42,.22) 12px 32px, rgba(25,2,4,.26) 32px 48px, rgba(255,255,255,.045) 48px 62px), radial-gradient(ellipse at 50% 45%, rgba(165,36,40,.28), rgba(20,2,4,.55))',
};

/** Opening screen: burgundy pleated curtains with an embossed wax seal. Tapping parts the curtains. */
export default function Envelope({ open, preview = false, onOpen, onDone }) {
  const { ui } = useSite();
  const ease = [0.72, 0, 0.2, 1];

  return (
    <div
      className={`envelope ${preview ? 'absolute inset-0 z-30' : 'fixed inset-0 z-[60]'} overflow-hidden`}
      style={{ pointerEvents: open ? 'none' : 'auto' }}
    >
      {/* Warm ivory reveal behind the parting curtains before the navy cover fades into view */}
      <motion.div
        className="absolute inset-0 bg-[#f6f3ec]"
        initial={{ opacity: 1 }}
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: 0.75, delay: open ? 0.95 : 0, ease: 'easeOut' }}
      />

      {['left', 'right'].map((side) => (
        <motion.div
          key={side}
          className="absolute top-0 h-full w-1/2 shadow-[0_0_40px_rgba(0,0,0,.55)]"
          style={{ ...curtain, [side]: 0 }}
          animate={{ x: open ? (side === 'left' ? '-103%' : '103%') : 0 }}
          transition={{ duration: 1.55, delay: open ? 0.25 : 0, ease }}
          onAnimationComplete={() => open && side === 'left' && onDone()}
        />
      ))}

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ opacity: open ? 0 : 1, scale: open ? 0.92 : 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <button
          onClick={onOpen}
          aria-label={ui('tapToOpen')}
          className="group relative grid h-36 w-36 place-items-center rounded-full text-center transition-transform duration-300 hover:scale-[1.03] active:scale-95 sm:h-40 sm:w-40"
          style={{
            background: 'radial-gradient(circle at 38% 32%, #b94a40 0%, #922822 52%, #681313 100%)',
            boxShadow:
              '0 18px 40px rgba(0,0,0,.62), 0 4px 12px rgba(0,0,0,.45), inset 0 2px 6px rgba(255,215,195,.2), inset 0 -4px 10px rgba(30,0,0,.45)',
          }}
        >
          <span
            className="pointer-events-none absolute inset-[10px] rounded-full border border-[#f2dec0]/40"
            style={{ boxShadow: 'inset 0 1px 3px rgba(0,0,0,.35)' }}
            aria-hidden="true"
          />
          <svg
            viewBox="0 0 120 120"
            className="pointer-events-none absolute inset-0 h-full w-full text-[#f5dfb8]/30"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            aria-hidden="true"
          >
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d="M52 14 Q60 5 68 14"
                transform={`rotate(${i * 30} 60 60)`}
              />
            ))}
          </svg>
          <span className="relative px-4 font-display text-[0.72rem] uppercase leading-snug tracking-[0.18em] text-[#f5e6cc] drop-shadow-[0_1px_2px_rgba(0,0,0,.5)]">
            {ui('tapToOpen')}
          </span>
        </button>
      </motion.div>
    </div>
  );
}
