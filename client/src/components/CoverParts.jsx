import { parentsLine } from '../lib/i18n.js';

/** Top sacred header: Ganesha (left), Shree Ganeshaya Namah + lotus (center), Venkateswara & Padmavati (right). */
export function CoverHeader({ mantra }) {
  return (
    <div className="relative z-20 flex w-full items-center justify-between gap-[1.5cqw] px-[10.8%] pt-[2.4%]">
      <img
        src="/assets/ganesha.png"
        alt="Lord Ganesha"
        className="h-[15.2cqw] w-auto shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
        decoding="async"
      />

      <div className="flex min-w-0 flex-1 flex-col items-center justify-center text-center">
        <p className="whitespace-nowrap font-display text-[clamp(8.5px,2.58cqw,16px)] font-semibold tracking-[0.04em] text-[#f3cf68] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
          {mantra}
        </p>
        <div className="mt-[1.2cqw] flex w-[84%] items-center justify-center gap-[1.5cqw]" aria-hidden="true">
          <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#e8bf4f] to-[#ffe696]" />
          <span className="h-[1.1cqw] w-[1.1cqw] min-h-[4px] min-w-[4px] rounded-full bg-[#ffe89e] shadow-[0_0_6px_rgba(255,232,158,0.9)]" />
          <img
            src="/assets/header-lotus.png"
            alt=""
            className="h-[4.8cqw] w-auto shrink-0 object-contain drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]"
            decoding="async"
          />
          <span className="h-[1.1cqw] w-[1.1cqw] min-h-[4px] min-w-[4px] rounded-full bg-[#ffe89e] shadow-[0_0_6px_rgba(255,232,158,0.9)]" />
          <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#e8bf4f] to-[#ffe696]" />
        </div>
      </div>

      <img
        src="/assets/deities.png"
        alt="Lord Venkateswara and Goddess Padmavati"
        className="h-[14.2cqw] w-auto shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
        decoding="async"
      />
    </div>
  );
}

/** Blessing heading ("Srirastu Subhamastu" with side swirls) & welcome line. */
export function CoverBlessing({ blessing, invitationLine }) {
  return (
    <div className="relative z-10 mx-auto w-full px-[12%] text-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-center gap-[2.2cqw]">
        <img
          src="/assets/srirastu-swirl.png"
          alt=""
          aria-hidden="true"
          className="h-[3.8cqw] w-auto shrink-0 object-contain"
          decoding="async"
        />
        <p className="cover-gold-text whitespace-nowrap px-1.5 py-0.5 font-display text-[clamp(14px,5.1cqw,29px)] font-semibold italic leading-normal tracking-[0.01em]">
          {blessing}
        </p>
        <img
          src="/assets/srirastu-swirl.png"
          alt=""
          aria-hidden="true"
          className="h-[3.8cqw] w-auto shrink-0 -scale-x-100 object-contain"
          decoding="async"
        />
      </div>
      <p className="mt-[1.8cqw] font-body text-[clamp(12px,3.6cqw,20px)] italic leading-snug tracking-[0.01em] text-[#faf7ef]">
        {invitationLine}
      </p>
    </div>
  );
}

function AmpersandDivider() {
  return (
    <div className="my-[1.8cqw] flex w-[62%] items-center justify-center gap-[2cqw]" aria-hidden="true">
      <div className="flex flex-1 items-center">
        <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#e8bf4f] to-[#ffe696]" />
        <span className="h-[1.3cqw] w-[1.3cqw] min-h-[5px] min-w-[5px] rounded-full bg-[#ffe89e] shadow-[0_0_8px_rgba(255,232,158,0.85)]" />
      </div>
      <span className="cover-gold-text px-[1.6cqw] py-[0.5cqw] font-body text-[clamp(20px,6.4cqw,36px)] font-semibold italic leading-[1.15]">
        &amp;
      </span>
      <div className="flex flex-1 items-center">
        <span className="h-[1.3cqw] w-[1.3cqw] min-h-[5px] min-w-[5px] rounded-full bg-[#ffe89e] shadow-[0_0_8px_rgba(255,232,158,0.85)]" />
        <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#e8bf4f] to-[#ffe696]" />
      </div>
    </div>
  );
}

function CouplePerson({ role, person, t, lang, Heading = 'h2' }) {
  const line = parentsLine(role, person, lang);
  return (
    <div className="mx-auto w-full max-w-[82%] text-center">
      <Heading className="cover-gold-text -my-[0.14em] px-[0.2em] pb-[0.08em] pt-[0.18em] font-names text-[clamp(38px,min(15.6cqw,9.5svh),88px)] leading-[1.28]">
        {t(person.name)}
      </Heading>
      <div className="mt-[0.8cqw] space-y-0.5 font-body text-[clamp(11px,3.3cqw,18.5px)] italic leading-[1.3] text-[#faf6ed] drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
        {line && <p>{line}</p>}
        {t(person.qualification) && <p>{t(person.qualification)}</p>}
        {t(person.profession) && <p>{t(person.profession)}</p>}
      </div>
    </div>
  );
}

/** Bride & Groom names, parent descriptions, and ornamental ampersand divider. */
export function CoverCouple({ bride, groom, t, lang }) {
  return (
    <div className="relative z-10 flex w-full flex-col items-center px-[6%]">
      <CouplePerson role="bride" person={bride} t={t} lang={lang} Heading="h1" />
      <AmpersandDivider />
      <CouplePerson role="groom" person={groom} t={t} lang={lang} />
    </div>
  );
}

/** Bottom "SCROLL" prompt + small gold downward triangle seated cleanly above the bottom lotus crest. */
export function CoverScrollFooter({ label, onNext }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[16.2%] z-20 flex w-full flex-col items-center">
      <button
        type="button"
        onClick={onNext}
        className="pointer-events-auto group flex flex-col items-center gap-[1cqw] text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] transition-transform hover:scale-105"
        aria-label={label}
      >
        <span className="font-display text-[clamp(9.5px,2.7cqw,15px)] font-medium tracking-[0.22em]">
          {label.toUpperCase()}
        </span>
        <svg
          className="bob h-[2.4cqw] w-[3cqw] min-h-[10px] min-w-[12px] text-[#f5d26b]"
          viewBox="0 0 16 12"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M1 1h14L8 11z" />
        </svg>
      </button>
    </div>
  );
}
