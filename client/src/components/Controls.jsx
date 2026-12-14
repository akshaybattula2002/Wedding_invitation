import { useEffect, useRef, useState } from 'react';
import { useSite } from '../context/SiteContext.jsx';
import { IconGlobe, IconSound, IconWhatsApp } from './Ornaments.jsx';
import { tr } from '../lib/format.js';

/** Background music hook. Browsers only allow audio after a user gesture, so play() is called on "Tap to Open". */
export function useMusic(url) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!url) return;
    const a = new Audio(url);
    a.loop = true; a.volume = 0.55; a.preload = 'none';
    a.onplay = () => setPlaying(true);
    a.onpause = () => setPlaying(false);
    audio.current = a;
    return () => { a.pause(); audio.current = null; };
  }, [url]);

  return {
    available: Boolean(url),
    playing,
    play: () => audio.current?.play().catch(() => {}),
    toggle: () => (audio.current?.paused ? audio.current.play().catch(() => {}) : audio.current?.pause()),
  };
}

export function MusicButton({ music }) {
  const { ui } = useSite();
  if (!music.available) return null;
  return (
    <button
      onClick={music.toggle}
      aria-label={music.playing ? ui('mute') : ui('unmute')}
      className="no-print fixed right-4 top-4 z-40 grid h-11 w-11 place-items-center rounded-xl bg-gold text-white shadow-lg"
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
