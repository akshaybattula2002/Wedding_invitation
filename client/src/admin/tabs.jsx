import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { UI } from '../lib/i18n.js';
import { Bi, Card, Check, Color, List, Text, Upload, useDraft } from './fields.jsx';

const Person = ({ p, who }) => (
  <Card title={who}>
    <Bi path={`${p}.name`} label="Name" />
    <Bi path={`${p}.father`} label="Father's name" />
    <Bi path={`${p}.mother`} label="Mother's name" />
    <Bi path={`${p}.qualification`} label="Qualification (optional)" />
    <Bi path={`${p}.profession`} label="Profession (optional)" />
  </Card>
);

export const Couple = () => (
  <>
    <Person p="couple.bride" who="Bride" />
    <Person p="couple.groom" who="Groom" />
  </>
);

export const Wedding = () => (
  <>
    <Card title="Date & time" hint="The countdown, the scratch card and the day of the week are all calculated from these.">
      <div className="grid gap-4 sm:grid-cols-3">
        <Text path="wedding.date" label="Wedding date" type="date" />
        <Text path="wedding.time" label="Wedding time" type="time" />
        <Text path="wedding.utcOffset" label="Time zone offset" placeholder="+05:30" help="India = +05:30" />
      </div>
      <Bi path="wedding.invitedText" label="Text above the date" />
    </Card>
    <Card title="Venue" hint="The map is built automatically from the venue name and address, or paste your own links.">
      <Bi path="venue.name" label="Venue name" />
      <Bi path="venue.address" label="Complete address" multiline />
      <Text path="venue.mapsLink" label="Google Maps link (for the “View on Google Maps” button)" placeholder="https://maps.app.goo.gl/…" />
      <Text path="venue.mapsEmbed" label="Google Maps embed URL (optional)" placeholder="https://www.google.com/maps/embed?pb=…" help="Google Maps → Share → Embed a map → copy the src=… value." />
    </Card>
  </>
);

export const Messages = () => (
  <Card title="Messages">
    <Bi path="messages.invitation" label="Invitation message (top of the cover)" multiline />
    <Bi path="messages.welcome" label="Welcome message from the families" multiline />
    <Bi path="messages.afterWedding" label="Message shown after the wedding date (replaces the countdown)" multiline />
    <Bi path="messages.closing" label="Closing line" multiline />
    <Bi path="messages.closingThanks" label="Thank-you message" multiline />
    <Bi path="meta.title" label="Browser / WhatsApp title" />
    <Bi path="meta.description" label="Search & link-preview description" multiline />
    <Bi path="meta.shareMessage" label="WhatsApp share message" multiline />
  </Card>
);

const EventRow = (p) => (
  <>
    <div className="grid gap-4 sm:grid-cols-2">
      <Text path={`${p}.date`} label="Date" type="date" />
      <Text path={`${p}.time`} label="Time" type="time" />
    </div>
    <Bi path={`${p}.title`} label="Title" />
    <Bi path={`${p}.description`} label="Description" multiline />
    <Bi path={`${p}.location`} label="Location (optional)" />
  </>
);
const blankEvent = { date: '', time: '', title: { en: '', te: '' }, description: { en: '', te: '' }, location: { en: '', te: '' } };

export const Events = () => (
  <>
    <Card title="Wedding day programme" hint="Guest arrival, ceremony, reception… Events are grouped by date automatically.">
      <List path="events.program" title="Event" addLabel="Add event" newItem={blankEvent} render={EventRow} />
    </Card>
    <Card title="Pre-wedding events" hint="Haldi, Mehendi, Sangeet and others.">
      <List path="events.prewedding" title="Event" addLabel="Add pre-wedding event" newItem={blankEvent} render={EventRow} />
    </Card>
  </>
);

export const Info = () => (
  <>
    <Card title="Dress code">
      <Bi path="dressCode.men.description" label="Men – description" multiline />
      <Upload path="dressCode.men.image" label="Men – photo (optional)" />
      <Bi path="dressCode.women.description" label="Women – description" multiline />
      <Upload path="dressCode.women.image" label="Women – photo (optional)" />
    </Card>
    <Card title="Transportation">
      <Bi path="transport.description" label="Information" multiline />
      <Bi path="transport.pickup" label="Pickup details" />
      <Bi path="transport.drop" label="Drop details" />
    </Card>
    <Card title="Accommodation">
      <Bi path="accommodation.description" label="Introduction" multiline />
      <List path="accommodation.hotels" title="Hotel" addLabel="Add hotel"
        newItem={{ name: { en: '', te: '' }, details: { en: '', te: '' }, contact: '', link: '' }}
        render={(p) => (
          <>
            <Bi path={`${p}.name`} label="Hotel name" />
            <Bi path={`${p}.details`} label="Booking details" multiline />
            <div className="grid gap-4 sm:grid-cols-2">
              <Text path={`${p}.contact`} label="Contact phone" placeholder="+91 …" />
              <Text path={`${p}.link`} label="Booking link (optional)" placeholder="https://…" />
            </div>
          </>
        )} />
    </Card>
    <Card title="Gift section">
      <Bi path="gift.message" label="Gift message" multiline />
    </Card>
  </>
);

export const Media = () => (
  <>
    <Card title="Cover & sharing images">
      <Upload path="media.coverImage" label="Cover background image (full-screen first page, portrait works best)" />
      <Upload path="media.ogImage" label="WhatsApp / social preview image" />
    </Card>
    <Card title="Gallery photos" hint="Bride & groom photographs shown in the slideshow.">
      <List path="media.gallery" title="Photo" addLabel="Add photo" newItem={{ url: '', caption: { en: '', te: '' } }}
        render={(p) => (<><Upload path={`${p}.url`} label="Photo" compact /><Bi path={`${p}.caption`} label="Caption (optional)" /></>)} />
    </Card>
    <Card title="Background music" hint="MP3 / M4A up to 15 MB. Starts when guests tap “Open”; they can mute it anytime.">
      <Upload path="media.music.url" label="Music file" kind="audio" />
      <Check path="media.music.autoplay" label="Start playing automatically after the envelope opens" />
    </Card>
  </>
);

