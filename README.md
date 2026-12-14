# 💍 Wedding Invitation – editable, bilingual (English / తెలుగు)

Curtain-opening invitation website modelled on your screen recording, with a secure **Admin Dashboard** so every detail
(names, dates, venue, photos, music, colours, text in both languages) is edited without touching code.

**Stack:** React + Vite · Tailwind + custom CSS · Framer Motion · Node/Express · MongoDB (Mongoose) · Cloudinary · Google Maps embed

## Features
| Public site | Admin dashboard (`/admin`) |
|---|---|
| Red curtain + wax-seal "Tap to Open", music with mute button | Secure login (bcrypt + JWT in httpOnly cookie, rate-limited) |
| Navy cover with chandeliers/florals, names, parents | Edit bride/groom, parents, qualification, profession |
| Welcome message, **scratch-to-reveal** date card + confetti | Date, time, time-zone, venue, address, Google Maps links |
| Photo-gallery slideshow, live **countdown** (after-wedding message) | All messages & headings in English + Telugu |
| Program timeline, pre-wedding events (Haldi/Mehendi/Sangeet) | Add / remove / reorder events |
| Venue + embedded Google Map, Dress code, Transport, Stay, Gift | Dress code, transport, hotels, gift text |
| RSVP form (saved to MongoDB) | RSVP settings, live list, summary, **CSV export** |
| English ⇄ తెలుగు switch, WhatsApp share, print/PDF | Upload cover / gallery / dress-code photos & music |
| SEO + WhatsApp link preview (server-injected OG tags) | Colours, show/hide sections, **live preview** of unsaved changes |

## Quick start (local)
Requirements: Node 18+, MongoDB (local or free Atlas cluster).

```bash
cd wedding-invite
npm run install:all
cp server/.env.example server/.env      # then edit it (MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD, JWT_SECRET)
npm run dev
```
- Invitation: http://localhost:5173
- Admin: http://localhost:5173/admin (the account from `ADMIN_EMAIL` / `ADMIN_PASSWORD` is created on first start)

Without Cloudinary keys, uploads are stored in `server/uploads/` (fine for local use). **On hosts with ephemeral disks
(Render free, Heroku…) configure Cloudinary**, otherwise uploaded files disappear on redeploy.

## Production / deployment (single service)
```bash
npm run install:all
npm run build        # builds client/dist
NODE_ENV=production npm start
```
Express serves the API **and** the built React app, so one Node host is enough (Render, Railway, Fly.io, a VPS).
Set the variables from `server/.env.example`, with `NODE_ENV=production`, a 32+ char `JWT_SECRET`, `SITE_URL=https://your-domain`,
and Cloudinary keys. Put it behind HTTPS (the admin cookie is `secure` in production).

## Editing content
Log in at `/admin` → change anything → **Save changes**. The public site reads `/api/content` on every load, so changes
appear immediately. Every text field has English and Telugu boxes; if Telugu is empty the English text is shown.
The weekday is calculated from the date automatically.

Notes on the design: the reference merges "Scratch to Reveal" and the wedding date into one card, so the scratch card
reveals the date/day/time. Florals and chandeliers are drawn in SVG (the reference's photos are not reusable);
upload your own cover image in *Photos & Music* for a photographic background.

## Project structure
```
server/src
  index.js              Express app, security headers, SEO injection, static serving
  defaultContent.js     Placeholder content (bilingual) – merged under saved data
  models/               Content.js (singleton), Rsvp.js, Admin.js
  routes/public.js      GET /api/content, POST /api/rsvp
  routes/admin.js       auth, content CRUD, uploads, RSVP list/CSV/delete
  middleware/auth.js    JWT cookie auth
  utils/                merge.js (safe deep merge), storage.js (Cloudinary / local)
client/src
  Public.jsx            Page composition      App.jsx  Routes (/ and /admin)
  components/           Envelope, Cover, ScratchCard, Confetti, Sections, Rsvp, Controls, Ornaments
  admin/                AdminApp, fields (form primitives), tabs
  context/SiteContext   Content fetch, language, theme CSS variables
  lib/                  api, i18n (built-in UI strings EN/TE), format (dates, countdown, maps)
```

## Database models
- **Content** `{ key:'main', data: Mixed }` – one document with every editable detail (structure = `defaultContent.js`).
- **Rsvp** `{ name, email, attending:'yes'|'no', guests, message, language, createdAt }`
- **Admin** `{ email, passwordHash }`

## API
| Method | Path | Auth | Purpose |
|---|---|---|---|
| GET | `/api/content` | – | Public invitation content |
| POST | `/api/rsvp` | – | Submit RSVP (validated, rate-limited, honeypot) |
| POST | `/api/admin/login` · `/logout` | – / ✔ | Sign in/out (httpOnly cookie) |
| GET | `/api/admin/me` | ✔ | Session check |
| POST | `/api/admin/password` | ✔ | Change password |
| GET/PUT | `/api/admin/content` | ✔ | Read / save all content |
| POST | `/api/admin/content/reset` | ✔ | Restore sample content |
| POST | `/api/admin/upload` | ✔ | Upload image/audio → URL (Cloudinary or disk) |
| GET | `/api/admin/rsvps` · `/rsvps.csv` | ✔ | RSVP list + summary / CSV |
| DELETE | `/api/admin/rsvps/:id` | ✔ | Delete an RSVP |

## Customising further
- **Fonts:** Great Vibes / Italianno / Cormorant Garamond / Playfair Display (English); Tiro Telugu + Noto Serif Telugu (Telugu) – see `index.html` and `index.css`.
- **Add a language:** add a key to `UI` in `lib/i18n.js`, to `defaultContent.js`, and a switch option in `Controls.jsx`.
- **Google Maps:** works without an API key via the embed URL; paste a custom embed link in the admin for an exact pin.
- **Music:** browsers block autoplay, so music starts on the "Tap to Open" tap (a user gesture).

## Security notes
helmet + CSP, bcrypt (cost 12), JWT in httpOnly/sameSite cookie, login & RSVP rate limits, upload MIME allow-list with
size cap, prototype-pollution-safe merge, CSV formula-injection guard, http(s)-only links from editable content.
