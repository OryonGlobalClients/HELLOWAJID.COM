export const SIMILIPAL_RATE_CHART = [
  { nos: 2, label: '2 Nos', p1n2d: '₹7,000', p2n3d: '₹11,000', p3n4d: '₹16,000' },
  { nos: 4, label: '4 Nos', p1n2d: '₹5,500', p2n3d: '₹9,000', p3n4d: '₹13,000' },
  { nos: 6, label: '6 Nos', p1n2d: '₹5,000', p2n3d: '₹8,500', p3n4d: '₹12,000' },
  { nos: 8, label: '8 Nos', p1n2d: '₹4,500', p2n3d: '₹8,000', p3n4d: '₹11,500' },
  { nos: 10, label: '10 Nos', p1n2d: '₹5,000', p2n3d: '₹8,500', p3n4d: '₹12,500' },
  { nos: 12, label: '12 Nos', p1n2d: '₹5,000', p2n3d: '₹8,500', p3n4d: '₹12,000' },
  { nos: 14, label: '14 Nos', p1n2d: '₹4,500', p2n3d: '₹8,000', p3n4d: '₹11,500' },
  { nos: 16, label: '16 Nos', p1n2d: '₹4,500', p2n3d: '₹8,000', p3n4d: '₹11,500' },
];

export const TOUR_OPERATOR_INFO = {
  company: 'HELLO TOUR & TRAVELS',
  destination: 'SIMILIPAL TIGER RESERVE',
  contacts: ['9437266828', '8018868898'],
  email: 'wajidhossain828@gmail.com',
  gstNote: 'PLUS 5 % GST',
  extraPersonNote: 'Extra 1 Person – 2000/-',
  guideNote: 'Guide Charges Extra',
  nosNote: 'NOS refers to number of persons',
};

