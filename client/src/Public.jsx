import { useEffect, useRef, useState } from 'react';
import { useSite } from './context/SiteContext.jsx';
import Envelope from './components/Envelope.jsx';
import Cover from './components/Cover.jsx';
import ScratchCard from './components/ScratchCard.jsx';
import { BottomBar, MusicButton, useMusic } from './components/Controls.jsx';
import { Closing, Countdown, Gallery, PreWedding, Timeline, Venue, Welcome } from './components/Sections.jsx';

export default function Public({ preview = false }) {
  const { content, error, ui } = useSite();
  const [opened, setOpened] = useState(false);
  const [gone, setGone] = useState(false);
  const endedAtClosing = useRef(false);
  const music = useMusic(content?.media?.music?.url);

  useEffect(() => {
    if (preview) return;
    document.body.style.overflow = gone ? '' : 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [gone, preview]);

  // Fade out and end music once the guest reaches the last (closing) section.
  const { stopAtEnd } = music;
  useEffect(() => {
    if (!gone) return;
    const target = document.getElementById('closing');
    if (!target) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !endedAtClosing.current) {
          endedAtClosing.current = true;
          stopAtEnd();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(target);
    return () => io.disconnect();
  }, [gone, stopAtEnd]);

  if (error) return <div className="grid min-h-screen place-items-center p-8 text-center">{error}</div>;
  if (!content) return <div className="grid min-h-screen place-items-center bg-[#7a0f14] font-display text-[#e3c370]">{ui('loading')}</div>;

  const s = content.sections;
  const shareUrl = preview ? '' : window.location.origin + '/';
  const handleOpen = () => {
    endedAtClosing.current = false;
    if (content.media.music.autoplay !== false) music.play();
    setOpened(true);
  };

  return (
    <div className={preview ? `relative ${gone ? '' : 'h-full overflow-hidden'}` : ''}>
      {!gone && <Envelope open={opened} preview={preview} onOpen={handleOpen} onDone={() => setGone(true)} />}
      {opened && <MusicButton music={music} preview={preview} />}
      <main>
        <Cover />
        {s.welcome && <Welcome />}
        {s.scratch && <ScratchCard />}
        {s.gallery && <Gallery />}
        {s.countdown && <Countdown />}
        {s.timeline && <Timeline />}
        {s.venue && <Venue />}
        {s.prewedding && <PreWedding />}
        <Closing shareUrl={shareUrl} />
      </main>
      {!preview && <BottomBar shareUrl={shareUrl} />}
    </div>
  );
}
