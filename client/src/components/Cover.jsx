import { useSite } from '../context/SiteContext.jsx';
import { parentsLine } from '../lib/i18n.js';

function Floret() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1l2.8 8.2L23 12l-8.2 2.8L12 23l-2.8-8.2L1 12l8.2-2.8z" />
    </svg>
  );
}

function RedLotusLine() {
  return (
    <div className="flex w-[86%] items-center justify-center gap-2">
      <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-[#9f1920]" />
      <svg width="18" height="14" viewBox="0 0 36 26" fill="#9f1920" aria-hidden="true">
        <path d="M18 2c-2.5 5-3.2 10 0 15 3.2-5 2.5-10 0-15z" />
        <path d="M18 17c-4.5-2-7.5-6.5-7-11.5 4 2.5 6.2 6.5 7 11.5z" opacity=".9" />
        <path d="M18 17c4.5-2 7.5-6.5 7-11.5-4 2.5-6.2 6.5-7 11.5z" opacity=".9" />
        <path d="M18 18c-6-.5-10.5-3.8-12-8.5 4.8 1 8.8 4 12 8.5z" opacity=".8" />
        <path d="M18 18c6-.5 10.5-3.8 12-8.5-4.8 1-8.8 4-12 8.5z" opacity=".8" />
        <path d="M12 20c3.5 1.8 8.5 1.8 12 0-3.5-1.4-8.5-1.4-12 0z" />
      </svg>
      <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-[#9f1920]" />
    </div>
  );
}

function GoldLotusDivider() {
  return (
    <div className="mx-auto my-2 flex w-56 items-center justify-center gap-2 sm:w-72" aria-hidden="true">
      <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#e3c370] to-[#d9ac4b]" />
      <svg width="30" height="22" viewBox="0 0 40 28" fill="none" aria-hidden="true">
        <path d="M20 2c-3 6-3.5 12 0 18 3.5-6 3-12 0-18z" fill="#f3d78a" />
        <path d="M20 20c-5.5-2-9-7.5-8.5-13.5 4.5 3 7.5 7.5 8.5 13.5z" fill="#e3c370" />
        <path d="M20 20c5.5-2 9-7.5 8.5-13.5-4.5 3-7.5 7.5-8.5 13.5z" fill="#e3c370" />
        <path d="M20 21c-7.5-.5-12.5-4.5-14.5-10 5.5 1.5 10.5 5 14.5 10z" fill="#c99836" />
        <path d="M20 21c7.5-.5 12.5-4.5 14.5-10-5.5 1.5-10.5 5-14.5 10z" fill="#c99836" />
        <path d="M11 23.5c5.5 2.2 12.5 2.2 18 0-5.5-1.5-12.5-1.5-18 0z" fill="#f3d78a" />
      </svg>
      <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#e3c370] to-[#d9ac4b]" />
    </div>
  );
}

function AmpersandDivider() {
  return (
    <div className="my-1 flex w-48 items-center justify-center gap-2.5 sm:w-64">
      <div className="flex flex-1 items-center">
        <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#e3c370] to-[#d9ac4b]" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#f3d78a]" aria-hidden="true" />
      </div>
      <span className="gold-text font-names text-3xl leading-none sm:text-4xl">&amp;</span>
      <div className="flex flex-1 items-center">
        <span className="h-1.5 w-1.5 rotate-45 bg-[#f3d78a]" aria-hidden="true" />
        <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#e3c370] to-[#d9ac4b]" />
      </div>
    </div>
  );
}

function Person({ role, p, t, lang }) {
  const line = parentsLine(role, p, lang);
  return (
    <div className="mx-auto max-w-xs text-center sm:max-w-sm">
      <h1 className="gold-text font-names text-[3.8rem] leading-[1.06] sm:text-[4.65rem]">{t(p.name)}</h1>
      <div className="mt-1 space-y-0.5 font-body text-[0.95rem] italic leading-snug text-[#faf6ed] drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] sm:text-[1.06rem]">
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
  const customBg = Boolean(content.media.coverImage);
  const bg = content.media.coverImage || '/cover-bg.jpg';

  return (
    <header className="relative flex min-h-[100svh] justify-center overflow-hidden bg-[#050f33] text-center">
      <div
        className={`relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden px-8 text-center ${
          customBg ? 'pb-16 pt-28' : 'max-w-[560px] pb-[10.5svh] pt-[18.4svh] sm:pb-24'
        }`}
      >
        <img
          src={bg}
          alt=""
          className={`pointer-events-none absolute inset-0 h-full w-full ${customBg ? 'object-cover object-center' : 'object-fill'}`}
          fetchpriority="high"
        />
        {customBg && <div className="absolute inset-0 bg-gradient-to-b from-navy/35 via-navy/25 to-navy/55" />}

        {/* Text seated vertically & horizontally centered inside the parchment banner of cover-bg.jpg */}
        {!customBg && (
          <div className="pointer-events-none absolute inset-x-[27.5%] top-[8.2%] z-10 flex h-[7.2%] flex-col items-center justify-center gap-1.5 text-center">
            <p className="whitespace-nowrap font-display text-[clamp(8.5px,2.45vw,13.5px)] font-bold tracking-[0.04em] text-[#7c5210] drop-shadow-[0_1px_0_rgba(255,250,235,0.75)]">
              ॥ SHREE GANESHAYA NAMAHA ॥
            </p>
            <RedLotusLine />
          </div>
        )}

        <div className="relative z-10 max-w-md drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
          <p className="flex items-center justify-center gap-2.5 font-display text-[0.78rem] font-semibold tracking-[0.08em] text-[#f0cf7b] sm:text-sm">
            <Floret />
            <span>॥ Srirastu Subhamastu ॥</span>
            <Floret />
          </p>
          <GoldLotusDivider />
          <p className="mt-1 font-body text-[1rem] italic tracking-wide text-white/95 sm:text-[1.12rem]">
            {t(content.messages.invitation)}
          </p>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <Person role="bride" p={bride} t={t} lang={lang} />
          <AmpersandDivider />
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
      </div>
    </header>
  );
}
