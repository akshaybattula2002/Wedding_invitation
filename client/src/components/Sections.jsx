import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSite } from '../context/SiteContext.jsx';
import { HEADER, eventMapEmbedSrc, eventMapOpenLink, fmtDate, fmtTime, groupByDate, hasEventMap, mapEmbedSrc, mapOpenLink, pad, targetMs } from '../lib/format.js';
import {
  Divider, Heart, IconClock, IconPin, IconSparkle, IconPrint, IconWhatsApp,
  Reveal, Section, SectionTitle, Vine,
} from './Ornaments.jsx';

/* ---------- Welcome ---------- */
export function Welcome() {
  const { content, t } = useSite();
  return (
    <Section id="welcome">
      <Reveal>
        <p className="text-center font-body text-[1.45rem] italic leading-[1.9] text-ink/85 sm:text-2xl">
          {t(content.messages.welcome)} <Heart className="inline text-ink" size={16} />
        </p>
        <Vine />
      </Reveal>
    </Section>
  );
}

/* ---------- Gallery (auto-crossfading carousel + thumbnails) ---------- */
export function Gallery() {
  const { content, ui, t } = useSite();
  const imgs = content.media.gallery.filter((g) => g.url);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (imgs.length < 2) return;
    const id = setInterval(() => setI((x) => (x + 1) % imgs.length), 4200);
    return () => clearInterval(id);
  }, [imgs.length]);

  if (!imgs.length) return null;
  const cur = imgs[i % imgs.length];
  const go = (d) => setI((x) => (x + d + imgs.length) % imgs.length);

  return (
    <Section id="gallery">
      <Reveal>
        <SectionTitle>{ui('gallery')}</SectionTitle>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream-deep shadow-[0_18px_44px_rgba(90,65,20,.28)]">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={cur.url}
              src={cur.url}
              alt={t(cur.caption) || ''}
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => Math.abs(info.offset.x) > 50 && go(info.offset.x < 0 ? 1 : -1)}
              loading="lazy"
            />
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
            {imgs.map((_, n) => (
              <button key={n} aria-label={`Photo ${n + 1}`} onClick={() => setI(n)} className={`h-2 rounded-full transition-all ${n === i % imgs.length ? 'w-6 bg-gold' : 'w-2 bg-white/70'}`} />
            ))}
          </div>
        </div>
        {t(cur.caption) && <p className="mt-3 text-center font-body italic text-ink/70">{t(cur.caption)}</p>}
        {imgs.length > 1 && (
          <div className="no-print mt-4 grid grid-cols-4 gap-2 sm:grid-cols-5">
            {imgs.map((g, n) => (
              <button key={g.url + n} onClick={() => setI(n)} className={`aspect-square overflow-hidden rounded-lg ring-2 transition ${n === i % imgs.length ? 'ring-gold' : 'ring-transparent opacity-80'}`}>
                <img src={g.url} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </Reveal>
    </Section>
  );
}

/* ---------- Countdown ---------- */
const useNow = () => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  return now;
};

export function Countdown() {
  const { content, ui, t } = useSite();
  const now = useNow();
  const diff = targetMs(content.wedding) - now;
  const over = !isNaN(diff) && diff <= 0;
  const left = Math.max(0, diff || 0);
  const cells = [
    [Math.floor(left / 864e5), 'days'],
    [Math.floor(left / 36e5) % 24, 'hours'],
    [Math.floor(left / 6e4) % 60, 'minutes'],
    [Math.floor(left / 1e3) % 60, 'seconds'],
  ];
  return (
    <Section id="countdown" tone="deep">
      <Reveal>
        <SectionTitle>{ui('countdown')}</SectionTitle>
        {over ? (
          <p className="text-center font-script text-3xl leading-snug text-gold sm:text-4xl">{t(content.messages.afterWedding)}</p>
        ) : (
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4" role="timer" aria-live="off">
            {cells.map(([v, k]) => (
              <div key={k} className="text-center">
                <div className="rounded-xl bg-[#e4dcc8] py-3.5 font-display text-2xl font-bold text-ink shadow-[inset_0_-3px_0_rgba(184,137,47,.25)] sm:py-5 sm:text-4xl">{pad(v)}</div>
                <p className="mt-2 font-display text-[.62rem] uppercase tracking-wider text-ink/60 sm:text-xs">{ui(k)}</p>
              </div>
            ))}
          </div>
        )}
      </Reveal>
    </Section>
  );
}

/* ---------- Responsive Google Map Frame (avoids transform/lazy-load OOPIF sizing bugs on mobile) ---------- */
function MapFrame({ title, src, className = '' }) {
  return (
    <div className={`relative w-full overflow-hidden bg-cream-deep ${className}`}>
      <iframe
        title={title}
        src={src}
        width="100%"
        height="100%"
        className="absolute inset-0 block h-full w-full border-0"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}

/* ---------- Date-grouped event list (used by Timeline & Pre-wedding) ---------- */
function EventList({ events, showDescription = true }) {
  const { lang, t, ui } = useSite();
  return groupByDate(events).map((g) => (
    <div key={g.date} className="mb-9">
      <Reveal>
        <div className="mb-4 flex items-center gap-3 text-gold">
          <span className="h-px flex-1 bg-gold/40" />
          <h3 className="font-display text-sm uppercase tracking-[.14em]">{fmtDate(g.date, lang, HEADER)}</h3>
          <span className="h-px flex-1 bg-gold/40" />
        </div>
      </Reveal>
      <ul className="space-y-5">
        {g.items.map((e) => (
          <li key={e.id || e.title.en + e.time} className="flex flex-col gap-1.5 sm:flex-row sm:gap-4">
            <span className="font-display text-sm text-gold sm:w-24 sm:shrink-0 sm:pt-0.5 sm:text-right">{fmtTime(e.time, lang)}</span>
            <div className="min-w-0 flex-1 border-l-2 border-gold/50 pl-3.5 sm:pl-4">
              <p className="font-display text-lg font-semibold leading-snug text-ink">{t(e.title)}</p>
              {showDescription && t(e.description) && <p className="font-body italic text-ink/75">{t(e.description)}</p>}
              {t(e.location) && <p className="font-body italic text-ink/75">{t(e.location)}</p>}
              {hasEventMap(e) && (
                <div className="mt-3 space-y-2.5">
                  <MapFrame
                    title={`${t(e.title)} – ${t(e.location)}`}
                    src={eventMapEmbedSrc(e, lang)}
                    className="h-52 rounded-xl border border-gold/30 shadow-[0_10px_24px_rgba(90,65,20,.16)] sm:h-56"
                  />
                  <a href={eventMapOpenLink(e)} target="_blank" rel="noopener noreferrer" className="pill">
                    <IconPin size={16} /> {ui('openMaps')}
                  </a>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  ));
}

export function Timeline() {
  const { content, ui } = useSite();
  if (!content.events.program.length) return null;
  return (
    <Section id="timeline">
      <SectionTitle icon={<IconClock />}>{ui('timeline')}</SectionTitle>
      <EventList events={content.events.program} />
    </Section>
  );
}

export function PreWedding() {
  const { content, ui } = useSite();
  if (!content.events.prewedding.length) return null;
  return (
    <Section id="prewedding" tone="deep">
      <SectionTitle icon={<IconSparkle />}>{ui('prewedding')}</SectionTitle>
      <EventList events={content.events.prewedding} showDescription={false} />
    </Section>
  );
}

/* ---------- Venue ---------- */
export function Venue() {
  const { content, lang, ui, t } = useSite();
  const v = content.venue;
  return (
    <Section id="venue" tone="deep">
      <Reveal>
        <SectionTitle icon={<IconPin />}>{ui('venue')}</SectionTitle>
        <div className="text-center">
          <p className="font-display text-xl font-semibold text-ink">{t(v.name)}</p>
          <p className="mx-auto mt-1 max-w-sm font-body italic text-ink/75">{t(v.address)}</p>
        </div>
      </Reveal>
      <MapFrame
        title={t(v.name)}
        src={mapEmbedSrc(v, lang)}
        className="mt-6 h-64 rounded-2xl border border-gold/30 shadow-[0_14px_36px_rgba(90,65,20,.22)] sm:h-72"
      />
      <div className="mt-5 text-center">
        <a href={mapOpenLink(v)} target="_blank" rel="noopener noreferrer" className="btn-gold">
          <IconPin /> {ui('openMaps')}
        </a>
      </div>
    </Section>
  );
}

/* ---------- Closing ---------- */
export function Closing({ shareUrl }) {
  const { content, t, ui } = useSite();
  const names = `${t(content.couple.bride.name)} & ${t(content.couple.groom.name)}`;
  const text = `${t(content.meta.shareMessage)} ${shareUrl}`;
  return (
    <Section id="closing" tone="deep" className="pb-28 text-center">
      <Reveal>
        <motion.div animate={{ scale: [1, 1.12, 1] }} transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }} className="mb-4 flex justify-center text-gold">
          <Heart size={26} />
        </motion.div>
        <h2 className="font-script text-4xl leading-snug text-gold sm:text-5xl">{t(content.messages.closing)}</h2>
        <p className="mx-auto mt-3 max-w-sm font-body italic text-ink/75">{t(content.messages.closingThanks)}</p>
        <p className="mt-6 font-names text-5xl text-gold">{names}</p>
        <div className="no-print mt-8 flex flex-wrap justify-center gap-3">
          <a className="btn-gold" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer"><IconWhatsApp /> {ui('share')}</a>
          <button className="btn-gold" onClick={() => window.print()}><IconPrint /> {ui('print')}</button>
        </div>
      </Reveal>
    </Section>
  );
}