export const Theme = () => (
  <>
    <Card title="Colours" hint="Changes apply to the whole invitation.">
      <div className="grid gap-4 sm:grid-cols-2">
        <Color path="theme.gold" label="Gold (headings & accents)" />
        <Color path="theme.goldLight" label="Light gold" />
        <Color path="theme.burgundy" label="Burgundy (curtain / theme colour)" />
        <Color path="theme.navy" label="Navy (cover)" />
        <Color path="theme.cream" label="Cream (page background)" />
        <Color path="theme.creamDeep" label="Deep cream (alternate sections)" />
        <Color path="theme.ink" label="Text colour" />
      </div>
    </Card>
    <Card title="Show / hide sections">
      <div className="grid gap-3 sm:grid-cols-2">
        {Object.keys(UI_SECTIONS).map((k) => <Check key={k} path={`sections.${k}`} label={UI_SECTIONS[k]} />)}
      </div>
    </Card>
  </>
);
const UI_SECTIONS = {
  welcome: 'Welcome message', scratch: 'Scratch to reveal / date', gallery: 'Photo gallery', countdown: 'Countdown',
  timeline: 'Program timeline', venue: 'Venue & map', dressCode: 'Dress code', prewedding: 'Pre-wedding events',
  transport: 'Transportation', accommodation: 'Accommodation', gift: 'Gift', rsvp: 'RSVP form',
};

export const Labels = () => (
  <Card title="Headings & button labels" hint="Leave blank to use the built-in wording. Fill in to override it in either language.">
    {Object.keys(UI).filter((k) => !['loading', 'mute', 'unmute'].includes(k)).map((k) => (
      <Bi key={k} path={`headings.${k}`} label={k} placeholderEn={UI[k].en} placeholderTe={UI[k].te} />
    ))}
  </Card>
);

export function Rsvp() {
  const { toast } = useDraft();
  const [data, setData] = useState(null);
  const load = () => api.admin.rsvps().then(setData).catch((e) => toast(e.message, true));
  useEffect(() => { load(); }, []);
  const del = async (id) => {
    if (!confirm('Delete this response?')) return;
    await api.admin.deleteRsvp(id);
    load();
  };
  return (
    <>
      <Card title="RSVP settings">
        <Check path="rsvp.enabled" label="Accept RSVPs" />
        <Check path="rsvp.askEmail" label="Require guests to enter an email address" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Text path="rsvp.deadline" label="Deadline (optional)" type="date" />
          <Text path="rsvp.maxGuests" label="Max guests per response" type="number" />
        </div>
        <Bi path="rsvp.intro" label="Intro text above the form" multiline />
      </Card>
      <Card title="Responses">
        {!data ? <p className="text-sm text-stone-500">Loading…</p> : (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[['Responses', data.summary.responses], ['Attending', data.summary.attending], ['Declined', data.summary.declined], ['Total guests', data.summary.totalGuests]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-amber-50 p-3 text-center"><div className="text-2xl font-bold text-amber-800">{v}</div><div className="text-xs text-stone-500">{k}</div></div>
              ))}
            </div>
            <div className="flex gap-3">
              <a className="rounded-lg border border-amber-600 px-3 py-1.5 text-sm font-medium text-amber-700 hover:bg-amber-50" href="/api/admin/rsvps.csv">Download CSV</a>
              <button className="text-sm underline" onClick={load}>Refresh</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs uppercase text-stone-500"><tr><th className="p-2">Name</th><th className="p-2">Attending</th><th className="p-2">Guests</th><th className="p-2">Email</th><th className="p-2">Message</th><th className="p-2">Date</th><th /></tr></thead>
                <tbody>
                  {data.items.map((r) => (
                    <tr key={r._id} className="border-t align-top">
                      <td className="p-2 font-medium">{r.name}</td>
                      <td className="p-2">{r.attending === 'yes' ? '✅ Yes' : '❌ No'}</td>
                      <td className="p-2">{r.guests}</td>
                      <td className="p-2">{r.email}</td>
                      <td className="max-w-xs p-2 text-stone-600">{r.message}</td>
                      <td className="whitespace-nowrap p-2 text-stone-500">{new Date(r.createdAt).toLocaleDateString()}</td>
                      <td className="p-2"><button className="text-red-600 underline" onClick={() => del(r._id)}>Delete</button></td>
                    </tr>
                  ))}
                  {!data.items.length && <tr><td colSpan={7} className="p-4 text-center text-stone-400">No responses yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </>
        )}
      </Card>
    </>
  );
}

export function Account() {
  const { toast } = useDraft();
  const [cur, setCur] = useState('');
  const [next, setNext] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try { await api.admin.password(cur, next); toast('Password changed.'); setCur(''); setNext(''); }
    catch (err) { toast(err.message, true); }
  };
  const input = 'w-full rounded-lg border border-stone-300 px-3 py-2 text-sm';
  return (
    <Card title="Change password" hint="Use at least 10 characters.">
      <form onSubmit={submit} className="space-y-3">
        <input className={input} type="password" placeholder="Current password" value={cur} onChange={(e) => setCur(e.target.value)} autoComplete="current-password" />
        <input className={input} type="password" placeholder="New password" value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" />
        <button className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700">Update password</button>
      </form>
    </Card>
  );
}
