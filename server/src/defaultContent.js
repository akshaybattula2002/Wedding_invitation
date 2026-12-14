// Default (placeholder) wedding content. Every text field is bilingual: { en, te }.
// Anything the admin saves is merged on top of this object.
const b = (en, te = '') => ({ en, te });

export const defaultContent = {
  meta: {
    title: b('Sneha & Arjun – Wedding Invitation', 'స్నేహ & అర్జున్ – వివాహ ఆహ్వానం'),
    description: b(
      'You are warmly invited to the wedding of Sneha & Arjun.',
      'స్నేహ & అర్జున్ వివాహ వేడుకకు మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము.'
    ),
    shareMessage: b(
      'You are warmly invited to the wedding of Sneha & Arjun 💛',
      'స్నేహ & అర్జున్ వివాహ వేడుకకు మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము 💛'
    ),
  },

  couple: {
    groom: {
      name: b('Arjun', 'అర్జున్'),
      father: b('Ramesh Reddy', 'రమేష్ రెడ్డి'),
      mother: b('Lakshmi Reddy', 'లక్ష్మి రెడ్డి'),
      qualification: b('M.Tech', 'ఎం.టెక్'),
      profession: b('Software Engineer', 'సాఫ్ట్‌వేర్ ఇంజనీర్'),
    },
    bride: {
      name: b('Sneha', 'స్నేహ'),
      father: b('Suresh Rao', 'సురేష్ రావు'),
      mother: b('Padma Rao', 'పద్మ రావు'),
      qualification: b('MBA', 'ఎంబీఏ'),
      profession: b('Advocate', 'న్యాయవాది'),
    },
  },

  wedding: {
    date: '2027-02-21', // YYYY-MM-DD
    time: '10:30', // 24h HH:mm
    utcOffset: '+05:30', // used for the countdown (India = +05:30)
    invitedText: b("You're Invited!", 'మీకు ఆహ్వానం!'),
  },

  messages: {
    invitation: b(
      'We are honored to welcome you to the wedding of',
      'మా వివాహ వేడుకకు మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము'
    ),
    welcome: b(
      'We are honored to welcome you to the wedding ceremony of Sneha & Arjun as they begin their journey together in love and happiness. We thank you for being part of this blessed occasion.',
      'స్నేహ & అర్జున్ ప్రేమ, ఆనందాలతో తమ జీవిత ప్రయాణాన్ని ప్రారంభిస్తున్న ఈ శుభ వివాహ వేడుకకు మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము. ఈ శుభ సందర్భంలో మీరు భాగమైనందుకు కృతజ్ఞతలు.'
    ),
    afterWedding: b(
      'We are now married! Thank you for your love and blessings.',
      'మేము ఇప్పుడు ఒక్కటయ్యాము! మీ ప్రేమకు, ఆశీర్వాదాలకు ధన్యవాదాలు.'
    ),
    closing: b("We can't wait to celebrate with you!", 'మీతో కలిసి ఈ వేడుక జరుపుకోవడానికి ఎదురుచూస్తున్నాము!'),
    closingThanks: b(
      'Your presence and blessings are the greatest gift to us.',
      'మీ రాక, మీ ఆశీర్వాదాలే మాకు గొప్ప కానుక.'
    ),
  },

  venue: {
    name: b('Grand Palace Convention', 'గ్రాండ్ ప్యాలెస్ కన్వెన్షన్'),
    address: b('Road No. 12, Banjara Hills, Hyderabad, Telangana 500034', 'రోడ్ నం. 12, బంజారా హిల్స్, హైదరాబాద్, తెలంగాణ 500034'),
    mapsLink: '', // paste a Google Maps share link (optional)
    mapsEmbed: '', // paste a Google Maps embed URL (optional) – otherwise built from the address
  },

  events: {
    program: [
      {
        id: 'p1', date: '2027-02-21', time: '09:30',
        title: b('Guest Arrival', 'అతిథుల రాక'),
        description: b('We warmly welcome you!', 'మిమ్మల్ని సాదరంగా స్వాగతిస్తున్నాము!'),
        location: b(''),
      },
      {
        id: 'p2', date: '2027-02-21', time: '10:30',
        title: b('Wedding Ceremony', 'వివాహ వేడుక'),
        description: b('Your gracious presence is requested at the ceremony.', 'వివాహ వేడుకకు మీ రాకను కోరుతున్నాము.'),
        location: b(''),
      },
      {
        id: 'p3', date: '2027-02-21', time: '19:30',
        title: b('Reception', 'రిసెప్షన్'),
        description: b('Join us for dinner and celebrations at 7:30 PM onwards.', 'రాత్రి 7:30 నుండి విందు, వేడుకలలో మాతో పాల్గొనండి.'),
        location: b(''),
      },
    ],
    prewedding: [
      { id: 'w1', date: '2027-02-19', time: '10:00', title: b('Haldi', 'హల్దీ'), description: b(''), location: b("At Bride's House", 'వధువు ఇంటి వద్ద') },
      { id: 'w2', date: '2027-02-19', time: '17:00', title: b('Mehendi', 'మెహందీ'), description: b(''), location: b("At Bride's House", 'వధువు ఇంటి వద్ద') },
      { id: 'w3', date: '2027-02-20', time: '19:00', title: b('Sangeet', 'సంగీత్'), description: b(''), location: b('At the Venue', 'వేదిక వద్ద') },
    ],
  },

  dressCode: {
    men: {
      description: b('Suit or traditional formal wear.', 'సూట్ లేదా సాంప్రదాయ వస్త్రధారణ.'),
      image: '',
    },
    women: {
      description: b('Elegant formal attire in pastel or jewel tones.', 'పాస్టెల్ లేదా రత్న వర్ణాలలో సొగసైన సాంప్రదాయ వస్త్రధారణ.'),
      image: '',
    },
  },

  transport: {
    description: b(
      'Shuttle service will be available from the city centre to the venue.',
      'నగర కేంద్రం నుండి వేదికకు షటిల్ సేవ అందుబాటులో ఉంటుంది.'
    ),
    pickup: b('Pickup: Central Station at 9:00 AM.', 'పికప్: సెంట్రల్ స్టేషన్ వద్ద ఉదయం 9:00కి.'),
    drop: b('Drop: Back to the city centre after the reception.', 'డ్రాప్: రిసెప్షన్ తర్వాత నగర కేంద్రానికి.'),
  },

  accommodation: {
    description: b(
      'Special rates are available for our guests. Please mention the wedding code when booking.',
      'మా అతిథుల కోసం ప్రత్యేక ధరలు అందుబాటులో ఉన్నాయి. బుక్ చేసేటప్పుడు వివాహ కోడ్ తెలియజేయండి.'
    ),
    hotels: [
      {
        id: 'h1',
        name: b('Hotel Royal Residency', 'హోటల్ రాయల్ రెసిడెన్సీ'),
        details: b('5 mins from the venue. Booking code: WEDDING2027', 'వేదికకు 5 నిమిషాల దూరం. బుకింగ్ కోడ్: WEDDING2027'),
        contact: '+91 90000 00000',
        link: '',
      },
    ],
  },

  gift: {
    message: b(
      'Your love, blessings, and presence are the greatest gifts we could ever ask for.',
      'మీ ప్రేమ, ఆశీర్వాదాలు, మీ రాక – ఇవే మాకు గొప్ప కానుకలు.'
    ),
  },

  rsvp: {
    enabled: true,
    deadline: '', // YYYY-MM-DD, empty = no deadline
    maxGuests: 10,
    askEmail: true,
    intro: b('Kindly let us know if you can join us.', 'మీరు హాజరు కాగలరో లేదో దయచేసి తెలియజేయండి.'),
  },

  media: {
    coverImage: '', // full-screen cover background (optional)
    ogImage: '', // image shown in WhatsApp / social previews
    gallery: [], // [{ url, caption }]
    music: { url: '', autoplay: true },
  },

  theme: {
    gold: '#b8892f',
    goldLight: '#e3c370',
    burgundy: '#7a0f14',
    navy: '#14172e',
    cream: '#f5f2eb',
    creamDeep: '#ece6d8',
    ink: '#2b2118',
  },

  headings: {}, // optional overrides for built-in headings/labels: { key: { en, te } }

  sections: {
    welcome: true, scratch: true, gallery: true, countdown: true, timeline: true,
    venue: true, dressCode: true, prewedding: true, transport: true,
    accommodation: true, gift: true, rsvp: true,
  },
};
