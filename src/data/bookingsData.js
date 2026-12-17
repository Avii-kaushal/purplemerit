import avatarPriya from '../assets/images/avatar-priya.png';
import avatarRohan from '../assets/images/avatar-rohan.png';
import avatarKabir from '../assets/images/avatar-kabir.png';
import avatarAnanya from '../assets/images/avatar-ananya.png';

export const INITIAL_CALL_REQUESTS = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    initial: 'P',
    avatar: avatarPriya,
    handle: '@priya.wellness',
    tag: 'First-time booking',
    fanSince: 'Fan since Aug 2026',
    callType: 'Video',
    callLabel: 'Video · 30 min',
    fullCallLabel: 'Video call · 30 min',
    price: '₹1,500',
    priceValue: 1500,
    respondIn: 'Respond in 22h',
    whenShort: 'Thu, Oct 8 · 4:00 – 4:30 PM',
    whenFull: 'Thu, Oct 8 · 4:00 – 4:30 PM IST',
    whenCompact: 'Thu, Oct 8 · 4:00 PM · Video · 30 min · ₹1,500',
    conflictNote: '1 other request for this time · the first one you accept gets the slot',
    conflictFullNote: '1 other request for this time — the first one you accept gets the slot',
    messageShort: '"Excited to chat about my wellness routine — first time booking!"',
    messageFull:
      '"Excited to chat about my wellness routine — first time booking! I\'d love tips on building a morning habit."',
    paymentNote: 'Held safely until you accept. Refunded to Priya automatically if you decline.',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    initial: 'R',
    avatar: avatarRohan,
    handle: '@rohan.lifts',
    tag: 'Booked 2 calls before',
    fanSince: 'Fan since May 2026',
    callType: 'Voice',
    callLabel: 'Voice · 15 min',
    fullCallLabel: 'Voice call · 15 min',
    price: '₹800',
    priceValue: 800,
    respondIn: 'Respond in 40h',
    whenShort: 'Fri, Oct 9 · 11:00 – 11:15 AM',
    whenFull: 'Fri, Oct 9 · 11:00 – 11:15 AM IST',
    whenCompact: 'Fri, Oct 9 · 11:00 AM · Voice · 15 min · ₹800',
    conflictNote: null,
    conflictFullNote: null,
    messageShort: '"Quick fitness Q&A, following up on your last reel."',
    messageFull: '"Quick fitness Q&A, following up on your last reel."',
    paymentNote: 'Held safely until you accept. Refunded to Rohan automatically if you decline.',
  },
];

export const INITIAL_BRAND_REQUESTS = [
  {
    id: 'nike',
    name: 'Nike India',
    initial: 'N',
    avatar: null,
    handle: '@nikeindia',
    tag: 'Brand collab',
    fanSince: 'Verified Brand Partner',
    callType: 'Video',
    callLabel: 'Video · 30 min',
    fullCallLabel: 'Video call · 30 min',
    price: '₹12,000',
    priceValue: 12000,
    respondIn: 'Respond in 18h',
    whenShort: 'Fri, Oct 9 · 3:00 – 3:30 PM',
    whenFull: 'Fri, Oct 9 · 3:00 – 3:30 PM IST',
    whenCompact: 'Fri, Oct 9 · 3:00 PM · Video · 30 min · ₹12,000',
    conflictNote: null,
    conflictFullNote: null,
    messageShort: '"Looking to discuss Q4 running club campaign deliverables."',
    messageFull:
      '"Looking to discuss Q4 running club campaign deliverables and timeline for October."',
    paymentNote: 'Held safely until you accept. Refunded automatically if you decline.',
  },
];

export const INITIAL_UPCOMING_CALLS = [
  {
    id: 'kabir',
    dayLabel: 'TODAY',
    dayNumber: '5',
    isToday: true,
    name: 'Kabir Singh',
    initial: 'K',
    avatar: avatarKabir,
    callType: 'Video',
    summary: '4:00 – 4:30 PM · Video · 30 min · ₹1,500',
    nextCallSummary: 'Today · 4:00 PM · Video · 30 min',
    notifSummary: 'Kabir Singh · Video · 30 min',
    startsIn: 'Starts in 2h 15m',
    startsInShort: 'in 2h 15m',
    opensAt: 'Opens at 3:50 PM',
  },
  {
    id: 'ananya',
    dayLabel: 'WED',
    dayNumber: '7',
    isToday: false,
    name: 'Ananya Rao',
    initial: 'A',
    avatar: avatarAnanya,
    callType: 'Voice',
    summary: '6:00 – 6:15 PM · Voice · 15 min · ₹800',
    nextCallSummary: 'Wed · 6:00 PM · Voice · 15 min',
    notifSummary: 'Ananya Rao · Voice · 15 min',
    startsIn: null,
    startsInShort: null,
    opensAt: null,
  },
  {
    id: 'meera',
    dayLabel: 'SAT',
    dayNumber: '10',
    isToday: false,
    name: 'Meera Iyer',
    initial: 'M',
    avatar: null,
    callType: 'Video',
    summary: '12:00 – 12:30 PM · Video · 30 min · ₹1,500',
    nextCallSummary: 'Sat · 12:00 PM · Video · 30 min',
    notifSummary: 'Meera Iyer · Video · 30 min',
    startsIn: null,
    startsInShort: null,
    opensAt: null,
  },
];

export const DECLINE_REASONS = [
  'I’m not available then',
  'Not something I offer',
  'Fully booked this week',
  'Other',
];

export const INITIAL_WEEKLY_HOURS = [
  {
    day: 'Monday',
    enabled: true,
    blocks: ['10:00 AM – 1:00 PM', '3:00 – 6:00 PM'],
  },
  {
    day: 'Tuesday',
    enabled: true,
    blocks: ['10:00 AM – 1:00 PM', '2:00 – 6:00 PM'],
  },
  {
    day: 'Wednesday',
    enabled: true,
    blocks: ['10:00 AM – 6:00 PM'],
  },
  {
    day: 'Thursday',
    enabled: true,
    blocks: ['11:00 AM – 1:00 PM', '2:00 – 6:00 PM'],
  },
  {
    day: 'Friday',
    enabled: true,
    blocks: ['10:00 AM – 4:00 PM'],
  },
  {
    day: 'Saturday',
    enabled: true,
    blocks: ['11:00 AM – 2:00 PM'],
  },
  {
    day: 'Sunday',
    enabled: false,
    blocks: [],
  },
];

export const INITIAL_UNAVAILABLE_DAYS = [
  {
    id: 'oct-15-18',
    month: 'OCT',
    dates: '15–18',
    title: 'Travelling',
    subtitle: 'Unavailable all day',
    days: [15, 16, 17, 18],
  },
];

export const TIME_PICKER_OPTIONS = [
  { label: '6:00 PM', inUse: true },
  { label: '6:30 PM', inUse: false },
  { label: '7:00 PM', inUse: false },
  { label: '7:30 PM', inUse: false },
  { label: '8:00 PM', inUse: false },
  { label: '8:30 PM', inUse: false },
];

export const END_TIME_OPTIONS = [
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
];

export const BOOKING_RULE_OPTIONS = {
  breakBetween: ['No break', '10 min', '15 min', '30 min'],
  noticeBefore: ['6 hours', '12 hours', '24 hours', '48 hours'],
  bookUpTo: ['14 days ahead', '30 days ahead', '60 days ahead', '90 days ahead'],
};

export const TIMEZONES = [
  'Asia/Kolkata (IST)',
  'America/New_York (EST)',
  'Europe/London (GMT)',
  'Asia/Singapore (SGT)',
];
