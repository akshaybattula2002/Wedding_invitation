import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../lib/api.js';
import { SiteProvider } from '../context/SiteContext.jsx';
import Public from '../Public.jsx';
import { DraftProvider, getValue, setIn } from './fields.jsx';
import { Account, Couple, Events, Info, Labels, Media, Messages, Rsvp, Theme, Wedding } from './tabs.jsx';

const TABS = [
  ['couple', '💑 Bride & Groom', Couple],
  ['wedding', '📅 Date & Venue', Wedding],
  ['messages', '✉️ Messages', Messages],
  ['events', '🕰️ Events', Events],
  ['info', '🏨 Dress, Travel, Stay, Gift', Info],
  ['media', '🖼️ Photos & Music', Media],
  ['theme', '🎨 Colours & Sections', Theme],
  ['labels', '🔤 Headings & Labels', Labels],
  ['rsvp', '📝 RSVP', Rsvp],
  ['account', '🔒 Account', Account],
];

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try { await api.admin.login(email, password); onLogin(); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };
  const input = 'w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm focus:border-amber-600 focus:outline-none focus:ring-1 focus:ring-amber-600';
  return (
    <div className="grid min-h-screen place-items-center bg-stone-100 p-4 font-sans" style={{ fontFamily: 'system-ui, sans-serif', fontSize: 16 }}>
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-7 shadow-lg">
        <h1 className="text-center text-xl font-semibold text-stone-800">Invitation Admin</h1>
        <input className={input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required />
        <input className={input} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button disabled={busy} className="w-full rounded-lg bg-amber-600 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  );
}

function Dashboard({ onLogout }) {
  const [saved, setSaved] = useState(null);
  const [draft, setDraft] = useState(null);
  const [tab, setTab] = useState('couple');
  const [msg, setMsg] = useState(null);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  const timer = useRef();

  useEffect(() => { api.admin.getContent().then((c) => { setSaved(c); setDraft(c); }).catch((e) => e.status === 401 && onLogout()); }, []);

  const toast = useCallback((text, error = false) => {
    setMsg({ text, error });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 4000);
  }, []);

  const dirty = useMemo(() => JSON.stringify(saved) !== JSON.stringify(draft), [saved, draft]);
  useEffect(() => {
    const h = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  const ctx = useMemo(() => ({ get: (p) => getValue(draft, p), set: (p, v) => setDraft((d) => setIn(d, p, v)), toast }), [draft, toast]);

  const save = async () => {
    setSaving(true);
    try { const c = await api.admin.saveContent(draft); setSaved(c); setDraft(c); toast('Saved! The public invitation is updated.'); }
    catch (e) { toast(e.message, true); if (e.status === 401) onLogout(); }
    finally { setSaving(false); }
  };
  const reset = async () => {
    if (!confirm('Reset EVERYTHING to the sample content? Uploaded photos are kept but no longer linked.')) return;
    const c = await api.admin.resetContent(); setSaved(c); setDraft(c); toast('Reset to defaults.');
  };
  const logout = async () => { await api.admin.logout(); onLogout(); };

  if (!draft) return <div className="p-8" style={{ fontFamily: 'system-ui' }}>Loading…</div>;
  const Active = TABS.find((t) => t[0] === tab)[2];

  return (
    <DraftProvider value={ctx}>
      <div className="min-h-screen bg-stone-100 text-stone-800" style={{ fontFamily: 'system-ui, sans-serif', fontSize: 16, lineHeight: 1.5 }}>
        <header className="sticky top-0 z-30 flex flex-wrap items-center gap-3 border-b bg-white px-4 py-3 shadow-sm">
          <h1 className="mr-auto text-lg font-semibold">💍 Invitation Admin</h1>
          {dirty && <span className="text-sm text-amber-700">Unsaved changes</span>}
          <button onClick={() => setPreview(true)} className="rounded-lg border px-3 py-1.5 text-sm hover:bg-stone-50">Live preview</button>
          <a href="/" target="_blank" rel="noreferrer" className="rounded-lg border px-3 py-1.5 text-sm hover:bg-stone-50">Open site ↗</a>
          <button onClick={save} disabled={!dirty || saving} className="rounded-lg bg-amber-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-50">{saving ? 'Saving…' : 'Save changes'}</button>
          <button onClick={logout} className="text-sm text-stone-500 underline">Sign out</button>
        </header>

        <div className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:flex-row">
          <nav className="flex gap-2 overflow-x-auto md:w-60 md:shrink-0 md:flex-col" aria-label="Sections">
            {TABS.map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm ${tab === k ? 'bg-amber-600 font-semibold text-white' : 'bg-white hover:bg-amber-50'}`}>{l}</button>
            ))}
            <button onClick={reset} className="mt-4 hidden rounded-lg px-3 py-2 text-left text-xs text-red-600 underline md:block">Reset to sample content</button>
          </nav>
          <main className="min-w-0 flex-1"><Active /></main>
        </div>

        {msg && <div role="status" className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-lg px-4 py-2.5 text-sm text-white shadow-lg ${msg.error ? 'bg-red-600' : 'bg-stone-800'}`}>{msg.text}</div>}

        {preview && (
          <div className="fixed inset-0 z-50 flex flex-col bg-black/60 p-3">
            <button onClick={() => setPreview(false)} className="mb-2 self-end rounded-lg bg-white px-4 py-1.5 text-sm font-semibold">Close preview ✕</button>
            <div className="mx-auto w-full max-w-[420px] flex-1 overflow-y-auto rounded-3xl bg-white shadow-2xl">
              {/* Unsaved draft rendered with the real components */}
              <SiteProvider previewContent={draft}><Public preview /></SiteProvider>
            </div>
          </div>
        )}
      </div>
    </DraftProvider>
  );
}

export default function AdminApp() {
  const [auth, setAuth] = useState('checking');
  useEffect(() => { document.title = 'Invitation Admin'; api.admin.me().then(() => setAuth('in')).catch(() => setAuth('out')); }, []);
  if (auth === 'checking') return <div className="p-8" style={{ fontFamily: 'system-ui' }}>Loading…</div>;
  if (auth === 'out') return <Login onLogin={() => setAuth('in')} />;
  return <Dashboard onLogout={() => setAuth('out')} />;
}
