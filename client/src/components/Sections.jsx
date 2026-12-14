import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSite } from '../context/SiteContext.jsx';
import { HEADER, fmtDate, fmtTime, groupByDate, mapEmbedSrc, mapOpenLink, pad, safeUrl, targetMs } from '../lib/format.js';
import {
  Divider, Heart, IconBed, IconBus, IconClock, IconGift, IconPin, IconShirt, IconSparkle, IconPrint, IconWhatsApp,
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

/* ---------- Date-grouped event list (used by Timeline & Pre-wedding) ---------- */
function EventList({ events, showDescription = true }) {
  const { lang, t } = useSite();
  return groupByDate(events).map((g) => (
    <Reveal key={g.date} className="mb-9">
      <div className="mb-4 flex items-center gap-3 text-gold">
        <span className="h-px flex-1 bg-gold/40" />
        <h3 className="font-display text-sm uppercase tracking-[.14em]">{fmtDate(g.date, lang, HEADER)}</h3>
        <span className="h-px flex-1 bg-gold/40" />
      </div>
      <ul className="space-y-5">
        {g.items.map((e) => (
          <li key={e.id || e.title.en + e.time} className="flex gap-4">
            <span className="w-24 shrink-0 pt-0.5 text-right font-display text-sm text-gold">{fmtTime(e.time, lang)}</span>
            <div className="border-l-2 border-gold/50 pl-4">
              <p className="font-display text-lg font-semibold leading-snug text-ink">{t(e.title)}</p>
              {showDescription && t(e.description) && <p className="font-body italic text-ink/75">{t(e.description)}</p>}
              {t(e.location) && <p className="font-body italic text-ink/75">{t(e.location)}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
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
        <div className="mt-6 overflow-hidden rounded-2xl border border-gold/30 shadow-[0_14px_36px_rgba(90,65,20,.22)]">
          <iframe title={t(v.name)} src={mapEmbedSrc(v, lang)} className="block h-64 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
        <div className="mt-5 text-center">
          <a href={mapOpenLink(v)} target="_blank" rel="noopener noreferrer" className="btn-gold">
            <IconPin /> {ui('openMaps')}
          </a>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- Dress code ---------- */
export function DressCode() {
  const { content, ui, t } = useSite();
  const dc = content.dressCode;
  return (
    <Section id="dresscode">
      <SectionTitle icon={<IconShirt />}>{ui('dressCode')}</SectionTitle>
      <div className="grid gap-8 sm:grid-cols-2">
        {[['men', dc.men], ['women', dc.women]].map(([k, d]) => (
          <Reveal key={k} className="text-center">
            {d.image && <img src={d.image} alt={ui(k)} className="mx-auto mb-4 aspect-[3/4] w-full max-w-[16rem] rounded-2xl object-cover shadow-lg" loading="lazy" />}
            <h3 className="font-script text-4xl text-gold">{ui(k)}</h3>
            <p className="mt-1 font-body italic text-ink/80">{t(d.description)}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Transportation ---------- */
export function Transport() {
  const { content, ui, t } = useSite();
  const tr_ = content.transport;
  return (
    <Section id="transport">
      <Reveal>
        <SectionTitle icon={<IconBus />}>{ui('transport')}</SectionTitle>
        <div className="space-y-1 text-center font-body text-lg italic text-ink/80">
          <p>{t(tr_.description)}</p>
          {t(tr_.pickup) && <p>{t(tr_.pickup)}</p>}
          {t(tr_.drop) && <p>{t(tr_.drop)}</p>}
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- Accommodation ---------- */
export function Accommodation() {
  const { content, ui, t } = useSite();
  const a = content.accommodation;
  return (
    <Section id="accommodation" tone="deep">
      <Reveal>
        <SectionTitle icon={<IconBed />}>{ui('accommodation')}</SectionTitle>
        <p className="text-center font-body text-lg italic text-ink/80">{t(a.description)}</p>
        <div className="mt-6 space-y-4">
          {a.hotels.map((h) => {
            const link = safeUrl(h.link);
            const tel = String(h.contact || '').replace(/[^\d+]/g, '');
            return (
              <div key={h.id || h.name.en} className="rounded-2xl bg-[#fffdf8] p-5 text-center shadow-[0_10px_28px_rgba(90,65,20,.14)]">
                <p className="font-display text-lg font-semibold">{t(h.name)}</p>
                <p className="font-body italic text-ink/75">{t(h.details)}</p>
                {(tel || link) && (
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    {tel && <a className="pill" href={`tel:${tel}`}>{ui('contact')}: {h.contact}</a>}
                    {link && <a className="pill" href={link} target="_blank" rel="noopener noreferrer">{ui('book')}</a>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- Gift ---------- */
export function Gift() {
  const { content, ui, t } = useSite();
  return (
    <Section id="gift">
      <Reveal>
        <SectionTitle icon={<IconGift />}>{ui('gift')}</SectionTitle>
        <p className="text-center font-body text-xl italic text-ink/80">{t(content.gift.message)}</p>
      </Reveal>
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
