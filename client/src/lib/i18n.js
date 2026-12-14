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
  timeline: b('Program Timeline', 'కార్యక్రమ వివరాలు'),
  venue: b('Venue', 'వేదిక'),
  openMaps: b('View on Google Maps', 'గూగుల్ మ్యాప్స్‌లో చూడండి'),
  dressCode: b('Dress Code', 'వస్త్రధారణ'),
  men: b('Men', 'పురుషులు'),
  women: b('Women', 'మహిళలు'),
  prewedding: b('Pre-Wedding Events', 'వివాహ పూర్వ వేడుకలు'),
  transport: b('Transportation', 'రవాణా'),
  accommodation: b('Accommodation', 'వసతి'),
  contact: b('Call', 'కాల్ చేయండి'),
  book: b('Book now', 'బుక్ చేయండి'),
  gift: b('Gifts', 'కానుకలు'),
  rsvp: b('RSVP', 'హాజరు వివరాలు'),
  yourName: b('Your Name', 'మీ పేరు'),
  yourNamePh: b('Your full name', 'మీ పూర్తి పేరు'),
  email: b('Email Address', 'ఇమెయిల్ చిరునామా'),
  attending: b('Will you be attending?', 'మీరు హాజరవుతారా?'),
  select: b('Select…', 'ఎంచుకోండి…'),
  yes: b('Yes, I will be there', 'అవును, తప్పక వస్తాను'),
  no: b('Sorry, I cannot make it', 'క్షమించండి, రాలేను'),
  guests: b('Number of guests', 'అతిథుల సంఖ్య'),
  message: b('Your Message', 'మీ సందేశం'),
  messagePh: b('Write your wishes…', 'మీ శుభాకాంక్షలు రాయండి…'),
  send: b('Send Message', 'సందేశం పంపండి'),
  sending: b('Sending…', 'పంపుతోంది…'),
  thanksRsvp: b('Thank you! Your response has been received.', 'ధన్యవాదాలు! మీ స్పందన అందింది.'),
  rsvpClosed: b('RSVP is currently closed.', 'ప్రస్తుతం RSVP మూసివేయబడింది.'),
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
