import { createContext, useContext, useRef, useState } from 'react';
import { api } from '../lib/api.js';

const Draft = createContext(null);
export const useDraft = () => useContext(Draft);
export const DraftProvider = Draft.Provider;

const getIn = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
export const setIn = (o, p, v) => {
  const [h, ...rest] = p.split('.');
  const copy = Array.isArray(o) ? [...o] : { ...o };
  copy[h] = rest.length ? setIn(o?.[h] ?? {}, rest.join('.'), v) : v;
  return copy;
};
export const getValue = getIn;

const base = 'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-600 focus:outline-none focus:ring-1 focus:ring-amber-600';
const label = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-500';

export function Card({ title, hint, children }) {
  return (
    <section className="mb-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      {title && <h3 className="mb-1 text-base font-semibold text-stone-800">{title}</h3>}
      {hint && <p className="mb-4 text-sm text-stone-500">{hint}</p>}
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function Text({ path, label: l, type = 'text', multiline, placeholder, help }) {
  const { get, set } = useDraft();
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <label className="block">
      <span className={label}>{l}</span>
      <Tag className={base + (multiline ? ' min-h-24' : '')} type={multiline ? undefined : type} value={get(path) ?? ''} placeholder={placeholder} onChange={(e) => set(path, e.target.value)} />
      {help && <span className="mt-1 block text-xs text-stone-400">{help}</span>}
    </label>
  );
}

/** English + Telugu side by side with one-click translation */
export function Bi({ path, label: l, multiline, placeholderEn, placeholderTe }) {
  const { get, set, toast } = useDraft();
  const [translating, setTranslating] = useState(false);
  const enVal = get(`${path}.en`) ?? '';
  const Tag = multiline ? 'textarea' : 'input';
  const cls = base + (multiline ? ' min-h-24' : '');

  const translateToTe = async () => {
    const q = String(enVal).trim();
    if (!q) return;
    setTranslating(true);
    try {
      const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=te&dt=t&q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error('Translation service unavailable');
      const data = await res.json();
      const te = (data?.[0] || []).map((part) => part?.[0] || '').join('').trim();
      if (!te) throw new Error('Empty translation');
      set(`${path}.te`, te);
    } catch {
      toast('Could not auto-translate right now. You can type or paste Telugu manually.', true);
    } finally {
      setTranslating(false);
    }
  };

  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className={label + ' mb-0'}>{l}</span>
        {enVal.trim() && (
          <button
            type="button"
            onClick={translateToTe}
            disabled={translating}
            className="text-[11px] font-medium text-amber-700 underline underline-offset-2 hover:text-amber-900 disabled:opacity-50"
          >
            {translating ? 'Translating…' : 'Translate → తెలుగు'}
          </button>
        )}
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        <div>
          <Tag className={cls} value={enVal} placeholder={placeholderEn || 'English'} onChange={(e) => set(`${path}.en`, e.target.value)} />
          <span className="text-[11px] text-stone-400">English</span>
        </div>
        <div>
          <Tag className={cls} lang="te" value={get(`${path}.te`) ?? ''} placeholder={placeholderTe || 'తెలుగు'} onChange={(e) => set(`${path}.te`, e.target.value)} />
          <span className="text-[11px] text-stone-400">తెలుగు (Telugu)</span>
        </div>
      </div>
    </div>
  );
}

export function Check({ path, label: l }) {
  const { get, set } = useDraft();
  return (
    <label className="flex items-center gap-3 text-sm text-stone-700">
      <input type="checkbox" className="h-4 w-4 accent-amber-600" checked={Boolean(get(path))} onChange={(e) => set(path, e.target.checked)} />
      {l}
    </label>
  );
}

export function Color({ path, label: l }) {
  const { get, set } = useDraft();
  const v = get(path) || '#000000';
  return (
    <label className="flex items-center gap-3">
      <input type="color" className="h-10 w-14 cursor-pointer rounded border border-stone-300 bg-white p-1" value={/^#[0-9a-f]{6}$/i.test(v) ? v : '#000000'} onChange={(e) => set(path, e.target.value)} />
      <span className="text-sm text-stone-700">{l} <span className="text-stone-400">{v}</span></span>
    </label>
  );
}

/** Upload an image / audio file and store the returned URL at `path`. */
export function Upload({ path, label: l, kind = 'image', onUploaded, compact }) {
  const { get, set, toast } = useDraft();
  const ref = useRef();
  const [busy, setBusy] = useState(false);
  const url = path ? get(path) : '';

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    try {
      const res = await api.admin.upload(file);
      if (path) set(path, res.url);
      onUploaded?.(res.url);
      toast('Uploaded. Remember to press “Save changes”.');
    } catch (err) {
      toast(err.message, true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      {l && <span className={label}>{l}</span>}
      <div className="flex items-center gap-3">
        {kind === 'image' && url && <img src={url} alt="" className="h-16 w-16 rounded-lg border object-cover" />}
        {kind === 'audio' && url && <audio src={url} controls className="h-10 max-w-[14rem]" />}
        <input ref={ref} type="file" hidden accept={kind === 'image' ? 'image/jpeg,image/png,image/webp,image/gif,image/avif' : 'audio/*'} onChange={pick} />
        <button type="button" onClick={() => ref.current.click()} disabled={busy} className="rounded-lg border border-amber-600 px-3 py-1.5 text-sm font-medium text-amber-700 hover:bg-amber-50 disabled:opacity-50">
          {busy ? 'Uploading…' : url ? (compact ? 'Replace' : `Replace ${kind}`) : `Upload ${kind}`}
        </button>
        {path && url && <button type="button" onClick={() => set(path, '')} className="text-sm text-stone-500 underline">Remove</button>}
      </div>
      {path && (
        <input className={base + ' mt-2 text-xs'} placeholder="…or paste a URL" value={url || ''} onChange={(e) => set(path, e.target.value)} />
      )}
      {kind === 'audio' && /open\.spotify\.com|youtu\.be|youtube\.com/i.test(url || '') && (
        <p className="mt-1.5 text-xs text-amber-700">
          Spotify/YouTube webpage links cannot play as background audio. Upload an MP3/M4A file above or paste a direct audio file URL.
        </p>
      )}
    </div>
  );
}

/** Editable array: add / remove / reorder rows. */
export function List({ path, newItem, render, addLabel = 'Add item', title }) {
  const { get, set } = useDraft();
  const items = get(path) || [];
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    set(path, next);
  };
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={item.id || i} className="rounded-xl border border-stone-200 bg-stone-50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-stone-600">{title || 'Item'} {i + 1}</span>
            <div className="flex gap-1 text-sm">
              <button type="button" className="rounded border px-2 py-0.5 hover:bg-white" onClick={() => move(i, -1)} aria-label="Move up">↑</button>
              <button type="button" className="rounded border px-2 py-0.5 hover:bg-white" onClick={() => move(i, 1)} aria-label="Move down">↓</button>
              <button type="button" className="rounded border border-red-300 px-2 py-0.5 text-red-600 hover:bg-red-50" onClick={() => set(path, items.filter((_, k) => k !== i))}>Remove</button>
            </div>
          </div>
          <div className="space-y-4">{render(`${path}.${i}`, i)}</div>
        </div>
      ))}
      <button type="button" className="rounded-lg border border-dashed border-amber-600 px-4 py-2 text-sm font-medium text-amber-700 hover:bg-amber-50" onClick={() => set(path, [...items, { ...newItem, id: Math.random().toString(36).slice(2, 9) }])}>
        + {addLabel}
      </button>
    </div>
  );
}
