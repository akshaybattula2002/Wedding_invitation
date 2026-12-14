import { useEffect, useState } from 'react';
import { useSite } from './context/SiteContext.jsx';
import Envelope from './components/Envelope.jsx';
import Cover from './components/Cover.jsx';
import ScratchCard from './components/ScratchCard.jsx';
import Rsvp from './components/Rsvp.jsx';
import { BottomBar, MusicButton, useMusic } from './components/Controls.jsx';
import { Closing, Countdown, Gallery, PreWedding, Timeline, Venue, Welcome } from './components/Sections.jsx';

export default function Public({ preview = false }) {
  const { content, error, ui } = useSite();
  const [opened, setOpened] = useState(false);
  const [gone, setGone] = useState(false);
  const music = useMusic(content?.media?.music?.url);

  useEffect(() => {
    if (preview) return;
    document.body.style.overflow = gone ? '' : 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [gone, preview]);

  if (error) return <div className="grid min-h-screen place-items-center p-8 text-center">{error}</div>;
  if (!content) return <div className="grid min-h-screen place-items-center bg-[#7a0f14] font-display text-[#e3c370]">{ui('loading')}</div>;

  const s = content.sections;
  const shareUrl = preview ? '' : window.location.origin + '/';
  const handleOpen = () => {
    if (!preview && content.media.music.autoplay !== false) music.play();
    setOpened(true);
  };

  return (
    <div className={preview ? `relative ${gone ? '' : 'h-full overflow-hidden'}` : ''}>
      {!gone && <Envelope open={opened} preview={preview} onOpen={handleOpen} onDone={() => setGone(true)} />}
      {!preview && <MusicButton music={music} />}
      <main>
        <Cover />
        {s.welcome && <Welcome />}
        {s.scratch && <ScratchCard />}
        {s.gallery && <Gallery />}
        {s.countdown && <Countdown />}
        {s.timeline && <Timeline />}
        {s.venue && <Venue />}
        {s.prewedding && <PreWedding />}
        {s.rsvp && <Rsvp />}
        <Closing shareUrl={shareUrl} />
      </main>
      {!preview && <BottomBar shareUrl={shareUrl} />}
    </div>
  );
}