export const PACKAGES = [
  {
    id: 'similipal-1n2d',
    title: 'Similipal Tiger Reserve Tour (2 Days 1 Night)',
    duration: '2 Days / 1 Night',
    durationKey: '1n2d',
    badge: 'Popular Weekend Trip',
    price: '₹7,000',
    maxPrice: '₹7,000',
    perPerson: 'per head for 2 people • more packages inside (+ 5% GST)',
    image: '/images/destinations/similipal.jpg',
    description: 'An exhilarating introduction to Similipal National Park. Experience dense sal forests, Barehipani, Joranda & Uski waterfalls, wildlife sightings, and eco-cottage stay inside the biosphere.',
    rates: [
      { persons: 2, price: '₹7,000' },
      { persons: 4, price: '₹5,500' },
      { persons: 6, price: '₹5,000' },
      { persons: 8, price: '₹4,500' },
      { persons: 10, price: '₹5,000' },
      { persons: 12, price: '₹5,000' },
      { persons: 14, price: '₹4,500' },
      { persons: 16, price: '₹4,500' }
    ],
    highlights: [
      'Barehipani (1,309 ft), Joranda (594 ft) & Uski waterfalls',
      'Forest eco-cottage stay inside biosphere sanctuary',
      'All meals featuring authentic tribal Odia cuisine'
    ],
    itinerary: [
      { day: 'Day 1', plan: 'Entry from Pithabata/Jashipur gate, check-in to forest eco-cottage, afternoon jungle trail, visit Barehipani & Uski waterfalls.' },
      { day: 'Day 2', plan: 'Early morning birding walk, Joranda Falls viewpoint, Chahala salt-lick wildlife sighting, return departure.' }
    ]
  },
  {
    id: 'similipal-2n3d',
    title: 'Similipal Tiger Reserve Tour (3 Days 2 Nights)',
    duration: '3 Days / 2 Nights',
    durationKey: '2n3d',
    badge: 'Best Wildlife Safari',
    price: '₹11,000',
    maxPrice: '₹11,000',
    perPerson: 'per head for 2 people • more packages inside (+ 5% GST)',
    image: '/images/destinations/royal-bengal-tiger.jpg',
    description: 'The definitive deep-forest expedition covering Similipal’s core trails, tiger territory, orchid sanctuaries, pine valleys, and Barehipani, Joranda & Uski waterfalls.',
    rates: [
      { persons: 2, price: '₹11,000' },
      { persons: 4, price: '₹9,000' },
      { persons: 6, price: '₹8,500' },
      { persons: 8, price: '₹8,000' },
      { persons: 10, price: '₹8,500' },
      { persons: 12, price: '₹8,500' },
      { persons: 14, price: '₹8,000' },
      { persons: 16, price: '₹8,000' }
    ],
    highlights: [
      'Barehipani (1,309 ft), Joranda (594 ft) & Uski waterfalls',
      'Exclusive sunrise visit at Chahala meadow & observation tower',
      'Visit to Gurguria orchidarium, herbal garden & pine valley',
      'Night stargazing amidst untouched sal canopies',
      'Private bonfire & authentic Odia tribal cuisine'
    ],
    itinerary: [
      { day: 'Day 1', plan: 'Arrival in Baripada/Jashipur, transfer to Jamuani/Gurguria eco-resort, sunset nature trail walk, tribal dinner.' },
      { day: 'Day 2', plan: 'Full day exploration: Chahala wildlife post, Barehipani, Joranda & Uski waterfalls, campfire evening.' },
      { day: 'Day 3', plan: 'Morning visit to Gurguria pine forest & orchidarium with 90+ orchid species, souvenir stop, return departure.' }
    ]
  },
  {
    id: 'similipal-3n4d',
    title: 'Similipal Tiger Reserve Tour (4 Days 3 Nights)',
    duration: '4 Days / 3 Nights',
    durationKey: '3n4d',
    badge: 'Complete Deep Wilderness',
    price: '₹16,000',
    maxPrice: '₹16,000',
    perPerson: 'per head for 2 people • more packages inside (+ 5% GST)',
    image: '/images/destinations/barehipani.jpg',
    description: 'Comprehensive 4-day grand circuit covering the entire Mayurbhanj biosphere reserve: Devasthali grasslands, Barehipani, Joranda & Uski waterfalls, Ramatirtha crocodile sanctuary, and remote tribal valleys.',
    rates: [
      { persons: 2, price: '₹16,000' },
      { persons: 4, price: '₹13,000' },
      { persons: 6, price: '₹12,000' },
      { persons: 8, price: '₹11,500' },
      { persons: 10, price: '₹12,500' },
      { persons: 12, price: '₹12,000' },
      { persons: 14, price: '₹11,500' },
      { persons: 16, price: '₹11,500' }
    ],
    highlights: [
      'Barehipani (1,309 ft), Joranda (594 ft) & Uski waterfalls',
      'Complete coverage of Chahala, Devasthali & Gurguria',
      'Visit to Ramatirtha Mugger Crocodile Sanctuary & Khairi riverbank',
      'Stargazing in pristine zero-light-pollution forest canopy',
      '3 Nights eco-camp stay at Jamuani, Barehipani or Gurguria with all meals'
    ],
    itinerary: [
      { day: 'Day 1', plan: 'Arrival and entry into Similipal. Check-in to forest cottage, afternoon acclimatization nature walk along river bed.' },
      { day: 'Day 2', plan: 'Full-day core exploration: Chahala meadows, salt lick tiger tracking, and Barehipani & Uski cascading falls.' },
      { day: 'Day 3', plan: 'Explore Joranda Falls canyon gorge, Gurguria pine forest, orchidarium, and evening tribal folklore.' },
      { day: 'Day 4', plan: 'Morning wildlife drive, visit Ramatirtha crocodile breeding project, departure with unforgettable memories.' }
    ]
  },
  {
    id: 'similipal-day-safari',
    title: 'Similipal Day Safari (7 - 8 Hours)',
    duration: '7 - 8 Hours',
    durationKey: 'day-safari',
    badge: 'Day Safari',
    price: '₹7,500',
    maxPrice: '₹7,500',
    perPerson: 'for 6–7 persons (Vehicle & Guide Included • Lunch Excluded)',
    image: '/images/destinations/chahala.jpg',
    description: 'A 7 to 8 hour guided Similipal Day Safari for 6 to 7 persons in a Bolero or Scorpio. Explore Maha Sala, Champa Brukhya, Uski, Barehipani & Joranda waterfalls along with Similipal flora, fauna, and tribal heritage.',
    rates: [],
    highlights: [
      '6–7 persons • Vehicle may vary (Bolero or Scorpio)',
      'Maha Sala, Champa Brukhya & Uski, Barehipani & Joranda waterfalls',
      'Similipal flora, fauna & tribal heritage exploration',
      'Includes vehicle permission & guide charges',
      'Lunch excluded'
    ],
    itinerary: [
      { day: 'Morning', plan: 'Boarding in Bolero or Scorpio (6–7 persons), vehicle permission clearance, and entry into Similipal.' },
      { day: 'Midday', plan: 'Explore Maha Sala, Champa Brukhya, Uski Waterfall, Barehipani (1,309 ft) & Joranda (594 ft) waterfalls along with Similipal flora, fauna & tribal life (lunch excluded).' },
      { day: 'Evening', plan: 'Scenic return drive through sal canopies and tour completion after 7–8 hours.' }
    ]
  },
  {
    id: 'similipal-4x4-jungle-safari',
    title: '4x4 Jungle Safari & Tiger Spotting',
    duration: 'Core Jungle Drive',
    durationKey: '4x4-safari',
    badge: 'Tiger Zone Safari',
    price: '',
    maxPrice: '',
    perPerson: '',
    image: '/images/destinations/royal-bengal-tiger.jpg',
    description: 'Open-top 4x4 Gypsy expedition deep into Similipal’s core sal forest trails and Chahala salt-lick meadows for Royal Bengal Tiger & rare melanistic tiger spotting.',
    rates: [],
    highlights: [
      'Open-top 4x4 Gypsy drive into core tiger zone',
      'Royal Bengal & rare melanistic tiger spotting trails',
      'Chahala meadow & salt-lick wildlife observation tower',
      'Experienced native Mayurbhanj wildlife tracker guide'
    ],
    itinerary: [
      { day: 'Entry', plan: 'Board open-top 4x4 Gypsy with forest entry clearance and native wildlife tracker guide.' },
      { day: 'Core Zone', plan: 'Navigate deep sal forest corridors, waterholes, and Chahala salt-lick for tiger and wildlife spotting.' },
      { day: 'Return', plan: 'Scenic exit drive through the reserve with wildlife photography stops.' }
    ]
  }
];
