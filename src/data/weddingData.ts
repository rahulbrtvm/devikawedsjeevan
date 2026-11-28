export interface WeddingEvent {
  id: string;
  title: string;
  titleMl?: string;
  dateStr: string;
  timeStr: string;
  muhurthamTime?: string;
  venueName: string;
  venueAddress: string;
  googleMapsUrl: string;
  description: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  titleMl?: string;
  description: string;
  tag?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  category: string;
}

export interface GuestBlessing {
  id: string;
  name: string;
  message: string;
  timestamp: string;
}

export const mandapWeddingData = {
  // Couple Info
  groomName: 'Jeevan',
  groomFullName: 'Jeevan Sarathi',
  groomNameMl: 'ജീവൻ സാരഥി',
  groomParents: 'Son of Sri. Suresh Sarathi (Retd. BSNL) & Smt. Bindu Suresh (Retd. Teacher)',
  groomParentsMl: 'ശ്രീ. സുരേഷ് സാരഥി (റിട്ട: BSNL) & ശ്രീമതി. ബിന്ദു സുരേഷ് (റിട്ട: അധ്യാപിക) എന്നിവരുടെ മകൻ',
  groomResidence: 'Sree Venkatesham, Kalakshethram Lane, Karoor, Pothencode',
  groomResidenceMl: 'ശ്രീ വെങ്കിടേശത്തിൽ, കലാക്ഷേത്രം ലെയിൻ, കരൂർ, പോത്തൻകോട്',

  brideName: 'Devika',
  brideFullName: 'Devika S. Nair',
  brideNameMl: 'ദേവിക. എസ്. നായർ',
  brideParents: 'Daughter of Sri. Satheesan Nair (Kavuviḷayil Satheesan) & Smt. Sreekala K',
  brideParentsMl: 'ശ്രീ. സതീശൻ നായർ (കാവുവിളയിൽ സതീശൻ) & ശ്രീമതി. ശ്രീകല. കെ എന്നിവരുടെ മകൾ',
  brideResidence: 'Cherukonathu Veedu (Sadaram), Ariyottukonam, Andoorkonam P.O.',
  brideResidenceMl: 'ചെറുകോണത്ത് വീട് (സാദരം), അരിയോട്ടുകോണം, അണ്ടൂർക്കോണം. പി.ഒ',

  // Contact phones from the letter
  contactPhones: ['+91 9447083201', '+91 9048084844'],

  // Auspicious Wedding Date & Timestamp
  weddingDate: 'December 12, 2026',
  weddingDateMl: '2026 ഡിസംബർ 12 (1202 വൃശ്ചികം 26)',
  dayOfWeek: 'Saturday',
  dayOfWeekMl: 'ശനിയാഴ്ച',
  weddingTimestamp: new Date('2026-12-12T12:05:00+05:30').getTime(),
  muhurthamTime: '12:05 PM – 12:45 PM',
  muhurthamTimeMl: 'പകൽ 12.05 നും 12.45 നും മധ്യേ',

  // Invitation text
  invitationNote: 'We joyfully invite you to celebrate the wedding ceremony of Devika & Jeevan',
  invitationNoteMl: 'ഞങ്ങളുടെ മകൾ ദേവികയും ജീവനും തമ്മിലുള്ള വിവാഹ മംഗള കർമ്മത്തിലേക്ക് താങ്കളെയും കുടുംബത്തെയും സാദരം ക്ഷണിക്കുന്നു.',

  // Groom & Bride Original Photos
  heroPhoto: '/couple-hero.jpg',
  groomPhoto: '/groom.jpg',
  bridePhoto: '/bride.jpg',

  // Main Ceremony
  ceremony: {
    id: 'ceremony',
    title: 'Sacred Wedding Ceremony (താലികെട്ട്)',
    titleMl: 'വിവാഹ ചടങ്ങ് (താലികെട്ട്)',
    dateStr: 'Saturday, December 12, 2026',
    timeStr: '9:00 AM',
    muhurthamTime: '12:05 PM – 12:45 PM',
    venueName: 'Rajashree Convention Centre',
    venueAddress: 'Ariyottukonam, Pothencode, Thiruvananthapuram, Kerala',
    googleMapsUrl: 'https://maps.google.com/?q=Rajashree+Convention+Centre+Pothencode+Thiruvananthapuram',
    description: 'The sacred muhurtham and wedding ceremony followed by a grand traditional Kerala feast.'
  } as WeddingEvent,

  // Pre-wedding Reception (from card bottom note)
  preWeddingReception: {
    id: 'pre-wedding',
    title: 'Bride’s Residence Pre-Wedding Reception',
    titleMl: 'വധൂഗൃഹത്തിലെ സ്വീകരണം',
    dateStr: 'Thursday, December 10, 2026',
    timeStr: '4:00 PM – 9:00 PM',
    venueName: 'Rajashree Convention Centre',
    venueAddress: 'Pothencode, Thiruvananthapuram',
    googleMapsUrl: 'https://maps.google.com/?q=Rajashree+Convention+Centre+Pothencode+Thiruvananthapuram',
    description: 'An evening of blessings, dinner and celebration prior to the wedding day. With compliments: Gowtham S. Nair.'
  } as WeddingEvent,

  // Order of events timeline
  timelineEvents: [
    {
      id: 't1',
      time: '09:00 AM',
      title: 'Guest Arrival & Sandalwood Welcome',
      titleMl: 'സ്വീകരണം & വിരുന്നുകാരുടെ വരവ്',
      description: 'Warm traditional welcome of guests with sandalwood paste, tender jasmine, and refreshments.',
      tag: 'Reception'
    },
    {
      id: 't2',
      time: '11:15 AM',
      title: 'Baraat & Groom Arrival',
      titleMl: 'വരന്റെ വരവ് & താലപ്പൊലി',
      description: 'Groom welcomed to the mandapam amidst traditional nadaswaram melodies and thalappoli.',
      tag: 'Auspicious'
    },
    {
      id: 't3',
      time: '12:05 PM – 12:45 PM',
      title: 'Auspicious Muhurtham & Thalikettu',
      titleMl: 'ശുഭ മുഹൂർത്തം & മംഗല്യസൂത്രധാരണം',
      description: 'Sacred tying of the mangalsutra, exchanging of bridal garlands, and parental blessings.',
      tag: 'Sacred Muhurtham'
    },
    {
      id: 't4',
      time: '01:00 PM onwards',
      title: 'Traditional Kerala Grand Sadhya',
      titleMl: 'വിഭവസമൃദ്ധമായ പരമ്പരാഗത സദ്യ',
      description: 'Elaborate authentic Kerala wedding feast served on plantain leaves with special payasams.',
      tag: 'Feast'
    },
    {
      id: 't5',
      time: '03:00 PM',
      title: 'Blessings & Send-off',
      titleMl: 'കൈമാറലും യാത്രയയപ്പും',
      description: 'Couple departs with joy, tears of happiness, and lifelong blessings from all elders.',
      tag: 'Blessings'
    }
  ] as TimelineEvent[],

  // ChungDoi signature dresscode section
  dresscode: {
    title: 'Dress Code & Palette',
    subtitle: 'We invite you to celebrate with us in traditional Indian or Kerala ethnic elegance.',
    colors: [
      { name: 'Kasavu Cream', hex: '#f6e3c1', desc: 'Traditional Kerala Kasavu' },
      { name: 'Royal Gold', hex: '#f2c06e', desc: 'Golden silks & zari' },
      { name: 'Royal Maroon', hex: '#8d1c18', desc: 'Festive silk sarees & kurtas' },
      { name: 'Deep Emerald', hex: '#17633d', desc: 'Ethnic festive shades' },
    ]
  },

  // High resolution sample gallery photos (user will replace later)
  galleryImages: [
    {
      id: 'g1',
      url: '/couple-hero.jpg',
      caption: 'Devika & Jeevan — Traditional Illustrated Portrait',
      category: 'Portrait'
    },
    {
      id: 'g2',
      url: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&q=80&w=1200',
      caption: 'Bridal Elegance in Traditional Silk',
      category: 'Bride'
    },
    {
      id: 'g3',
      url: 'https://images.unsplash.com/photo-1607346256330-dee7af15f7c5?auto=format&fit=crop&q=80&w=1200',
      caption: 'Groom in Festive Golden Attire',
      category: 'Groom'
    },
    {
      id: 'g4',
      url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1200',
      caption: 'The Sacred Diya at the Mandap',
      category: 'Tradition'
    },
    {
      id: 'g5',
      url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
      caption: 'Joyous Ring Ceremony Moments',
      category: 'Moments'
    },
    {
      id: 'g6',
      url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200',
      caption: 'Walking Hand in Hand into Forever',
      category: 'Couple'
    }
  ] as GalleryPhoto[],

  // Initial guest blessings for the live wall
  initialBlessings: [
    {
      id: 'b1',
      name: 'Unnikrishnan & Family',
      message: 'May God bless Devika and Jeevan with lifelong joy, health, and endless love!',
      timestamp: 'Just now'
    },
    {
      id: 'b2',
      name: 'Anjali & Ramesh',
      message: 'Heartiest congratulations! Looking forward to celebrating this beautiful day with you both.',
      timestamp: '2 hours ago'
    },
    {
      id: 'b3',
      name: 'Dr. Radhakrishnan',
      message: 'സർവ്വമംഗളങ്ങളും ഐശ്വര്യവും നേരുന്നു. വധൂവരന്മാർക്ക് ഹൃദയം നിറഞ്ഞ ആശംസകൾ.',
      timestamp: 'Yesterday'
    }
  ] as GuestBlessing[],

  // Audio track (traditional soothing Indian wedding instrumental)
  music: {
    title: 'Auspicious Indian Wedding Shehnai & Sitar',
    url: 'https://assets.mixkit.co/music/preview/mixkit-serene-view-443.mp3'
  }
};
