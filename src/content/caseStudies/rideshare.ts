import type { CaseStudy } from './types';

/**
 * Rideshare. Seeded from the resume and the project site
 * (rideshare.framer.website: Home, Understand, Design, Evaluate; re-read
 * Nov 2026). Screens come from the team's INF 132 Figma file (Design
 * Milestone and Hi-fi pages, Dec 2026). Team names from Elijah.
 * The reflection is a DRAFT written from the test findings: rewrite freely.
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
    team: 'Elijah Smith, Leah Vann, Tracy Newberry and Sydney Chen',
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
      'Designed the posting flow: the rider-or-driver choice, its user flow and the wireframes, then the hi-fi post screens.',
      'Shared the project documentation, user research and UI/UX design with the rest of the team.',
    ],
    team: [
      'Leah Vann: project documentation, user flows, user research and UI/UX design, including the profile screens.',
      'Tracy Newberry: project documentation, user flows, user research and UI/UX design, including the group chat.',
      'Sydney Chen: project documentation, user flows, user research and UI/UX design.',
    ],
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
      options: ['Posts on the home page with a title, time, location and description'],
      choice:
        'Ride posts live on the home page, where people can comment. Riders only need a title, location, date and description. Drivers also add payment options and set a price within a range based on distance, or take the suggested price.',
      why: 'Posts were the most user-friendly option: they make rides easy to find from the home page and surface interesting places to go. The price range keeps drivers from overcharging, and a character limit keeps posts short.',
      images: [
        {
          src: '/images/rideshare/01.webp',
          alt: 'User flow for creating a post: tap the plus button, then a driver adds a title, location, date, time, car type and occupancy and either a suggested price or a price within the distance range, while a rider adds a title, location, date and time',
          width: 2400,
          height: 627,
          caption: 'The posting flow: drivers set a price, riders just say where and when.',
        },
        {
          src: '/images/rideshare/01-screens.webp',
          alt: 'Four phone screens: the Upcoming events home page, a Select an option sheet asking Rider or Driver, a Create a Driver Post form with car, gender preference and suggested price, and a Create a Rider Post form',
          width: 2400,
          height: 1256,
          caption: 'Home, then the rider-or-driver choice and each post form.',
        },
      ],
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
        alt: 'Three group chat screens for a hangout with 4 of 4 members: the chat with a pinned Leaving at 5PM notice, the menu with members and options to rename, share, post a notice, search, mute, pin or leave, and the plus menu opening Photos and Camera',
        width: 2400,
        height: 1670,
        caption: 'The hangout chat, its menu, and the plus menu for photos.',
      },
    },
    {
      title: 'Share live trip progress in one tap',
      options: ['A live trip view with one-tap sharing'],
      choice:
        'Upcoming events show the host, spots left, the time window and an itinerary of stops. During the trip, a live view shows the current stop and arrival times, and one tap shares it.',
      why: 'Seeing the host and who’s going builds trust, the itinerary shows exactly what you’re joining, and sharing your trip adds comfort when you’re somewhere new.',
      image: {
        src: '/images/rideshare/03.webp',
        alt: 'Three screens for an LA/Malibu day trip: the event page with date, time, spots left, host and itinerary, the live trip view showing arrival in 5 minutes and each stop, and a Share live progress sheet with a row of friends',
        width: 2400,
        height: 1670,
        caption: 'The event page, the live trip view, and sharing it in one tap.',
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
        alt: 'A grey mid-fi profile screen with a photo, name, bio and an interests dropdown on one screen, beside the hi-fi profile with posts and the hi-fi Edit Profile screen',
        width: 2400,
        height: 1670,
        caption: 'The mid-fi profile on one screen, then the hi-fi profile and Edit Profile.',
      },
    },
  ],

  finalProduct: [
    {
      src: '/images/rideshare/final-01.webp',
      alt: 'Four onboarding screens: the Rideshare. start screen with Log In and Sign Up, a Sign up form, a Set Up Verification step asking for a driver’s license photo, and a Login screen with Google and Apple options',
      width: 2400,
      height: 1265,
      caption: 'Getting in: sign up, verify your ID, or log in.',
    },
    {
      src: '/images/rideshare/final-02.webp',
      alt: 'Four screens: the Upcoming events home page, event pages for a matcha study session and a San Francisco day trip, and the live trip view for the San Francisco trip',
      width: 2400,
      height: 1265,
      caption: 'Finding a hangout, then following the trip live.',
    },
    {
      src: '/images/rideshare/final-03.webp',
      alt: 'Three profile screens: a profile with the user’s posts, profile settings, and Edit Profile with name, email, password, date of birth and country',
      width: 2400,
      height: 1670,
      caption: 'Your profile, its settings, and editing it.',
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
      'The hi-fi screens answer several of these: an ID verification step at sign-up, a gender preference on posts, checkmarks and red asterisks on form fields, back arrows on the post and sign-up forms, and an info icon beside the suggested price.',
    ],
  },

  reflection: {
    learned: [
      'Safety came up in the interviews and again in testing. A concern isn’t settled until the design visibly answers it, which is why ID verification and gender preference moved into the core flows.',
      'Usability tests and a heuristic evaluation catch different things: students found the dead ends and missing fields, the heuristics caught the small cues like required-field markers.',
    ],
    next: [
      'Run another round of usability tests on the hi-fi screens to check the safety and navigation fixes.',
      'Fill the home and profile pages with real imagery so they feel lived-in, as a tester suggested.',
    ],
  },
};
