import { motion } from 'framer-motion';
import { useSite } from '../context/SiteContext.jsx';

const curtain = {
  backgroundColor: '#7a0f14',
  backgroundImage:
    'repeating-linear-gradient(90deg, rgba(0,0,0,.28) 0 6px, rgba(255,255,255,.04) 6px 14px, rgba(0,0,0,.14) 14px 26px), linear-gradient(180deg, rgba(255,255,255,.08), rgba(0,0,0,.35))',
};

/** Opening screen: two burgundy curtains with a wax seal. Tapping parts the curtains. */
export default function Envelope({ open, onOpen, onDone }) {
  const { ui, content, t } = useSite();
  const names = `${t(content.couple.bride.name)} & ${t(content.couple.groom.name)}`;
  const ease = [0.7, 0, 0.2, 1];

  return (
    <div className="envelope fixed inset-0 z-[60] overflow-hidden" style={{ pointerEvents: open ? 'none' : 'auto' }}>
      {['left', 'right'].map((side) => (
        <motion.div
          key={side}
          className="absolute top-0 h-full w-1/2"
          style={{ ...curtain, [side]: 0, borderRight: side === 'left' ? '2px solid #e3c370' : 0, borderLeft: side === 'right' ? '2px solid #e3c370' : 0 }}
          animate={{ x: open ? (side === 'left' ? '-102%' : '102%') : 0 }}
          transition={{ duration: 1.7, delay: open ? 0.35 : 0, ease }}
          onAnimationComplete={() => open && side === 'left' && onDone()}
        />
      ))}

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-6"
        animate={{ opacity: open ? 0 : 1, scale: open ? 1.25 : 1 }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-names text-4xl text-gold-light drop-shadow sm:text-5xl">{names}</p>
        <button
          onClick={onOpen}
          aria-label={ui('tapToOpen')}
          className="relative grid h-32 w-32 place-items-center rounded-full text-center sm:h-36 sm:w-36"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #c0392b, #8e1a1a 55%, #5c0d0d)',
            boxShadow: '0 10px 30px rgba(0,0,0,.55), inset 0 0 0 5px rgba(0,0,0,.18), inset 0 0 0 7px rgba(227,195,112,.35)',
          }}
        >
          <span className="absolute inset-0 animate-ping rounded-full border border-gold-light/50" aria-hidden="true" />
          <span className="px-4 font-display text-[.78rem] leading-snug tracking-wide text-gold-light">{ui('tapToOpen')}</span>
        </button>
      </motion.div>
    </div>
  );
}
