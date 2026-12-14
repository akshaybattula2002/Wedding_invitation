import { useState } from 'react';
import { api } from '../lib/api.js';
import { useSite } from '../context/SiteContext.jsx';
import { Reveal, Section, SectionTitle, IconMail } from './Ornaments.jsx';

const empty = { name: '', email: '', attending: '', guests: 1, message: '', website: '' };

export default function Rsvp() {
  const { content, lang, ui, t } = useSite();
  const cfg = content.rsvp;
  const [form, setForm] = useState(empty);
  const [state, setState] = useState({ busy: false, done: false, error: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const closed = !cfg.enabled || (cfg.deadline && new Date() > new Date(`${cfg.deadline}T23:59:59${content.wedding.utcOffset}`));
  const max = Math.min(Number(cfg.maxGuests) || 10, 50);

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, done: false, error: '' });
    try {
      await api.rsvp({ ...form, guests: form.attending === 'no' ? 0 : Number(form.guests), language: lang });
      setState({ busy: false, done: true, error: '' });
      setForm(empty);
    } catch (err) {
      setState({ busy: false, done: false, error: err.message });
    }
  };

  return (
    <Section id="rsvp">
      <Reveal>
        <SectionTitle icon={<IconMail />}>{ui('rsvp')}</SectionTitle>
        {t(cfg.intro) && <p className="-mt-3 mb-6 text-center font-body italic text-ink/75">{t(cfg.intro)}</p>}

        {closed ? (
          <p className="text-center font-body text-lg italic">{ui('rsvpClosed')}</p>
        ) : state.done ? (
          <p role="status" className="rounded-xl bg-[#fffdf8] p-6 text-center font-display text-gold shadow">{ui('thanksRsvp')}</p>
        ) : (
          <form onSubmit={submit} className="space-y-4" noValidate>
            <div className="hidden" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></div>
            <label className="block">
              <span className="mb-1 block font-display text-sm text-gold">{ui('yourName')} *</span>
              <input className="field" required maxLength={100} placeholder={ui('yourNamePh')} value={form.name} onChange={set('name')} autoComplete="name" />
            </label>
            {cfg.askEmail && (
              <label className="block">
                <span className="mb-1 block font-display text-sm text-gold">{ui('email')} *</span>
                <input className="field" type="email" required maxLength={160} value={form.email} onChange={set('email')} autoComplete="email" />
              </label>
            )}
            <label className="block">
              <span className="mb-1 block font-display text-sm text-gold">{ui('attending')} *</span>
              <select className="field" required value={form.attending} onChange={set('attending')}>
                <option value="">{ui('select')}</option>
                <option value="yes">{ui('yes')}</option>
                <option value="no">{ui('no')}</option>
              </select>
            </label>
            {form.attending === 'yes' && (
              <label className="block">
                <span className="mb-1 block font-display text-sm text-gold">{ui('guests')}</span>
                <select className="field" value={form.guests} onChange={set('guests')}>
                  {Array.from({ length: max }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}
                </select>
              </label>
            )}
            <label className="block">
              <span className="mb-1 block font-display text-sm text-gold">{ui('message')}</span>
              <textarea className="field min-h-28" maxLength={1000} placeholder={ui('messagePh')} value={form.message} onChange={set('message')} />
            </label>
            {state.error && <p role="alert" className="text-center text-sm text-red-700">{state.error}</p>}
            <button className="btn-gold w-full" disabled={state.busy}>{state.busy ? ui('sending') : ui('send')}</button>
          </form>
        )}
      </Reveal>
    </Section>
  );
}
