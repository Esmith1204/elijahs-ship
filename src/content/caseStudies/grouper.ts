import type { CaseStudy } from './types';

/**
 * Grouper. Seeded from the old site and the resume (Nov 2026).
 * Everything marked TODO is a gap only Elijah can fill.
 */
export const grouper: CaseStudy = {
  slug: 'grouper',

  /** DRAFT headings, written from this case study. Rewrite or remove freely. */
  headings: {
    problem: 'The plan lives in the group chat',
    research: 'Why would a group use this?',
    decisions: 'Two small tools became one planner',
    'final-product': 'Grouper today',
    results: 'Since LA Hacks',
  },

  hero: {
    src: '/images/grouper/cover.webp',
    alt: 'Grouper’s trip dashboard on a phone beside the Grouper fish logo',
    width: 1920,
    height: 1280,
    caption: 'Grouper keeps a group’s itinerary, rides and money in one place.',
  },

  meta: {
    role: 'Product Designer',
    timeline: 'Apr 2026 → Now',
    team: '1 designer + 1 SWE',
    platform: 'Web app',
    tools: ['Figma'],
  },

  tldr: {
    problem:
      'Group trip plans get lost in the group chat: the itinerary, who is driving and who owes whom.',
    did: 'I designed Grouper, one place for itineraries, car assignments and shared debts, and prototyped it in Figma.',
    result:
      'Won the Figma Design track at LA Hacks 2026. Since then: 30 trips planned and $11,000 settled across 470 shared debts.',
  },

  problem: {
    statement:
      'Group trips have no single home for the plan. The itinerary, who is driving and who owes whom are scattered across group chat messages, so details get buried and it is hard to keep track of the money.',
    audience: 'Friend groups planning trips together.',
  },

  role: {
    mine: [
      'Designed the user flows for real-time itinerary management and shared expense allocation.',
      'Designed the flows for settling debts between friends.',
      'Built high-fidelity, interactive Figma prototypes to stress-test edge cases and validate user pathways before engineering handoff.',
    ],
    team: [
      'Front end: built the interface in React, Vite and Tailwind CSS, turning my Figma designs into the working itinerary, car assignment and debt tracking screens during LA Hacks.',
      'Back end: set up the database on Supabase with Postgres SQL to store groups, itineraries, car assignments and shared debts.',
      'Deployment: shipped the site on Vercel so the project was live and usable at LA Hacks.',
    ],
  },

  research: {
    methods: [
      'Hackathon time was tight, so I cut parts of the standard design process and leaned on quick feedback.',
      'Gathered feedback on core features from friends attending LA Hacks.',
      'Reused the feedback friends had already given on our two earlier projects.',
    ],
    participants:
      'Friends attending LA Hacks 2026, plus friends who had used our earlier debt tracking and car organization projects.',
    insights: [
      {
        title: 'Groups needed a reason to use it',
        body: 'The main pattern in the feedback was one question: what features would make this feasibly useful for groups?',
      },
      {
        title: 'People asked why they needed a planning website at all',
        body: 'Two tools were not enough to answer that. The concern pushed me to expand the scope around two ideas: group organization and itinerary planning.',
      },
    ],
  },

  decisions: [
    {
      title: 'Combine our two projects into one platform',
      options: [
        'Keep the debt tracker and the car organizer as separate tools',
        'Merge them into one centralized planning website',
      ],
      choice: 'Merged them into one planning website (and soon an app).',
      why: 'We already had a working basis for the core features, and one place for a trip was a stronger idea than two small tools, especially with only a hackathon’s worth of time.',
      images: [
        {
          src: '/images/grouper/01.webp',
          alt: 'Early debt tracking page: totals owed, paid and outstanding, and each friend’s items marked paid or unpaid, with Venmo and Zelle buttons',
          width: 2138,
          height: 1348,
          caption: 'Grouper’s first prototyped pages for tracking debts and assigning cars.',
        },
        {
          src: '/images/grouper/02.webp',
          alt: 'Early My Cars page: two cars on a profile, each with its model and a row of seats',
          width: 2138,
          height: 1348,
          caption: 'Grouper’s first prototyped pages for tracking debts and assigning cars.',
        },
      ],
    },
    {
      title: 'Make itinerary planning the main answer to “why Grouper?”',
      options: [
        'Stay focused on debt tracking and car assignments',
        'Expand around group organization and itinerary planning',
      ],
      choice:
        'Itinerary planning became the main pillar, with groups as a supplement that organizes friends or club members.',
      why: 'Itinerary planning is what made the product useful on its own, adding shared plans, locating destinations, car assignments and schedule planning.',
      image: {
        src: '/images/grouper/03.webp',
        alt: 'Early Groups page: a trip group with its invite link and members marked accepted or pending',
        width: 2138,
        height: 1348,
        caption: 'Grouper’s first prototyped page for creating and assigning groups.',
      },
    },
  ],

  finalProduct: [
    {
      src: '/images/grouper/final-01.webp',
      alt: 'Grouper’s current dashboard: the next trip with who’s going, stops and cars, your ride and today’s schedule',
      width: 2400,
      height: 1076,
      caption: 'Grouper’s dashboard today.',
    },
    {
      src: '/images/grouper/final-02.webp',
      alt: 'Plans page: upcoming trips as cards with dates, group, length and a countdown',
      width: 2400,
      height: 1076,
      caption: 'Plans: every upcoming trip at a glance, with a countdown to each one.',
    },
    {
      src: '/images/grouper/final-03.webp',
      alt: 'Groups page: a pending invite to accept or decline, and a group with Add Friend, Copy Link and its member list',
      width: 2400,
      height: 1076,
      caption: 'Groups: accept invites and bring friends in with a link.',
    },
    {
      src: '/images/grouper/final-04.webp',
      alt: 'Cars page: a car with its seats, and an upcoming trip the user is driving with passengers, pickup spot and luggage',
      width: 2400,
      height: 1076,
      caption: 'Cars: seats, passengers, pickups and luggage for every trip you drive.',
    },
    {
      src: '/images/grouper/final-05.webp',
      alt: 'Debts page: totals owed to you, you owe and net balance, above a list of friends with what each owes',
      width: 2400,
      height: 1076,
      caption: 'Debts: who owes whom, by friend or by group.',
    },
    {
      src: '/images/grouper/final-06.webp',
      alt: 'Profile page: avatar, name, handle and bio, with Account, Payment and Theme tabs',
      width: 2400,
      height: 1076,
      caption: 'Profile: account, payment and theme settings in one place.',
    },
  ],

  results: {
    stats: [
      { value: 'Winner', label: 'Figma Design track, LA Hacks 2026' },
      { value: '30', label: 'trips planned' },
      { value: '$11,000', label: 'settled between friends' },
      { value: '470', label: 'shared debts resolved' },
    ],
    notes: [
      'Grouper is still in development. After LA Hacks it went through a UI overhaul that gave the site its current visual identity.',
      'UX changes since: relative sizing, optimistic UI, a simplified dashboard with quick actions and trips, a smart navbar, feature tutorials and easy-to-access profile editing.',
    ],
  },

  reflection: {
    learned: [
      'Using the Figma agent to streamline wireframing and UI/UX design, which helped me draft Grouper’s core screens within the tight LA Hacks timeline.',
      'Ideating user flows with AI agents, so I could quickly explore how a group creates a trip, assigns cars and settles debts before committing to a design.',
      'Creating high-fidelity mockups ready for tech handoff, so my SWE could build straight from them.',
    ],
    next: [
      'Launch the mobile app, so groups can check the itinerary, their ride and what they owe right from their phones while the trip is happening.',
      'Market Grouper to students at our university, starting with the friend groups and clubs that plan trips together, and use their feedback to decide what to build next.',
    ],
  },
};
