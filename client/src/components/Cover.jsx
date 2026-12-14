import { useSite } from '../context/SiteContext.jsx';
import { parentsLine } from '../lib/i18n.js';

function Person({ role, p, t, lang }) {
  const line = parentsLine(role, p, lang);
  return (
    <div className="text-center">
      <h1 className="gold-text font-names text-[4.15rem] leading-[1.12] sm:text-[5.25rem]">{t(p.name)}</h1>
      <div className="mt-1.5 space-y-0.5 font-body text-[0.98rem] italic leading-snug text-[#ece7dc]/95 sm:text-[1.06rem]">
        {line && <p>{line}</p>}
        {t(p.qualification) && <p>{t(p.qualification)}</p>}
        {t(p.profession) && <p>{t(p.profession)}</p>}
      </div>
    </div>
  );
}

export default function Cover() {
  const { content, lang, t, ui } = useSite();
  const { groom, bride } = content.couple;
  const bg = content.media.coverImage || '/cover-bg.jpg';

  return (
    <header className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden bg-navy px-6 pb-16 pt-10 text-center">
      <img src={bg} alt="" className="absolute inset-0 h-full w-full object-cover object-center" fetchpriority="high" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/25 via-navy/20 to-navy/45" />

      <p className="relative z-10 mt-36 max-w-md font-body text-[0.98rem] tracking-wide text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,.65)] sm:mt-44 sm:text-[1.06rem]">
        {t(content.messages.invitation)}
      </p>

      <div className="relative z-10 my-4 flex flex-col items-center gap-2">
        <Person role="bride" p={bride} t={t} lang={lang} />
        <span className="gold-text my-0.5 font-names text-3xl sm:text-4xl">&amp;</span>
        <Person role="groom" p={groom} t={t} lang={lang} />
      </div>

      <a href="#welcome" className="relative z-10 flex flex-col items-center gap-1.5 text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,.65)]" aria-label={ui('scroll')}>
        <span className="font-display text-[0.72rem] font-semibold tracking-[0.28em]">{ui('scroll').toUpperCase()}</span>
        <svg className="bob text-gold-light" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
      </a>
    </header>
  );
}
