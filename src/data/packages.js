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
    title: 'Similipal Tiger Reserve Tour (1 Night 2 Days)',
    duration: '1 Night / 2 Days',
    durationKey: '1n2d',
    badge: 'Popular Weekend Trip',
    price: '₹4,500',
    maxPrice: '₹7,000',
    perPerson: 'per head onwards (+ 5% GST)',
    image: '/images/destinations/similipal.jpg',
    description: 'An exhilarating introduction to Similipal National Park. Experience dense sal forests, Barehipani twin falls, guided 4x4 wildlife safari, and eco-cottage stay inside the biosphere.',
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
      'Core forest open-top 4x4 Gypsy safari drive',
      'Barehipani (1,309 ft) & Joranda (594 ft) waterfalls',
      'Forest eco-cottage stay inside biosphere sanctuary',
      'All meals featuring authentic tribal Odia cuisine',
      'Forest entry permits & toll clearances managed'
    ],
    itinerary: [
      { day: 'Day 1', plan: 'Entry from Pithabata/Jashipur gate, check-in to forest eco-cottage, afternoon jungle tracking safari, visit Barehipani Waterfall.' },
      { day: 'Day 2', plan: 'Early morning birding walk, Joranda Falls viewpoint, Chahala salt-lick wildlife sighting, return departure.' }
    ]
  },
  {
    id: 'similipal-2n3d',
    title: 'Similipal Tiger Reserve Tour (2 Nights 3 Days)',
    duration: '2 Nights / 3 Days',
    durationKey: '2n3d',
    badge: 'Best Wildlife Safari',
    price: '₹8,000',
    maxPrice: '₹11,000',
    perPerson: 'per head onwards (+ 5% GST)',
    image: '/images/destinations/royal-bengal-tiger.jpg',
    description: 'The definitive deep-forest expedition covering Similipal’s core trails, tiger territory, orchid sanctuaries, pine valleys, and remote waterfalls.',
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
      'Two full-day 4x4 jungle tracking safaris in core tiger zone',
      'Exclusive sunrise safari at Chahala meadow & observation tower',
      'Visit to Gurguria orchidarium, herbal garden & pine valley',
      'Night stargazing amidst untouched sal canopies',
      'Private bonfire & authentic Odia tribal cuisine'
    ],
    itinerary: [
      { day: 'Day 1', plan: 'Arrival in Baripada/Jashipur, transfer to Jamuani/Gurguria eco-resort, sunset nature trail walk, tribal dinner.' },
      { day: 'Day 2', plan: 'Full day safari: Chahala wildlife post, Barehipani waterfalls, Joranda plunge pool viewpoint, campfire evening.' },
      { day: 'Day 3', plan: 'Morning visit to Gurguria pine forest & orchidarium with 90+ orchid species, souvenir stop, return departure.' }
    ]
  },
  {
    id: 'similipal-3n4d',
    title: 'Similipal Tiger Reserve Tour (3 Nights 4 Days)',
    duration: '3 Nights / 4 Days',
    durationKey: '3n4d',
    badge: 'Complete Deep Wilderness',
    price: '₹11,500',
    maxPrice: '₹16,000',
    perPerson: 'per head onwards (+ 5% GST)',
    image: '/images/destinations/barehipani.jpg',
    description: 'Comprehensive 4-day grand circuit covering the entire Mayurbhanj biosphere reserve: Devasthali grasslands, waterfalls, Ramatirtha crocodile sanctuary, and remote tribal valleys.',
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
      'Three extensive open 4x4 Gypsy jungle safaris across core zones',
      'Complete coverage of Barehipani, Joranda, Chahala & Devasthali',
      'Visit to Ramatirtha Mugger Crocodile Sanctuary & Khairi riverbank',
      'Stargazing in pristine zero-light-pollution forest canopy',
      '3 Nights eco-camp stay at Jamuani, Barehipani or Gurguria with all meals'
    ],
    itinerary: [
      { day: 'Day 1', plan: 'Arrival and entry into Similipal. Check-in to forest cottage, afternoon acclimatization nature walk along river bed.' },
      { day: 'Day 2', plan: 'Full-day core safari: Chahala meadows, salt lick tiger tracking, and Barehipani 399m cascading falls.' },
      { day: 'Day 3', plan: 'Explore Joranda Falls canyon gorge, Gurguria pine forest, orchidarium, and evening tribal folklore.' },
      { day: 'Day 4', plan: 'Morning wildlife drive, visit Ramatirtha crocodile breeding project, departure with unforgettable memories.' }
    ]
  }
];
