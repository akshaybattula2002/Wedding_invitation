import { motion } from 'framer-motion';
import { useMemo } from 'react';

const COLORS = ['#e3c370', '#b8892f', '#d86a8a', '#6aa9e0', '#8bc34a', '#ffffff', '#c084fc'];

export default function Confetti({ count = 46 }) {
  const pieces = useMemo(
    () => Array.from({ length: count }, (_, i) => ({
      id: i, x: Math.random() * 100, delay: Math.random() * 0.5, dur: 2.2 + Math.random() * 1.8,
      rot: (Math.random() - 0.5) * 720, w: 5 + Math.random() * 7, h: Math.random() > 0.5 ? 5 + Math.random() * 7 : 16 + Math.random() * 10,
      color: COLORS[i % COLORS.length], round: Math.random() > 0.6,
    })),
    [count]
  );
  return (
    <div className="no-print pointer-events-none absolute inset-x-0 -top-10 bottom-0 overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-0 block"
          style={{ left: `${p.x}%`, width: p.w, height: p.h, background: p.color, borderRadius: p.round ? '50%' : 2 }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{ y: 520, opacity: [1, 1, 0], rotate: p.rot }}
          transition={{ duration: p.dur, delay: p.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}
