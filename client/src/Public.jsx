import { useEffect, useState } from 'react';
import { useSite } from './context/SiteContext.jsx';
import Envelope from './components/Envelope.jsx';
import Cover from './components/Cover.jsx';
import ScratchCard from './components/ScratchCard.jsx';
import Rsvp from './components/Rsvp.jsx';
import { BottomBar, MusicButton, useMusic } from './components/Controls.jsx';
import { Accommodation, Closing, Countdown, DressCode, Gallery, Gift, PreWedding, Timeline, Transport, Venue, Welcome } from './components/Sections.jsx';

export default function Public({ preview = false }) {
  const { content, error, ui } = useSite();
  const [opened, setOpened] = useState(preview);
  const [gone, setGone] = useState(preview);
  const music = useMusic(content?.media?.music?.url);

  useEffect(() => {
    document.body.style.overflow = gone ? '' : 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [gone]);

  if (error) return <div className="grid min-h-screen place-items-center p-8 text-center">{error}</div>;
  if (!content) return <div className="grid min-h-screen place-items-center bg-[#7a0f14] font-display text-[#e3c370]">{ui('loading')}</div>;

  const s = content.sections;
  const shareUrl = preview ? '' : window.location.origin + '/';
  const handleOpen = () => {
    if (content.media.music.autoplay !== false) music.play();
    setOpened(true);
  };

  return (
    <>
      {!gone && <Envelope open={opened} onOpen={handleOpen} onDone={() => setGone(true)} />}
      {!preview && <MusicButton music={music} />}
      <main>
        <Cover />
        {s.welcome && <Welcome />}
        {s.scratch && <ScratchCard />}
        {s.gallery && <Gallery />}
        {s.countdown && <Countdown />}
        {s.timeline && <Timeline />}
        {s.venue && <Venue />}
        {s.dressCode && <DressCode />}
        {s.prewedding && <PreWedding />}
        {s.transport && <Transport />}
        {s.accommodation && <Accommodation />}
        {s.gift && <Gift />}
        {s.rsvp && <Rsvp />}
        <Closing shareUrl={shareUrl} />
      </main>
      {!preview && <BottomBar shareUrl={shareUrl} />}
    </>
  );
}
