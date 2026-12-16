import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSite } from '../context/SiteContext.jsx';
import { IconGlobe, IconSound, IconWhatsApp } from './Ornaments.jsx';
import { tr } from '../lib/format.js';

/** Background music hook. Browsers only allow audio after a user gesture, so play() is called on "Tap to Open". */
export function useMusic(url) {
  const audio = useRef(null);
  const fade = useRef(null);
  const [playing, setPlaying] = useState(false);

  const clearFade = useCallback(() => {
    if (fade.current) {
      clearInterval(fade.current);
      fade.current = null;
    }
  }, []);

  useEffect(() => {
    clearFade();
    setPlaying(false);
    if (!url) return;
    const a = new Audio(url);
    a.loop = true; a.volume = 0.55; a.preload = 'auto';
    a.onplay = () => setPlaying(true);
    a.onpause = () => setPlaying(false);
    a.onended = () => setPlaying(false);
    a.load();
    audio.current = a;
    return () => { clearFade(); a.pause(); audio.current = null; };
  }, [url, clearFade]);

  const play = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    clearFade();
    a.volume = 0.55;
    a.play().catch(() => {});
  }, [clearFade]);

  const stopAtEnd = useCallback(() => {
    const a = audio.current;
    if (!a || a.paused) return;
    clearFade();
    const start = a.volume;
    const step = start / 15;
    fade.current = setInterval(() => {
      if (!audio.current) return clearFade();
      if (a.volume <= step) {
        clearFade();
        a.pause();
        a.currentTime = 0;
        a.volume = 0.55;
      } else {
        a.volume = Math.max(0, a.volume - step);
      }
    }, 80);
  }, [clearFade]);

  const toggle = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    clearFade();
    if (a.paused) {
      a.volume = 0.55;
      a.play().catch(() => {});
    } else {
      a.pause();
    }
  }, [clearFade]);

  return useMemo(() => ({ available: Boolean(url), playing, play, stopAtEnd, toggle }), [url, playing, play, stopAtEnd, toggle]);
}

export function MusicButton({ music, preview = false }) {
  const { ui } = useSite();
  if (!music.available) return null;
  return (
    <button
      onClick={music.toggle}
      aria-label={music.playing ? ui('mute') : ui('unmute')}
      className={`no-print ${preview ? 'absolute right-2 top-2 z-20' : 'fixed right-1.5 top-1.5 z-40 sm:right-5 sm:top-5'} grid h-7 w-7 place-items-center rounded-full border border-[#f3d173]/55 bg-[#061547]/80 text-[#f5d882] shadow-lg backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 sm:h-11 sm:w-11 [&>svg]:h-4 [&>svg]:w-4 sm:[&>svg]:h-5 sm:[&>svg]:w-5`}
    >
      <IconSound muted={!music.playing} />
    </button>
  );
}

/** Bottom bar: language switch (left) + Next section arrow / WhatsApp share (right). */
export function BottomBar({ shareUrl, preview = false, showNext = false, scrolled = false, onNext }) {
  const { lang, setLang, ui, content } = useSite();
  const text = `${tr(content.meta.shareMessage, lang)} ${shareUrl}`;
  const nextBtn = showNext && onNext && (
    <button
      type="button"
      onClick={onNext}
      aria-label={lang === 'te' ? 'తదుపరి విభాగం' : 'Next section'}
      title={lang === 'te' ? 'తదుపరి విభాగం' : 'Next section'}
      className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full border border-gold/45 bg-white/95 text-gold shadow-lg backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );

  return (
    <>
      {!preview && showNext && (
        <div className="no-print pointer-events-none fixed bottom-20 right-4 z-40">
          {nextBtn}
        </div>
      )}
      <div
        className={`no-print pointer-events-none ${preview ? 'sticky bottom-0 z-20 -mt-14 px-3 py-3' : 'fixed inset-x-0 bottom-0 z-40 px-3 py-2.5 sm:px-8 sm:py-4'} mx-auto flex w-full max-w-6xl items-center justify-between transition-opacity duration-300 ${
          !preview && !scrolled ? 'opacity-0 sm:opacity-100' : 'opacity-100'
        }`}
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <button
          className={`pill ${!preview && !scrolled ? 'pointer-events-none sm:pointer-events-auto' : 'pointer-events-auto'}`}
          onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
          lang={lang === 'en' ? 'te' : 'en'}
        >
          <IconGlobe /> {ui('switchLang')}
        </button>
        {preview ? nextBtn : (
          <a
            className={`pill ${!scrolled ? 'pointer-events-none sm:pointer-events-auto' : 'pointer-events-auto'}`}
            href={`https://wa.me/?text=${encodeURIComponent(text)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWhatsApp /> {ui('share')}
          </a>
        )}
      </div>
    </>
  );
}
