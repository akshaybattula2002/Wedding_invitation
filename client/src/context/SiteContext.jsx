import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../lib/api.js';
import staticContent from '../lib/staticContent.json';
import { tr } from '../lib/format.js';
import { UI } from '../lib/i18n.js';

const Ctx = createContext(null);
export const useSite = () => useContext(Ctx);

const THEME_VARS = {
  gold: '--gold', goldLight: '--gold-light', burgundy: '--burgundy', navy: '--navy',
  cream: '--cream', creamDeep: '--cream-deep', ink: '--ink',
};
const hexToRgb = (hex) => {
  let h = hex.slice(1);
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};
export const applyTheme = (theme = {}) => {
  const root = document.documentElement;
  Object.entries(THEME_VARS).forEach(([k, v]) => {
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(theme[k] || '')) {
      root.style.setProperty(v, theme[k]);
      root.style.setProperty(`${v}-rgb`, hexToRgb(theme[k]));
    }
  });
};

export function SiteProvider({ children, previewContent }) {
  const [content, setContent] = useState(previewContent || null);
  const [error, setError] = useState('');
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem('lang');
    return saved === 'te' || saved === 'en' ? saved : 'en';
  });

  useEffect(() => {
    if (previewContent) return;
    api.content()
      .then((d) => setContent(d && d.couple ? d : staticContent))
      .catch(() => setContent(staticContent));
  }, [previewContent]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
  }, [lang]);

  useEffect(() => {
    if (!content) return;
    applyTheme(content.theme);
    document.title = tr(content.meta.title, lang);
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); }
    m.content = tr(content.meta.description, lang);
  }, [content, lang]);

  const value = useMemo(() => {
    const ui = (key) => tr(content?.headings?.[key], lang) || tr(UI[key], lang);
    const t = (field) => tr(field, lang);
    return { content, error, lang, setLang: setLangState, ui, t };
  }, [content, error, lang]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
