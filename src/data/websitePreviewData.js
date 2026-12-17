export const WEBSITE_THEMES = [
  { id: 'purple', name: 'Purple', color: '#523df5' },
  { id: 'charcoal', name: 'Charcoal', color: '#030602' },
  { id: 'orange', name: 'Orange', color: '#ec5b2d' },
  { id: 'red', name: 'Red', color: '#d63f32' },
];

export const WEBSITE_FONTS = [
  { id: 'geist', name: 'Geist', family: "'Geist', sans-serif" },
  { id: 'figtree', name: 'Figtree', family: "'Figtree', sans-serif" },
  { id: 'dm-sans', name: 'DM Sans', family: "'DM Sans', sans-serif" },
  { id: 'urbanist', name: 'Urbanist', family: "'Urbanist', sans-serif" },
];

export const HIGHLIGHTS = ['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips'];

export const ANNOUNCEMENTS = [
  {
    badge: 'UPCOMING EVENT',
    title: 'Live Q&A: Building a Slow Morning Routine',
    date: 'Sun, Aug 24 · 7:00 PM',
    cta: 'Set Reminder',
  },
  {
    badge: 'NEW DROP',
    title: '21-Day Breathwork Audio Series',
    date: 'Fri, Aug 29 · 6:30 PM',
    cta: 'Set Reminder',
  },
  {
    badge: 'WORKSHOP',
    title: 'Mindful Mobility for Desk Workers',
    date: 'Wed, Sep 3 · 8:00 PM',
    cta: 'Set Reminder',
  },
];

export const SUBSCRIPTION_PLANS = [
  {
    id: 'community',
    name: 'Community',
    price: '₹199',
    interval: '/mo',
    description: 'Community posts & Lives',
  },
  {
    id: 'inner-circle',
    name: 'Inner Circle',
    price: '₹599',
    interval: '/mo',
    description: 'Everything + 1:1 access',
  },
];

export const FEED_POSTS = [
  {
    id: 'post-1',
    type: 'carousel',
    pinned: true,
    time: '1h ago',
    visibility: 'Public',
    caption: 'Sunday market haul + what’s in my studio bag this week',
    moreCount: '+3',
  },
  {
    id: 'post-2',
    type: 'text',
    time: '2h ago',
    visibility: 'Public',
    body: 'Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students’ bodies, rest is a practice not a reward, and the...',
    fullBody:
      'Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students’ bodies, rest is a practice not a reward, and the best cues come from listening to the room.',
  },
  {
    id: 'post-3',
    type: 'photo-3',
    time: '5h ago',
    visibility: 'Public',
    caption: 'Studio shoot',
  },
  {
    id: 'post-4',
    type: 'reel',
    time: '18h ago',
    visibility: 'Public',
    duration: '0:48',
    caption: 'Quick tip: reset your breath before a hard set',
  },
  {
    id: 'post-5',
    type: 'text-badge',
    time: '20h ago',
    badge: 'New Post',
    visibility: 'Public',
    caption: '“Zone 2 cardio this week — who’s in?”',
  },
  {
    id: 'post-6',
    type: 'video-ppv',
    time: '2 days ago',
    badge: 'PPV',
    visibility: 'Members Only',
    unlockLabel: 'Unlock · ₹99',
    duration: '0:32',
    ratio: '16:9',
    caption: 'Full studio walkthrough + gear list (members bonus cut)',
  },
  {
    id: 'post-7',
    type: 'poll',
    time: '2d ago',
    visibility: 'Public',
    options: [
      { id: 'hiit', label: 'HIIT', percent: 62 },
      { id: 'yoga', label: 'Yoga Flow', percent: 38 },
    ],
    caption: 'Which workout style should I cover next week?',
  },
  {
    id: 'post-8',
    type: 'photo-locked',
    time: '4 days ago',
    badge: 'Members',
    visibility: 'Members Only',
    unlockLabel: 'Unlock · ₹99',
    caption: 'Behind the scenes prepping for next month’s workshop',
  },
  {
    id: 'post-9',
    type: 'audio',
    time: '4d ago',
    visibility: 'Public',
    duration: '1:12',
    caption: 'Voice note: staying consistent when motivation dips',
  },
  {
    id: 'post-10',
    type: 'photo-single',
    time: '6d ago',
    visibility: 'Public',
    caption: 'Morning routine flatlay',
  },
];
