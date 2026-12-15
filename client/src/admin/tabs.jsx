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
    <Text path={`${p}.mapsLink`} label="Google Maps link (optional)" placeholder="https://maps.app.goo.gl/…" />
    <Text path={`${p}.mapsEmbed`} label="Google Maps embed URL (optional)" placeholder="https://www.google.com/maps/embed?…" help="Optional – otherwise built automatically from the location address" />
  </>
);
const blankEvent = { date: '', time: '', title: { en: '', te: '' }, description: { en: '', te: '' }, location: { en: '', te: '' }, mapsLink: '', mapsEmbed: '' };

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
  timeline: 'Wedding Celebrations', venue: 'Venue & map', prewedding: 'Pre-wedding events',
};

export const Labels = () => (
  <Card title="Headings & button labels" hint="Leave blank to use the built-in wording. Fill in to override it in either language.">
    {Object.keys(UI).filter((k) => !['loading', 'mute', 'unmute'].includes(k)).map((k) => (
      <Bi key={k} path={`headings.${k}`} label={k} placeholderEn={UI[k].en} placeholderTe={UI[k].te} />
    ))}
  </Card>
);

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
