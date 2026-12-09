import type { CaseStudy } from './types';

/**
 * Needle. Filled in from the INF 151 team Drive folder (deliverables for
 * weeks 1 to 10, the three playtest rounds and the stakeholder analysis),
 * Nov 2026. Copy is a draft.
 *
 * Needle needs a login, so this page has to carry every visual itself:
 * screenshots and the demo video matter more here than anywhere else.
 */
export const needle: CaseStudy = {
  slug: 'needle',

  hero: {
    src: '/images/needle/cover.webp',
    alt: 'Needle wordmark: a social media platform for music',
    width: 1920,
    height: 1080,
    caption: 'Needle: a social media platform for music.',
  },

  meta: {
    role: 'Designer & Developer',
    timeline: 'Sep → Nov 2026 (10 weeks)',
    team: '4-person team, INF 151 at UCI',
    platform: 'Web app',
    tools: ['Framer', 'Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel', 'GSAP'],
  },

  tldr: {
    problem:
      'Music listeners have no dedicated social space to rate, rank and talk about albums with friends.',
    did: 'On a team of four, I built every version of Needle, from the first Framer prototype to the live app: rate albums from 0.0 to 10.0, rank them head to head, and follow what friends are spinning.',
    result:
      'A live app shaped by 23 playtest sessions over three rounds. The final round averaged 7.75/10.',
  },

  demo: {
    src: '/images/needle/demo.mp4',
    poster: '/images/needle/demo-poster.webp',
    caption: 'The features video.',
  },

  problem: {
    statement:
      'Music listeners lack a dedicated social platform for rating, ranking and discussing music with friends. The closest options either feel repetitive after a few ratings or work as a reference catalog, not a social app.',
    audience:
      'Music fans, especially college students and young adults who like discovering new music, sharing opinions and keeping track of their favorite albums.',
    details: [
      'Friends are one of the main ways people find music: about 48% of Americans who are listening to more music this year find new music through friends and family (YouGov).',
      'Log-and-rate social apps can scale: Letterboxd grew from 1.8 million to 30 million users between 2020 and 2026.',
      'Musicboard is the closest thing to a “Letterboxd for music”, but its reviews say rating gets repetitive. RateYourMusic has a strong catalog but works as a reference site, not a social one. Our gap was comparison-based ranking combined with a social feed.',
    ],
  },

  role: {
    mine: [
      'Built every prototype, from the first low-fidelity Framer mockup to the live React app.',
      'Built the rating flow, sign-up and login, and profiles on Supabase, then took the app through the alpha and beta builds.',
      'Turned each round of playtest findings into changes in the app: the rating slider, the navigation overhaul and the card redesign.',
      'Designed the splash page and sign-in.',
      'Ran 3 of the 12 playtests in the final round.',
      'Made the promo video and the features video.',
      'Built with Claude Code (Opus 5.5) as a pair programmer, writing its prompts from our playtest findings.',
    ],
    team: [
      'Research and wireframes: the competitive research, Figma wireframes for every page, the rules and glossary, the onboarding experience and the stakeholder analysis.',
      'Pitch and user activities: the high-level pitch, target format, tech plan, user activities and the tutorial and tips.',
      'Visuals and QA: the concept, reference art, visual target, UI/UX finalization, the macro and burndown charts and the QA plan.',
    ],
  },

  research: {
    methods: [
      'Competitive audit of Letterboxd, Beli, X, Musicboard and RateYourMusic.',
      'Market research on social logging apps and how people discover music.',
      'Stakeholder analysis: music lovers, social users, and artists and labels.',
      'Three rounds of playtests with the same five questions: any confusion, other review apps used, would you use it often, thoughts on the design, and a 1–10 experience score.',
    ],
    participants:
      '23 playtest sessions across three rounds: 3 on the first prototype, 8 on the first full build and 12 on the alpha (3 run by each of us).',
    insights: [
      {
        title: 'New users didn’t know where to start',
        body: 'In two rounds, testers opened the rate page and did nothing, or couldn’t find the rate button at all. One said they weren’t sure where to start.',
      },
      {
        title: 'Decimals were invisible',
        body: 'First-round testers assumed scores were whole numbers. The rating box also accepted letters and negative numbers, and its arrows were too small to notice.',
      },
      {
        title: 'Familiar got people in, then made it look like a clone',
        body: 'Every first-round tester called it easy because it felt like X and Letterboxd. By the final round, some disliked that the feed looked like Twitter and called it visually unremarkable.',
      },
      {
        title: 'It’s only as good as who’s on it',
        body: 'Tester after tester said they would use Needle more if their friends were on it. Two suggested a QR code to bring friends in.',
      },
    ],
  },

  decisions: [
    {
      title: 'A 0.0–10.0 scale, set with a slider',
      options: ['Five stars', 'Whole numbers from 1 to 10', 'A 0.0–10.0 decimal scale'],
      choice:
        'A 0.0–10.0 scale with one decimal place, set with a slider or typed in. Input is locked to that range.',
      why: 'Decimals make ratings more precise than five stars, but only if people know they can use them. After the first playtest I replaced the tiny arrows with a slider and blocked anything outside 0.0–10.0. Later testers singled the slider out for praise.',
      image: {
        src: '/images/needle/01.webp',
        alt: 'Rate page for The Bends by Radiohead with Score it selected: a score box out of 10 beside a slider, an optional review field and a Post rating button',
        width: 1142,
        height: 810,
        caption: 'Score it: drag the slider or type a score from 0.0 to 10.0.',
      },
    },
    {
      title: 'Rank by comparison, not just by score',
      options: [
        'Manual scores only, like Musicboard',
        'Ask “better or worse?” only when a new score ties your last one',
        'A full Compare mode beside manual scoring',
      ],
      choice:
        'Compare sits next to Score it. You pick loved it, it was fine or didn’t like it, then answer a few “which did you like more?” questions. Each answer halves the options, and the score lands between the two albums it falls between.',
      why: 'Comparison keeps a list consistent as it grows, which is what Musicboard reviewers felt was missing. It unlocks at 10 ratings so there is enough to compare against, and it never changes past ratings. When a tester didn’t understand it, we added helper text and a tooltip.',
      image: {
        src: '/images/needle/02.webp',
        alt: 'Compare mode asking “Which did you like more?” between The Bends by Radiohead, new, and Discovery by Daft Punk, rated before, with Too close to call and Start over below',
        width: 1142,
        height: 956,
        caption: 'Compare: a few “which did you like more?” questions, and Needle picks the score.',
      },
    },
    {
      title: 'Cut the navigation down after round two',
      options: [
        'Keep the top bar: Timeline, Rate, People and Profile',
        'A left menu, the timeline in the middle and Discover on the right',
      ],
      choice:
        'A left menu with Home, Profile and one Rate button, the timeline in the middle and Discover on the right. People moved into Discover, and “friends” became “followers”.',
      why: 'Testers said the tabs overlapped, space was wasted and too few posts fit on screen. “Friends” was also misleading, because following someone isn’t mutual.',
      image: {
        src: '/images/needle/03.webp',
        alt: 'Needle home: a left menu with Home, Profile and Rate an album, the Everyone timeline of album review cards in the middle, and People to follow and Suggested for you on the right',
        width: 2194,
        height: 1324,
        caption: 'The new layout: menu on the left, timeline in the middle, Discover on the right.',
      },
    },
    {
      title: 'Give the feed its own identity, and give new users a start',
      options: ['Keep the Twitter-style rows', 'Cards built around the album art'],
      choice:
        'Cards that lead with album art, a larger Rate button (plus a floating one on phones), 44px tap targets, and a welcome card that walks new users through their first rating and first follows.',
      why: 'Final-round testers said the feed looked like Twitter and some couldn’t find the rate button. The welcome card puts that button inside the first thing a new user sees.',
      image: {
        src: '/images/needle/04.webp',
        alt: 'A welcome card at the top of the timeline with two steps, Rate your first album and Follow a few people, each with its own button, above the first review card',
        width: 2194,
        height: 1328,
        caption: 'The welcome card walks new users through their first rating and first follows.',
      },
    },
  ],

  finalProduct: [
    {
      src: '/images/needle/final-01.webp',
      alt: 'Needle sign-in page: the headline “Rate what you’re hearing.” over a purple-to-blue panel with a record and tonearm drawn in white lines, beside a sign-in form with Continue with Google and email',
      width: 2400,
      height: 1107,
      caption: 'Sign in: one line on what Needle does, then Google or email.',
    },
    {
      src: '/images/needle/final-02.webp',
      alt: 'The Everyone timeline: review cards that lead with the album art and a large score, with Preview, comment, repost, like and Share, beside People to follow and Suggested for you',
      width: 2194,
      height: 1328,
      caption: 'The timeline: every card leads with the album art and the score.',
    },
    {
      src: '/images/needle/final-03.webp',
      alt: 'A profile with a banner, avatar, bio and counts for ratings, followers and following, a ratings histogram averaging 8.9, four highest-rated albums and a list called Favorite Albums OAT',
      width: 2194,
      height: 1328,
      caption: 'A profile: the spread of your ratings, your highest rated and your lists.',
    },
    {
      src: '/images/needle/final-04.webp',
      alt: 'All ratings on a profile: 19 album covers in a grid, each with its score and title',
      width: 2194,
      height: 1304,
      caption: 'All ratings: every album you’ve rated, as a grid of covers.',
    },
    {
      src: '/images/needle/final-05.webp',
      alt: 'Rate an album page for The Dark Side of the Moon by Pink Floyd in Compare mode, asking which they liked more against Discovery by Daft Punk, with an optional review below',
      width: 2194,
      height: 1328,
      caption: 'Rating by comparison, with room for a review.',
    },
  ],

  results: {
    stats: [
      { value: '23', label: 'playtest sessions across three rounds' },
      { value: '7.75/10', label: 'average experience score in the final round (12 testers)' },
      { value: '10 weeks', label: 'from Framer prototype to live app' },
    ],
    notes: [
      'Needle is live, with accounts, Google sign-in, two-factor authentication, follows, likes, comments, reposts, lists, album previews from Deezer and Apple Music, and album suggestions based on what you rate highly.',
    ],
  },

  reflection: {
    learned: [
      'Familiar patterns are a starting point, not an identity. Borrowing from X and Letterboxd made the first build easy to pick up, then made it look like a clone.',
      'Playtesting every round paid off: each round changed the product, from the slider to the navigation to the card redesign.',
      'Directing an AI coding agent on a real build: writing precise prompts from playtest notes, then checking its work.',
    ],
    next: [
      'Add a “best song of the album” field and GIFs to reviews. Testers asked for both and they aren’t built yet.',
      'Let people rate individual songs, not only albums.',
      'Album pages with average ratings, and a genre filter for the timeline.',
      'A QR code invite, since Needle gets better the more of your friends are on it.',
    ],
  },
};
