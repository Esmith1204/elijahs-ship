import type { CaseStudy } from './types';

/**
 * Kain Na! The Canva pitch deck only renders in a browser, so this is filled
 * in from the FIP Team 1 Drive folder (Nov 2026): the requirements doc,
 * design sprints, user interview notes, developer handoff, FUSIONCon poster
 * and presentation script. Screens, research boards and the decision details
 * come from the Team 1 Figma files (Dec 2026): Design Files (mid-fi and
 * hi-fi), User Flows, Competitive Analysis and Affinity Diagrams.
 * Copy is a draft. The reflection's "learned" points are a DRAFT written
 * from those files, not from the team's Lessons Learned slide.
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
      'Ran the competitive analysis with another designer, and on the affinity diagram grouped the ingredient findings into our first pain point.',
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
      'Competitive analysis of Kawalang Pinoy, Pepper, Allrecipes and Iankewks, comparing their Filipino cooking information, food descriptions, beginner-friendly instructions and pricing. None fully combined Filipino cultural context with beginner-friendly instructions.',
      'One-on-one interviews from a six-question guide on family recipes, authenticity, cooking confidence and homesickness.',
      'An affinity diagram in FigJam, which narrowed the interview data to three pain points: a lack of ingredient instruction, a generational disconnect from cultural foods, and a lack of confidence cooking traditional dishes.',
      'A persona, Lucia Santos: a 20-year-old Filipino student in Illinois, far from family and missing home-cooked meals.',
      'User flows for every page, one per designer. Mine followed a recipe from start to finish.',
    ],
    participants: 'Four college students aged 19 to 21, two of them Filipino.',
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
    images: [
      {
        src: '/images/kain-na/research-01.webp',
        alt: 'Competitive analysis table comparing Kawalang Pinoy, Pepper, Allrecipes and Iankewks on Filipino cooking information, descriptions of food and recipe, user-friendly instructions and pricing',
        width: 2143,
        height: 1408,
        caption: 'The competitive analysis: four recipe sites, compared on four qualities.',
      },
      {
        src: '/images/kain-na/research-02.webp',
        alt: 'Affinity diagram with three pink pain point notes, each surrounded by sticky notes of interview quotes and findings',
        width: 2400,
        height: 1373,
        caption:
          'The affinity diagram. Interview notes and quotes cluster around three pain points.',
      },
      {
        src: '/images/kain-na/research-03.webp',
        alt: 'User flow: from the recipe page, the user either switches to the Family History tab or views the instructions, scrolls the ingredients, then preps and cooks',
        width: 2388,
        height: 498,
        caption:
          'My user flow for following a recipe from start to finish, with a detour to the Family History tab.',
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
        alt: 'Kain Na! home page: the logo, a recipe search bar, round photos for main categories and a row of trending recipe cards',
        width: 2400,
        height: 1500,
        caption:
          'The home page leads with food: a recipe search, main categories, then trending recipes.',
      },
    },
    {
      title: 'Give the family history its own tab on the recipe page',
      options: [
        'The mid-fi layout: the recipe split across separate title, ingredients, instructions and family history screens, with Family History behind a button',
        'Recipe and Family History tabs, with the ingredients pinned beside the steps',
      ],
      choice:
        'The recipe page has two tabs, Recipe and Family History, and a save button. Once you scroll into the steps, the ingredient list stays pinned beside them.',
      why: 'In mid-fi, the ingredients and the steps sat on separate screens, so a cook would have to flip back and forth mid-recipe. Our affinity notes called for instructions on one side and ingredients on the other, so nobody has to scroll back up. The story behind a dish was the whole point, so it got its own tab, kept optional because not every family has one written down.',
      images: [
        {
          src: '/images/kain-na/02-mid.webp',
          alt: 'Four mid-fi wireframes: recipe title with a Family History button, an ingredients list, numbered instructions and a family history page',
          width: 2400,
          height: 1765,
          caption: 'Mid-fi: the recipe as four separate screens.',
        },
        {
          src: '/images/kain-na/02.webp',
          alt: 'Hi-fi recipe page for Cebuano Pork Sisig: an ingredients card with a search button on the left, numbered steps with photos on the right',
          width: 2400,
          height: 1500,
          caption: 'Hi-fi: the ingredients sit beside the steps, with a review card underneath.',
        },
      ],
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
        alt: 'A recipe’s ingredients card with a search button, beside the Ingredient Glossary side panel showing photo cards for annatto, banana ketchup and bay leaves',
        width: 2014,
        height: 1792,
        caption: 'The search button on the ingredients card opens the glossary as a side panel.',
      },
    },
  ],

  finalProduct: [
    {
      src: '/images/kain-na/final-01.webp',
      alt: 'Home page rows of trending recipes and popular ingredients, beside the recipe pop-up for Cebuano Pork Sisig with its rating, location, time, servings, description and a View Recipe button',
      width: 2400,
      height: 1035,
      caption: 'Clicking a recipe card opens a pop-up with a preview before the full recipe.',
    },
    {
      src: '/images/kain-na/final-02.webp',
      alt: 'Recipe page for Cebuano Pork Sisig with the author, a Save Recipe button, Recipe Instructions and Family History tabs, a large photo, and the location, time and servings',
      width: 2400,
      height: 1500,
      caption: 'A recipe page, with Recipe Instructions and Family History tabs and a save button.',
    },
    {
      src: '/images/kain-na/final-03.webp',
      alt: 'Family History tab for Cebuano Pork Sisig: a family photo, a card for Lola Joy of the Banawa Family from Badian, Cebu, and the story behind the recipe',
      width: 2400,
      height: 1953,
      caption:
        'The Family History tab: who created the dish, where the family is from, and the story behind it.',
    },
    {
      src: '/images/kain-na/final-04.webp',
      alt: 'Ingredient Glossary page with a search bar and cards for Filipino ingredients, each listing two substitutes with rough prices',
      width: 2400,
      height: 1500,
      caption:
        'The ingredient glossary. Each card opens to show substitutes and what they roughly cost.',
    },
    {
      src: '/images/kain-na/final-05.webp',
      alt: 'Create New Recipe form with an image upload, recipe name, description, location of origin, servings, total time and an ingredients row',
      width: 2400,
      height: 1500,
      caption:
        'Creating a recipe: details, ingredients, instructions, then an optional family history.',
    },
    {
      src: '/images/kain-na/final-06.webp',
      alt: 'Profile of Kasey Banawa with a bio, a 5.0 average rating and three recipe cards',
      width: 2400,
      height: 1500,
      caption: 'A cook’s profile, with their recipes and average rating.',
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
    ],
  },

  reflection: {
    learned: [
      'Research turns into features when the notes stay specific. “Hard to find ingredients” became the glossary, and “keep the ingredients and steps together” became the pinned list.',
      'Splitting the user flows one per designer moved us fast, but the pages only felt like one site once they shared a component library.',
    ],
    next: [
      'Give the site a stronger visual identity.',
      'Add comments, follows and likes so people can see which recipes are catching on.',
      'Add more fields and photos to recipe steps and family histories, and let people customize a recipe’s layout.',
      'Add settings and profile customization.',
    ],
  },
};
