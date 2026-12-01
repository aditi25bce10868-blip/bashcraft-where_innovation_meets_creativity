// ============================================================
// BashCraft Club — Events Data
// Single source of truth for all event content.
// ============================================================

import techtalkImg from '../assets/events/techtalk-arpit-bhayani.png';
import investathonImg from '../assets/events/investathon.png';
import socialLoopImg from '../assets/events/social-loop-cover.jpeg';

// ============================================================
// UPCOMING EVENTS
// ============================================================

export const UPCOMING_EVENTS = [];

// ============================================================
// PAST EVENTS
// Newest event appears first.
// ============================================================

export const PAST_EVENTS = [
  {
    id: 'evt-p01',
    index: '001',
    title: 'SOCIAL LOOP',
    date: 'SEP 13, 2026',
    location: 'AB-1 AUDI-1, VIT BHOPAL',

    description:
      "One of BashCraft Club's most successful and memorable celebrations of talent, Social Loop was a Freshers' Talent Show that brought together creativity, confidence and incredible performances on one stage. From soulful singing and energetic dance performances to musical acts, it gave newcomers a platform to showcase their abilities and express themselves. The event celebrated its winners: Vaibhavi Aarya, who secured first place with a soulful four-song mashup accompanied by karaoke; Vihaan & Team, who earned second place with a powerful band performance; and Lasya Duo, who took third place with a performance full of rhythm and energy. Above all, Social Loop celebrated every participant who stepped onto the stage and helped make the event unforgettable.",

    image: socialLoopImg,
  },

  {
    id: 'evt-p02',
    index: '002',
    title: "BASHNEX'26 — THE SPECTRUM OF TECH",
    date: 'JUN 13–14, 2026',
    location: 'ONLINE',

    description:
      'A two-day online mentorship event featuring speakers from JPMorgan Chase, Amazon, Morgan Stanley, Ericsson, Mercedes-Benz R&D, and more. Students got direct access to industry leaders across engineering, AI, finance, and design.',

    image: null,
  },

  {
    id: 'evt-p03',
    index: '003',
    title: 'TECHTALK WITH ARPIT BHAYANI',
    date: '2025',
    location: 'ONLINE',

    description:
      'BashCraft hosted a live session with Arpit Bhayani, Co-founder and CTO at Duggup, exploring current trends in software development and what it takes for students to break into the industry. The conversation covered AI, engineering careers, and where the tech landscape is heading.',

    image: techtalkImg,
  },

  {
    id: 'evt-p04',
    index: '004',
    title: 'INVESTATHON',
    date: 'MAR 26, 2025',
    location: 'VIT BHOPAL',

    description:
      'Held in partnership with Zerodha, Investathon combined a hands-on workshop on building personal investment portfolios with a follow-up finance hackathon. Teams designed and built a finance platform from scratch, tackling real UI/UX and technical challenges within a set time limit.',

    image: investathonImg,
  },
];
