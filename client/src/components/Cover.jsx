import { useSite } from '../context/SiteContext.jsx';
import { parentsLine } from '../lib/i18n.js';
import { Chandelier, Florals } from './Ornaments.jsx';

function Person({ role, p, t, lang }) {
  const line = parentsLine(role, p, lang);
  return (
    <div className="text-center">
      <h1 className="gold-text font-names text-7xl leading-[1.15] sm:text-8xl">{t(p.name)}</h1>
      <div className="mt-2 space-y-0.5 font-body text-[1.02rem] italic text-gold-light/95">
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
  const bg = content.media.coverImage;

  return (
    <header className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden bg-navy px-6 pb-10 pt-10 text-center">
      {bg ? (
        <img src={bg} alt="" className="absolute inset-0 h-full w-full object-cover" fetchpriority="high" />
      ) : (
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 30%, #262a52 0%, var(--navy) 55%, #0a0c1c 100%)' }} />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/35 to-navy/80" />

      {/* gold frame */}
      <div className="pointer-events-none absolute inset-3 rounded-[2.2rem] border border-gold/50" />
      <div className="pointer-events-none absolute inset-5 rounded-[1.9rem] border border-gold/25" />

      {/* chandeliers */}
      <Chandelier className="sway absolute left-3 top-0 h-36 text-gold sm:left-[18%] sm:h-52" />
      <Chandelier className="sway absolute right-3 top-0 h-36 text-gold [animation-delay:-3s] sm:right-[18%] sm:h-52" />

      {/* florals */}
      <Florals className="pointer-events-none absolute bottom-0 left-0 h-48 w-auto sm:h-72" />
      <Florals flip className="pointer-events-none absolute bottom-0 right-0 h-48 w-auto sm:h-72" />

      <p className="relative z-10 mt-24 max-w-xs font-body text-sm italic text-gold-light/90 sm:mt-28">{t(content.messages.invitation)}</p>

      <div className="relative z-10 my-4 flex flex-col items-center gap-3">
        <Person role="bride" p={bride} t={t} lang={lang} />
        <span className="gold-text font-names text-5xl">&amp;</span>
        <Person role="groom" p={groom} t={t} lang={lang} />
        <span className="mt-3 h-px w-36 bg-gold" />
      </div>

      <a href="#welcome" className="relative z-10 flex flex-col items-center gap-1 text-xs tracking-[.25em] text-white" aria-label={ui('scroll')}>
        <span className="font-display">{ui('scroll').toUpperCase()}</span>
        <svg className="bob text-gold-light" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
      </a>
    </header>
  );
}
