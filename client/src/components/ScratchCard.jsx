import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useSite } from '../context/SiteContext.jsx';
import { FULL, WEEKDAY, fmtDate, fmtTime } from '../lib/format.js';
import { Divider, Reveal, Section } from './Ornaments.jsx';
import Confetti from './Confetti.jsx';

/** Gold scratch-off foil that reveals the wedding date. Works with mouse and touch. */
export default function ScratchCard() {
  const { content, lang, ui, t } = useSite();
  const w = content.wedding;
  const wrap = useRef(null);
  const canvas = useRef(null);
  const drawing = useRef(false);
  const lastPt = useRef(null);
  const moves = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const paintFoil = useCallback(() => {
    const el = wrap.current;
    const c = canvas.current;
    if (!el || !c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = el.getBoundingClientRect();
    c.width = width * dpr; c.height = height * dpr;
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    const g = ctx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, '#caa24a'); g.addColorStop(0.35, '#f0d98a'); g.addColorStop(0.6, '#c99a35'); g.addColorStop(1, '#a67c26');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = 0.18;
    for (let i = 0; i < 70; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#7a5a14'; ctx.fillRect(Math.random() * width, Math.random() * height, 1 + Math.random() * 2, 1 + Math.random() * 2); }
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.font = `italic 600 17px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = 4;
    ctx.fillText(`✦ ${ui('scratchHint')} ✦`, width / 2, height / 2);
  }, [ui]);

  useEffect(() => {
    if (revealed) return;
    paintFoil();
    const ro = new ResizeObserver(() => !drawing.current && paintFoil());
    ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [paintFoil, revealed, lang]);

  const scratch = (e) => {
    if (!drawing.current || revealed) return;
    const c = canvas.current;
    const r = c.getBoundingClientRect();
    const dpr = c.width / r.width;
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 48;
    ctx.beginPath();
    if (lastPt.current) {
      ctx.moveTo(lastPt.current.x, lastPt.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPt.current = { x, y };
    if (++moves.current % 6 === 0) {
      const { data } = ctx.getImageData(0, 0, c.width, c.height);
      let clear = 0, total = 0;
      for (let i = 3; i < data.length; i += 4 * 40) { total++; if (data[i] < 20) clear++; }
      if (clear / total > 0.38) setRevealed(true);
    }
  };

  return (
    <Section id="date" tone="deep" className="overflow-hidden">
      {revealed && <Confetti />}
      <Reveal>
        <div className="mb-8 text-center">
          <h2 className="font-script text-[clamp(1.75rem,8vw,3rem)] leading-tight text-gold">{revealed ? ui('foreverBegins') : ui('scratchTitle')}</h2>
          <Divider className="mt-3" />
        </div>
      </Reveal>

      <div className="relative">
        <div ref={wrap} className="relative mx-auto h-[clamp(13rem,56vw,14rem)] w-full max-w-md select-none sm:h-56">
          <motion.div
            className="absolute inset-0 grid place-items-center rounded-2xl bg-[#fffdf8] px-4 text-center shadow-[0_14px_40px_rgba(120,90,30,.2)]"
            animate={revealed ? { scale: [0.96, 1] } : {}}
          >
            <div className="w-full max-w-full space-y-1">
              <p className="font-script text-[clamp(1.4rem,6vw,1.875rem)] leading-tight text-gold">{t(w.invitedText)}</p>
              <p className="break-words font-display text-[clamp(1.2rem,6vw,1.875rem)] font-bold leading-tight text-ink sm:text-4xl">{fmtDate(w.date, lang, FULL)}</p>
              <p className="font-script text-xl leading-tight text-gold sm:text-2xl">{fmtDate(w.date, lang, WEEKDAY)}</p>
              <p className="font-body text-base tracking-wide text-gold/90 sm:text-lg">{fmtTime(w.time, lang)}</p>
            </div>
          </motion.div>
          {!revealed && (
            <canvas
              ref={canvas}
              className="absolute inset-0 h-full w-full cursor-grab rounded-2xl shadow-[0_14px_40px_rgba(120,90,30,.25)]"
              style={{ touchAction: 'none' }}
              onPointerDown={(e) => { drawing.current = true; lastPt.current = null; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }}
              onPointerMove={scratch}
              onPointerUp={() => { drawing.current = false; lastPt.current = null; }}
              onPointerCancel={() => { drawing.current = false; lastPt.current = null; }}
              role="img"
              aria-label={ui('scratchTitle')}
            />
          )}
        </div>
        {!revealed && (
          <button className="no-print mx-auto mt-4 block min-h-11 px-3 text-sm text-gold/80 underline underline-offset-4" onClick={() => setRevealed(true)}>
            {t({ en: 'Tap here to reveal instantly', te: 'వెంటనే చూడటానికి ఇక్కడ నొక్కండి' })}
          </button>
        )}
      </div>
    </Section>
  );
}
