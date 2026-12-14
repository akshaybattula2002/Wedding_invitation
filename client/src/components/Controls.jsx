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
      className={`no-print ${preview ? 'absolute right-3 top-3 z-20' : 'fixed right-4 top-4 z-40'} grid h-11 w-11 place-items-center rounded-xl bg-gold text-white shadow-lg`}
    >
      <IconSound muted={!music.playing} />
    </button>
  );
}

/** Bottom bar: language switch (left) + WhatsApp share (right), like the reference. */
export function BottomBar({ shareUrl }) {
  const { lang, setLang, ui, content } = useSite();
  const text = `${tr(content.meta.shareMessage, lang)} ${shareUrl}`;
  return (
    <div className="no-print pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-between p-4" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
      <button className="pill pointer-events-auto" onClick={() => setLang(lang === 'en' ? 'te' : 'en')} lang={lang === 'en' ? 'te' : 'en'}>
        <IconGlobe /> {ui('switchLang')}
      </button>
      <a className="pill pointer-events-auto" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">
        <IconWhatsApp /> {ui('share')}
      </a>
    </div>
  );
}
