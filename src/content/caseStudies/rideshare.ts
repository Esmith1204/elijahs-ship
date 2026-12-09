import type { CaseStudy } from './types';

/**
 * Rideshare. Seeded from the resume and the project site
 * (rideshare.framer.website: Home, Understand, Design, Evaluate; re-read
 * Nov 2026). The site's Our Team page is empty and it names no alternatives
 * for most decisions, no post-test changes and no reflection, so those stay
 * TODO. Write them in first person ("I") once you fill them in.
 */
export const rideshare: CaseStudy = {
  slug: 'rideshare',

  hero: {
    src: '/images/rideshare/cover.webp',
    alt: 'Rideshare. logo beside two phones showing upcoming group trips and a trip itinerary',
    width: 1440,
    height: 834,
    caption: 'Rideshare. pairs group hangouts with shared rides.',
  },

  meta: {
    role: 'Product Designer',
    timeline: 'Jan 2026 → Mar 2026',
    team: 'TODO: team',
    platform: 'Mobile app',
    tools: ['Figma'],
  },

  tldr: {
    problem:
      'Students without a car get stuck on campus: transit is slow and pricey, and ride-hailing is too expensive unless the cost is split.',
    did: 'I designed a mobile-first carpooling app that pairs social ridesharing with safety features.',
    result:
      'Usability testing with six students set the next priorities: verified sign-up, gender-preference rides and fewer navigation dead ends.',
  },

  problem: {
    statement:
      'Ride-hailing keeps evolving, but commuting students still struggle to find each other and affordable rides. Students without their own way to get around tend to stay on campus.',
    audience:
      'College students without a car: commuters who live off campus, residents who are stuck on campus for anything far, and upperclassmen who lean on Uber.',
    details: [
      'Transportation can be a student’s second or third largest expense after tuition and housing, and up to 20% of what students spend outside those two. In the research the project cites, over a quarter of students report missing class because of transportation.',
      'Weak transportation also hurts colleges’ reputations. The research cited suggests campuses that add rideshare options could cut on-campus congestion by 20%.',
    ],
  },

  role: {
    mine: [
      'Conceptualized and designed a mobile-first carpooling interface aimed at cutting student transit costs and environmental impact.',
      'Applied human-computer interaction principles to combine social interaction with safety protocols.',
      'Iterated on user flows to make the app more accessible and reliable.',
    ],
    team: ['TODO: who else was on the project, and what they owned.'],
  },

  research: {
    methods: [
      'Competitive analysis of five platforms: Uber, Lyft, inDrive, BlaBlaCar and Nomadtable.',
      'One-on-one interviews, with “5 Whys” follow-ups on pricing, safety and unreliable transit.',
      'Synthesized the interviews into four themes (finding friends, safety, pricing, riding with strangers), then four “How might we” questions.',
    ],
    participants:
      'Five students: commuters without cars, on-campus residents and upperclassmen who get around without a car.',
    insights: [
      {
        title: 'Safety is the main barrier to trust',
        body: 'For riders and drivers alike. Every app studied has SOS features, but none lets students set a gender preference, which one interviewee asked for.',
      },
      {
        title: 'Uber and Lyft cost too much, even split',
        body: 'Tips and fees make the total unpredictable, so budgeting is hard. Students wanted to know the full price up front.',
      },
      {
        title: 'Rides decide plans',
        body: 'Students often go to an event only if they can get a ride, so their schedules depend on other people’s, especially off campus without a car.',
      },
      {
        title: 'Meeting students online is hard',
        body: 'No app studied pairs ride-hailing with meeting people. One interviewee used Discord for classes, clubs and roommates but hadn’t made friends through it. Some students were wary of riding with strangers, but open to it if they could split costs with people who share their experiences.',
      },
    ],
  },

  decisions: [
    {
      title: 'Rides start as posts on the home page',
      options: [
        'TODO: the other option(s) you weighed (e.g. a search-first ride request flow)',
        'Posts on the home page with a title, time, location and description',
      ],
      choice:
        'Ride posts live on the home page, where people can comment. Riders only need a title, location, date and description. Drivers also add payment options and set a price within a range based on distance, or take the suggested price.',
      why: 'Posts were the most user-friendly option: they make rides easy to find from the home page and surface interesting places to go. The price range keeps drivers from overcharging, and a character limit keeps posts short.',
      image: {
        src: '/images/rideshare/01.webp',
        alt: 'TODO: describe the screen',
        width: 1920,
        height: 1080,
        caption: 'TODO: caption (e.g. the user flow and wireframes for creating a post).',
      },
    },
    {
      title: 'Every hangout gets its own group chat',
      options: [
        'A separate chat the group sets up themselves',
        'A group chat built into every hangout',
      ],
      choice:
        'Each hangout has a group chat with its title and a live member count at the top, a toolbar for photos, voice messages, stickers and attachments, and a menu to see members, rename, post a notice, search, mute, pin, share or leave.',
      why: 'Building it in means nobody has to set up a chat before a ride. The live member count shows who’s there and how active the chat is, and going beyond text makes it feel like a conversation, not a form. Settings sit in a menu to keep the screen clean, and search and mute help in busy chats.',
      image: {
        src: '/images/rideshare/02.webp',
        alt: 'TODO: describe the screen',
        width: 1920,
        height: 1080,
        caption: 'TODO: caption.',
      },
    },
    {
      title: 'Share live trip progress in one tap',
      options: ['TODO: the other option(s) you weighed', 'A live trip view with one-tap sharing'],
      choice:
        'Upcoming events show the host, spots left, the time window and an itinerary of stops. During the trip, a live view shows the current stop and arrival times, and one tap shares it.',
      why: 'Seeing the host and who’s going builds trust, the itinerary shows exactly what you’re joining, and sharing your trip adds comfort when you’re somewhere new.',
      image: {
        src: '/images/rideshare/03.webp',
        alt: 'TODO: describe the screen',
        width: 1920,
        height: 1080,
        caption: 'TODO: caption (e.g. the storyboard and the live trip screen).',
      },
    },
    {
      title: 'Move profile setup out of sign-up',
      options: [
        'Ask for a profile photo during account creation, with each profile section on its own page (the first draft)',
        'A separate profile setup step, with dropdown menus on one screen',
      ],
      choice:
        'The profile photo moved from account creation to profile setup, and profile details sit in dropdown menus on one screen instead of separate pages.',
      why: 'It made sign-up shorter and the photo easier to change later. Dropdowns keep the screen less cluttered and group the details used to match riders.',
      image: {
        src: '/images/rideshare/04.webp',
        alt: 'TODO: describe the screen',
        width: 1920,
        height: 1080,
        caption: 'TODO: caption (e.g. the first profile draft beside the current mock-up).',
      },
    },
  ],

  finalProduct: [
    {
      src: '/images/rideshare/final-01.webp',
      alt: 'TODO: describe the screen',
      width: 1920,
      height: 1080,
      caption: 'TODO: caption.',
    },
  ],

  results: {
    stats: [
      { value: '6', label: 'students in think-aloud usability tests' },
      { value: '5', label: 'students interviewed one-on-one' },
    ],
    notes: [
      'A heuristic evaluation against Nielsen’s heuristics flagged fixes such as checkmarks on completed fields, red asterisks on required fields, a back arrow for switching between Driver and Rider, a simpler navbar with selected-tab indicators, and an info icon explaining suggested prices.',
      'Testers’ biggest concerns were safety (no identity check at sign-up, no gender-preference rides), navigation dead ends (broken navbar links, pages with no way back) and choppy profile transitions. One suggested filler imagery so the home and profile pages feel lived-in.',
      'The posting flow was also missing fields: vehicle model for drivers, and date and time options. Requiring a description slowed it down.',
      'TODO: which of these you changed, and what happened when you did.',
    ],
  },

  reflection: {
    learned: ['TODO: what you learned.'],
    next: ['TODO: what you would do next.'],
  },
};
