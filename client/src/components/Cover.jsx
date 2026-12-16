import { useSite } from '../context/SiteContext.jsx';
import { CoverBlessing, CoverCouple, CoverHeader, CoverScrollFooter } from './CoverParts.jsx';

export default function Cover({ onNext, preview = false }) {
  const { content, lang, t, ui } = useSite();
  const { groom, bride } = content.couple;
  const customBg = Boolean(content.media.coverImage);
  const bg = content.media.coverImage;
  const mantra = lang === 'te' ? '|| శ్రీ గణేశాయ నమః ||' : '|| SHREE GANESHAYA NAMAH ||';
  const blessing = lang === 'te' ? 'శ్రీరస్తు శుభమస్తు' : 'Srirastu Subhamastu';
  const handleScroll = () =>
    onNext ? onNext() : document.getElementById('welcome')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <header
      className={`royal-outer-bg relative flex w-full items-center justify-center overflow-hidden text-center ${preview ? 'min-h-[100%]' : 'min-h-[100svh] sm:py-3'
        }`}
    >
      {/* Subtle damask pattern across outer desktop royal navy area */}
      <svg
        className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-[0.04] sm:block"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="outer-royal-damask" width="120" height="120" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="#9fc0ff" strokeWidth="0.9">
              <circle cx="60" cy="60" r="32" strokeDasharray="3 3" />
              <circle cx="60" cy="60" r="18" />
              <path d="M60 14 Q74 36 60 60 Q46 36 60 14 Z" />
              <path d="M60 106 Q74 84 60 60 Q46 84 60 106 Z" />
              <path d="M14 60 Q36 46 60 60 Q36 74 14 60 Z" />
              <path d="M106 60 Q84 46 60 60 Q84 74 106 60 Z" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#outer-royal-damask)" />
      </svg>

      {/* Portrait Invitation Card: full viewport on mobile (320-480px), centered 9:16 portrait on desktop */}
      <div
        className={`invite-stage relative flex flex-col justify-between overflow-hidden bg-[#030e36] ${preview
          ? 'min-h-[100%] w-full'
          : 'h-[100dvh] min-h-[100svh] w-full sm:my-auto sm:aspect-[9/16] sm:h-[min(92svh,840px)] sm:min-h-0 sm:w-auto sm:max-w-[92vw] sm:rounded-md sm:ring-1 sm:ring-[#e7c15a]/25 sm:shadow-[0_24px_80px_rgba(0,0,0,0.8)]'
          }`}
      >
        {customBg ? (
          <>
            <img
              src={bg}
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
              fetchpriority="high"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/35 via-navy/25 to-navy/55" />
          </>
        ) : (
          <picture className="pointer-events-none absolute inset-0 h-full w-full">
            <source srcSet="/assets/cover-frame.webp" type="image/webp" />
            <img
              src="/assets/cover-frame.jpg"
              alt=""
              className="h-full w-full object-fill sm:object-cover sm:object-center"
              fetchpriority="high"
              decoding="async"
            />
          </picture>
        )}

        <div className="relative z-10 flex w-full flex-col items-center">
          <CoverHeader mantra={mantra} />
          <div className="mt-[1.6cqw] w-full">
            <CoverBlessing blessing={blessing} invitationLine={t(content.messages.invitation)} />
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center pb-[27svh] sm:pb-[44cqw]">
          <CoverCouple bride={bride} groom={groom} t={t} lang={lang} />
        </div>

        <CoverScrollFooter label={ui('scroll')} onNext={handleScroll} />
      </div>
    </header>
  );
}
