import { motion } from 'framer-motion';
import { useMemo } from 'react';

const COLORS = ['#ef4444', '#e3c370', '#b8892f', '#ec4899', '#22c55e', '#3b82f6', '#a855f7', '#fb7185'];
const PETAL_COLORS = ['#f472b6', '#fb7185', '#f59e0b', '#e3c370', '#fda4af', '#fff1f2'];

function FlowerSvg({ color, size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="12"
          cy="6.5"
          rx="3.4"
          ry="5.2"
          fill={color}
          transform={`rotate(${deg} 12 12)`}
        />
      ))}
      <circle cx="12" cy="12" r="2.6" fill="#fde047" />
    </svg>
  );
}

export default function Confetti({ count = 64 }) {
  const bursts = useMemo(
    () =>
      Array.from({ length: Math.floor(count * 0.55) }, (_, i) => {
        const angle = (Math.PI * 2 * i) / Math.floor(count * 0.55) + (Math.random() - 0.5) * 0.35;
        const dist = 90 + Math.random() * 210;
        const kind = i % 4 === 0 ? 'flower' : i % 3 === 0 ? 'dot' : 'ribbon';
        return {
          id: `b-${i}`,
          kind,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist * 0.85 - 30,
          rot: (Math.random() - 0.5) * 540,
          dur: 1.5 + Math.random() * 1.1,
          delay: Math.random() * 0.12,
          size: kind === 'flower' ? 15 + Math.random() * 9 : kind === 'dot' ? 7 + Math.random() * 5 : 5 + Math.random() * 4,
          len: 14 + Math.random() * 12,
          color: kind === 'flower' ? PETAL_COLORS[i % PETAL_COLORS.length] : COLORS[i % COLORS.length],
        };
      }),
    [count]
  );

  const showers = useMemo(
    () =>
      Array.from({ length: Math.ceil(count * 0.45) }, (_, i) => {
        const kind = i % 2 === 0 ? 'flower' : i % 3 === 0 ? 'petal' : 'dot';
        return {
          id: `s-${i}`,
          kind,
          x: 4 + Math.random() * 92,
          drift: (Math.random() - 0.5) * 70,
          delay: Math.random() * 0.65,
          dur: 2.5 + Math.random() * 1.6,
          rot: (Math.random() - 0.5) * 420,
          size: kind === 'flower' ? 14 + Math.random() * 10 : 8 + Math.random() * 6,
          color: kind === 'dot' ? COLORS[i % COLORS.length] : PETAL_COLORS[i % PETAL_COLORS.length],
        };
      }),
    [count]
  );

  return (
    <div className="no-print pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
      {/* Radial celebration burst from behind the revealed card */}
      <div className="absolute left-1/2 top-[56%]">
        {bursts.map((p) => (
          <motion.span
            key={p.id}
            className="absolute block"
            style={{ marginLeft: -p.size / 2, marginTop: -p.size / 2 }}
            initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
            animate={{ x: p.dx, y: p.dy, scale: [0.6, 1.05, 0.9], opacity: [1, 1, 0], rotate: p.rot }}
            transition={{ duration: p.dur, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
          >
            {p.kind === 'flower' ? (
              <FlowerSvg color={p.color} size={p.size} />
            ) : (
              <span
                className="block"
                style={{
                  width: p.size,
                  height: p.kind === 'ribbon' ? p.len : p.size,
                  background: p.color,
                  borderRadius: p.kind === 'dot' ? '50%' : 2,
                }}
              />
            )}
          </motion.span>
        ))}
      </div>

      {/* Gentle flower & petal shower across the whole section */}
      {showers.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-0 block"
          style={{ left: `${p.x}%` }}
          initial={{ y: -24, x: 0, opacity: 0, rotate: 0 }}
          animate={{ y: 480, x: p.drift, opacity: [0, 1, 1, 0], rotate: p.rot }}
          transition={{ duration: p.dur, delay: p.delay, ease: 'easeIn' }}
        >
          {p.kind === 'flower' ? (
            <FlowerSvg color={p.color} size={p.size} />
          ) : p.kind === 'petal' ? (
            <span
              className="block"
              style={{
                width: p.size,
                height: p.size * 1.35,
                background: p.color,
                borderRadius: '70% 30% 70% 30%',
              }}
            />
          ) : (
            <span
              className="block rounded-full"
              style={{ width: p.size, height: p.size, background: p.color }}
            />
          )}
        </motion.span>
      ))}
    </div>
  );
}
