import { useSite } from '../context/SiteContext.jsx';
import { parentsLine } from '../lib/i18n.js';

function KalashMotif() {
  return (
    <svg width="26" height="26" viewBox="0 0 32 32" className="mx-auto mb-1.5 text-gold-light/90" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* mango leaves & coconut */}
      <path d="M16 5c-2.5 2.5-3.5 5-2 7h4c1.5-2 .5-4.5-2-7z" fill="currentColor" fillOpacity=".25" />
      <path d="M12 12c-3-2-5.5-2-7-1 1.5 2 3.5 3 6 3M20 12c3-2 5.5-2 7-1-1.5 2-3.5 3-6 3" />
      {/* kalash pot */}
      <path d="M11 14h10l-1.2 2.2c2.4 1.6 3.2 4.8 1.5 7.4-1.3 2-3.2 2.9-5.3 2.9s-4-.9-5.3-2.9c-1.7-2.6-.9-5.8 1.5-7.4L11 14z" fill="currentColor" fillOpacity=".15" />
      <path d="M12.5 27.5h7" />
    </svg>
  );
}

function Person({ role, p, t, lang }) {
  const line = parentsLine(role, p, lang);
  return (
    <div className="mx-auto max-w-xs text-center sm:max-w-sm">
      <h1 className="gold-text font-names text-[3.4rem] leading-[1.08] sm:text-[4.5rem]">{t(p.name)}</h1>
      <div className="mt-1 space-y-0.5 font-body text-[0.95rem] italic leading-snug text-[#faf6ed] drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] sm:text-[1.05rem]">
        {line && <p>{line}</p>}
        {t(p.qualification) && <p>{t(p.qualification)}</p>}
        {t(p.profession) && <p>{t(p.profession)}</p>}
      </div>
    </div>
  );
}

export default function Cover({ onNext }) {
  const { content, lang, t, ui } = useSite();
  const { groom, bride } = content.couple;
  const bg = content.media.coverImage || '/cover-bg.jpg';

  return (
    <header className="relative flex min-h-[100svh] flex-col items-center justify-between gap-4 overflow-hidden bg-navy px-6 pb-8 pt-28 text-center sm:pb-12 sm:pt-36">
      <img src={bg} alt="" className="absolute inset-0 h-full w-full object-cover object-center" fetchpriority="high" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/25 via-navy/25 to-navy/55" />

      <div className="relative z-10 max-w-md drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
        <KalashMotif />
        <p className="mb-1 font-display text-[0.68rem] uppercase tracking-[0.28em] text-gold-light">
          {lang === 'te' ? '✦ శుభ వివాహం ✦' : '✦ Shubha Vivaham ✦'}
        </p>
        <p className="font-body text-[0.96rem] tracking-wide text-white/95 sm:text-[1.05rem]">
          {t(content.messages.invitation)}
        </p>
      </div>

      <div
        className="relative z-10 flex flex-col items-center gap-1.5 rounded-3xl px-4 py-2"
        style={{ background: 'radial-gradient(ellipse at center, rgba(14,17,38,0.58) 0%, rgba(14,17,38,0) 75%)' }}
      >
        <Person role="bride" p={bride} t={t} lang={lang} />
        <span className="gold-text font-names text-3xl leading-none sm:text-4xl">&amp;</span>
        <Person role="groom" p={groom} t={t} lang={lang} />
      </div>

      <button
        type="button"
        onClick={() => (onNext ? onNext() : document.getElementById('welcome')?.scrollIntoView({ behavior: 'smooth' }))}
        className="relative z-10 flex flex-col items-center gap-1 text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
        aria-label={ui('scroll')}
      >
        <span className="font-display text-[0.72rem] font-semibold tracking-[0.28em]">{ui('scroll').toUpperCase()}</span>
        <svg className="bob text-gold-light" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
      </button>
    </header>
  );
}
