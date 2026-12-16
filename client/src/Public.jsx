import { useCallback, useEffect, useRef, useState } from 'react';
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
  const [showNext, setShowNext] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mainRef = useRef(null);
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

  // Track whether there is a next section below the viewport (and hide floating button on Cover & Closing).
  useEffect(() => {
    if (!gone || !mainRef.current) return;
    const main = mainRef.current;
    const scroller = preview ? main.closest('.overflow-y-auto') : window;
    if (!scroller) return;

    const update = () => {
      const children = [...main.children];
      const topOffset = preview ? scroller.getBoundingClientRect().top : 0;
      const pastCover = children[0] ? children[0].getBoundingClientRect().bottom - topOffset < 160 : false;
      const notAtBottom = preview
        ? scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 24
        : window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 24;
      const hasNext = children.some((el) => el.getBoundingClientRect().top - topOffset > 40);
      setScrolled(preview ? scroller.scrollTop > 32 : window.scrollY > 32);
      setShowNext(pastCover && notAtBottom && hasNext);
    };

    update();
    scroller.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      scroller.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [gone, preview]);

  const scrollNext = useCallback(() => {
    const main = mainRef.current;
    if (!main) return;
    const scroller = preview ? main.closest('.overflow-y-auto') : null;
    const topOffset = scroller ? scroller.getBoundingClientRect().top : 0;
    const next = [...main.children].find((el) => el.getBoundingClientRect().top - topOffset > 40);
    if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [preview]);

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
      <main ref={mainRef}>
        <Cover onNext={scrollNext} preview={preview} />
        {s.welcome && <Welcome />}
        {s.scratch && <ScratchCard />}
        {s.gallery && <Gallery />}
        {s.countdown && <Countdown />}
        {s.timeline && <Timeline />}
        {s.venue && <Venue />}
        {s.prewedding && <PreWedding />}
        <Closing shareUrl={shareUrl} />
      </main>
      {opened && <BottomBar shareUrl={shareUrl} preview={preview} showNext={showNext} scrolled={scrolled} onNext={scrollNext} />}
    </div>
  );
}
