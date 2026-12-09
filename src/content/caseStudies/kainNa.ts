import type { CaseStudy } from './types';

/**
 * Kain Na! The Canva pitch deck only renders in a browser, so this is filled
 * in from the FIP Team 1 Drive folder instead (Nov 2026): the requirements
 * doc, design sprints, user interview notes, developer handoff, FUSIONCon
 * poster and presentation script. Copy is a draft. The team's Lessons
 * Learned slide was never written up, so the reflection stays TODO, as do
 * the screenshots.
 */
export const kainNa: CaseStudy = {
  slug: 'kain-na',

  hero: {
    src: '/images/kain-na/cover.webp',
    alt: 'Kain na! logo: a pig wearing a chef’s hat',
    width: 1920,
    height: 1080,
    caption: 'Kain na! pairs Filipino family recipes with the stories behind them.',
  },

  meta: {
    role: 'Design Sublead',
    timeline: 'Nov 2025 → May 2026',
    team: '6 designers + 8 developers, FUSION ICS Project at UCI',
    platform: 'Web app',
    tools: ['Figma', 'FigJam'],
  },

  tldr: {
    problem:
      'Many Filipino Americans are losing touch with their culinary traditions as family recipes stop being passed down.',
    did: 'As design sublead, I led the lo-fi to hi-fi stages of a site for sharing Filipino family recipes alongside the family history behind each dish, and designed its recipe page.',
    result:
      'We handed developers a 10-screen hi-fi prototype, and I presented the finished product at FUSIONCon 2026.',
  },

  problem: {
    statement:
      'Many Filipino Americans experience a loss of their cultural heritage, including their culinary traditions. With cultural assimilation and less recipe sharing between generations, many feel disconnected from the food of the Philippines.',
    audience:
      'Filipino American young adults, and Filipinos living abroad, who want to cook the dishes they grew up with or never got to learn.',
    details: [
      'Our challenge: how might we use culinary traditions to strengthen cultural identity and community among Filipino Americans?',
      'Food is a tangible, engaging way to keep a culture alive. We set out to preserve family recipes and their stories, connect Filipino Americans to their roots and build a community around cooking.',
    ],
  },

  role: {
    mine: [
      'As design sublead, led the lo-fi, mid-fi and hi-fi design stages for the six-person design team.',
      'Owned the individual recipe page: its user flow, lo-fi sketch and mid-fi wireframe.',
      'Ran the competitive analysis and built the affinity diagram with teammates.',
      'Designed the FUSIONCon poster with another designer.',
      'Presented the final product at FUSIONCon: browsing, recipe pages, creating and saving recipes, family history, reviews and the ingredient glossary.',
    ],
    team: [
      'Design lead: set the problem, ran the research phase, built the design system’s text and color styles and wrote the developer handoff.',
      'Designers: user interviews, the persona, the home, sign-up, create recipe and glossary pages, the recipe pop-up and the pitch deck.',
      'Developers: a team of eight built the site with Next.js, Supabase and Express.',
    ],
  },

  research: {
    methods: [
      'Competitive analysis of Kawalang Pinoy, Pepper and Allrecipes. None fully combined Filipino cultural context with beginner-friendly instructions.',
      'One-on-one interviews from a six-question guide on family recipes, authenticity, cooking confidence and homesickness.',
      'An affinity diagram in FigJam, which narrowed the interview data to three pain points.',
      'A persona, Lucia Santos: a 20-year-old Filipino student in Illinois, far from family and missing home-cooked meals.',
      'User flows for every page, starting with account creation and recipe browsing.',
    ],
    participants:
      'TODO: confirm the count. The team’s interview notes cover four college students aged 19 to 21, two of them Filipino.',
    insights: [
      {
        title: 'Recipes get lost between generations',
        body: 'One interviewee’s parents taught her a traditional soup, but she didn’t write anything down and forgot how to make it. Others texted or called their parents for recipes and ingredients.',
      },
      {
        title: 'A written recipe isn’t enough',
        body: 'Cooking a family dish felt overwhelming “because you want to make it right.” Interviewees wanted to see how it’s done, and one watched TikTok videos because techniques like wrapping grape leaves are hard to put into words.',
      },
      {
        title: 'The ingredients are hard to find',
        body: 'Traditional staples aren’t always in local stores. One interviewee keeps an eye out for grape leaves and buys several at once when she finds them.',
      },
      {
        title: 'Authentic means it tastes like home',
        body: '“When I’m cooking I’m not trying to make the best dish, I’m trying to replicate what my mom and grandma’s food tastes like.” Families pass recipes down and make small tweaks, so the story behind a dish matters as much as the steps.',
      },
    ],
  },

  decisions: [
    {
      title: 'Build around food, not crafts',
      options: [
        'An artisan exchange: workshops taught by creators in the Philippines, with profits sent back to them',
        'A recipe platform that shares family recipes with the stories behind them',
      ],
      choice:
        'The recipe platform. Each recipe carries its family history, and an ingredient glossary helps people cook it wherever they live.',
      why: 'Food is a tangible, everyday way to preserve and share a culture, and it fit our scope and team.',
      image: {
        src: '/images/kain-na/01.webp',
        alt: 'TODO: describe the screen',
        width: 2400,
        height: 1500,
        caption: 'TODO: caption (e.g. the home page with trending dishes and categories).',
      },
    },
    {
      title: 'Give the family history its own tab on the recipe page',
      options: [
        'TODO: the other layout(s) you tried in lo-fi or mid-fi (e.g. the story as a short blurb above the steps)',
        'Recipe and Family History tabs, with the ingredients pinned beside the steps',
      ],
      choice:
        'The recipe page has two tabs, Recipe and Family History, and a save button. Once you scroll into the steps, the ingredient list stays pinned beside them.',
      why: 'The story behind a dish was the whole point, so it needed its own space rather than a blurb. TODO: why the pinned ingredients (e.g. cooks overwhelmed by juggling a recipe while cooking).',
      image: {
        src: '/images/kain-na/02.webp',
        alt: 'TODO: describe the screen',
        width: 2400,
        height: 1500,
        caption: 'TODO: caption (e.g. the recipe page beside its Family History tab).',
      },
    },
    {
      title: 'Turn the ingredient list into a glossary with substitutes',
      options: [
        'A decoder that translates Filipino ingredient names into English',
        'A glossary with photos and substitutes, opened right from the recipe',
      ],
      choice:
        'A Search button by the ingredients opens a glossary side panel with only that recipe’s ingredients. Each card opens to show substitutes, and a full glossary page covers everything else.',
      why: 'Interviewees often couldn’t find traditional ingredients locally. Substitutes let anyone cook the dish no matter what’s in their grocery store.',
      image: {
        src: '/images/kain-na/03.webp',
        alt: 'TODO: describe the screen',
        width: 2400,
        height: 1500,
        caption: 'TODO: caption (e.g. the glossary side panel open on a recipe).',
      },
    },
  ],

  finalProduct: [
    {
      src: '/images/kain-na/final-01.webp',
      alt: 'TODO: describe the screen',
      width: 1920,
      height: 1080,
      caption: 'TODO: the home page and recipe pop-up.',
    },
    {
      src: '/images/kain-na/final-02.webp',
      alt: 'TODO: describe the screen',
      width: 1920,
      height: 1080,
      caption: 'TODO: a recipe page.',
    },
    {
      src: '/images/kain-na/final-03.webp',
      alt: 'TODO: describe the screen',
      width: 1920,
      height: 1080,
      caption: 'TODO: the Family History tab.',
    },
    {
      src: '/images/kain-na/final-04.webp',
      alt: 'TODO: describe the screen',
      width: 1920,
      height: 1080,
      caption: 'TODO: the ingredient glossary.',
    },
    {
      src: '/images/kain-na/final-05.webp',
      alt: 'TODO: describe the screen',
      width: 1920,
      height: 1080,
      caption: 'TODO: creating a recipe.',
    },
  ],

  results: {
    stats: [
      { value: '10', label: 'hi-fi screens handed off to developers' },
      { value: '14', label: 'people on the team: 6 designers and 8 developers' },
    ],
    notes: [
      'Presented at FUSIONCon in May 2026. The final product lets people browse and search recipes, follow step-by-step instructions, read each dish’s family history, save recipes, leave written and 5-star reviews, look up ingredients and substitutes, and create, draft and edit their own recipes.',
      'The hi-fi scope was smaller than planned: search stayed keyword-only with no filters, and settings and profile editing weren’t designed.',
      'TODO: any feedback or scores from FUSIONCon judges, if you have them.',
    ],
  },

  reflection: {
    learned: ['TODO: what you learned (e.g. leading five other designers through lo-fi to hi-fi).'],
    next: [
      'Give the site a stronger visual identity.',
      'Add comments, follows and likes so people can see which recipes are catching on.',
      'Add more fields and photos to recipe steps and family histories, and let people customize a recipe’s layout.',
      'Add settings and profile customization.',
    ],
  },
};
