export const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

/** Resolve a bilingual field ({en, te}) or plain string for the current language. */
export const tr = (field, lang) => {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.en || '';
};

const loc = (lang) => (lang === 'te' ? 'te-IN' : 'en-US');

/** Wedding moment as epoch ms, honouring the configured UTC offset. */
export const targetMs = (w) => Date.parse(`${w.date}T${w.time || '00:00'}:00${w.utcOffset || '+05:30'}`);

export const fmtDate = (date, lang, opts) => {
  if (!date) return '';
  const d = new Date(`${date}T12:00:00Z`);
  if (isNaN(d)) return date;
  return new Intl.DateTimeFormat(loc(lang), { timeZone: 'UTC', ...opts }).format(d);
};
export const FULL = { year: 'numeric', month: 'long', day: 'numeric' };
export const WEEKDAY = { weekday: 'long' };
export const HEADER = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };

export const fmtTime = (time, lang) => {
  if (!time) return '';
  const d = new Date(`1970-01-01T${time}:00Z`);
  if (isNaN(d)) return time;
  return new Intl.DateTimeFormat(loc(lang), { timeZone: 'UTC', hour: 'numeric', minute: '2-digit', hour12: true }).format(d);
};

/** Only allow http(s) links coming from editable content. */
export const safeUrl = (u) => (/^https?:\/\//i.test(String(u || '').trim()) ? String(u).trim() : '');

/** Group events by date (sorted) and by time within the date. */
export const groupByDate = (events = []) => {
  const sorted = [...events].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  const groups = [];
  sorted.forEach((e) => {
    let g = groups.find((x) => x.date === e.date);
    if (!g) groups.push((g = { date: e.date, items: [] }));
    g.items.push(e);
  });
  return groups;
};

export const mapEmbedSrc = (venue, lang) => {
  const e = safeUrl(venue.mapsEmbed);
  if (e && /^https:\/\/(www\.google\.com|maps\.google\.com)\/maps/.test(e)) return e;
  const q = `${tr(venue.name, 'en')} ${tr(venue.address, 'en')}`.trim();
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&hl=${lang}&z=15&output=embed`;
};
export const mapOpenLink = (venue) =>
  safeUrl(venue.mapsLink) || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${tr(venue.name, 'en')} ${tr(venue.address, 'en')}`)}`;

const cleanEventAddr = (e) =>
  tr(e?.location, 'en')
    .replace(/^at\s+(?:the\s+)?(?:bride|groom)'?s\s+house[,:\s-]*/i, '')
    .trim();

export const hasEventMap = (e) => {
  if (safeUrl(e?.mapsLink) || safeUrl(e?.mapsEmbed)) return true;
  const addr = cleanEventAddr(e);
  return Boolean(addr && (addr.includes(',') || /\d{5,}/.test(addr)));
};

export const eventMapEmbedSrc = (e, lang) => {
  const emb = safeUrl(e?.mapsEmbed);
  if (emb && /^https:\/\/(www\.google\.com|maps\.google\.com)\/maps/.test(emb)) return emb;
  const q = cleanEventAddr(e) || tr(e?.location, 'en');
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&hl=${lang}&z=15&output=embed`;
};

export const eventMapOpenLink = (e) => {
  const link = safeUrl(e?.mapsLink);
  if (link) return link;
  const q = cleanEventAddr(e) || tr(e?.location, 'en');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
};
