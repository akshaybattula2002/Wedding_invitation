// Built-in headings & labels. Every key can be overridden from Admin → Headings & labels.
const b = (en, te) => ({ en, te });

export const UI = {
  tapToOpen: b('Tap to Open', 'తెరవడానికి నొక్కండి'),
  scroll: b('Scroll', 'స్క్రోల్'),
  scratchTitle: b('Scratch to Reveal', 'గీకి చూడండి'),
  scratchHint: b('Scratch to Reveal', 'గీకండి'),
  foreverBegins: b('Our forever begins', 'మా శాశ్వత బంధం ఇక్కడ మొదలు'),
  countdown: b('Counting Down to Forever', 'శుభ ఘడియల వరకు'),
  days: b('Days', 'రోజులు'),
  hours: b('Hours', 'గంటలు'),
  minutes: b('Minutes', 'నిమిషాలు'),
  seconds: b('Seconds', 'సెకన్లు'),
  gallery: b('Our Moments', 'మా మధుర క్షణాలు'),
  timeline: b('Wedding Celebrations', 'వివాహ వేడుకలు'),
  venue: b('Venue', 'వేదిక'),
  openMaps: b('View on Google Maps', 'గూగుల్ మ్యాప్స్‌లో చూడండి'),
  prewedding: b('Pre-Wedding Events', 'వివాహ పూర్వ వేడుకలు'),
  share: b('Share on WhatsApp', 'WhatsApp లో పంచుకోండి'),
  print: b('Download / Print', 'డౌన్‌లోడ్ / ప్రింట్'),
  switchLang: b('తెలుగు', 'English'),
  mute: b('Mute music', 'సంగీతం ఆపండి'),
  unmute: b('Play music', 'సంగీతం వినండి'),
  weddingOf: b('The Wedding of', 'వివాహ వేడుక'),
  loading: b('Loading invitation…', 'ఆహ్వానం లోడ్ అవుతోంది…'),
};

export const parentsLine = (role, p, lang) => {
  const f = tr_(p.father, lang);
  const m = tr_(p.mother, lang);
  if (!f && !m) return '';
  if (lang === 'te') {
    const who = [f, m].filter(Boolean).join(' & ');
    return `శ్రీ ${who} గార్ల ${role === 'groom' ? 'కుమారుడు' : 'కుమార్తె'}`;
  }
  const who = [f && `Mr. ${f}`, m && `Mrs. ${m}`].filter(Boolean).join(' & ');
  return `${role === 'groom' ? 'Son' : 'Daughter'} of ${who}`;
};
const tr_ = (f, lang) => (f && (f[lang] || f.en)) || '';
