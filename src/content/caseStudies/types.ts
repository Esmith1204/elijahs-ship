/**
 * The shape of a case study. Each project gets one file in this folder
 * (grouper.ts, needle.ts, ...) that fills this in.
 *
 * Writing rules
 * - Any text that starts with "TODO" shows on the page as a dashed, labelled
 *   placeholder, so gaps are easy to spot. Replace it when you have the real thing.
 * - Never invent numbers, quotes or research. Leave the TODO instead.
 * - Write in first person ("I"), not "we", for what you did.
 * - Images live in public/images/<project>/. Until a file exists the page
 *   shows a placeholder naming the file it is waiting for.
 *
 * Title, one-line summary, tags and live link come from ../projects.ts.
 */

import type { ProjectImage } from '../projects';

/** An image with a caption. Every case study image needs one. */
export type CaseImage = ProjectImage & {
  caption: string;
};

export type Insight = {
  title: string;
  body: string;
};

export type Decision = {
  title: string;
  /** The options I weighed, one per line. Shown only when there are two or more. */
  options: string[];
  /** What I picked. */
  choice: string;
  /** Why it won. */
  why: string;
  /** One screenshot. */
  image?: CaseImage;
  /**
   * Several screenshots, stacked. If they all share the same caption it is
   * shown once, under the last one.
   */
  images?: CaseImage[];
};

export type Stat = {
  /** Big number, e.g. "$11,000" or "470". */
  value: string;
  /** What it counts, e.g. "settled between friends". */
  label: string;
};

/** The sections of a case study, in page order. */
export type CaseSectionId =
  | 'overview'
  | 'demo'
  | 'problem'
  | 'role'
  | 'research'
  | 'decisions'
  | 'final-product'
  | 'results'
  | 'reflection';

export type CaseStudy = {
  /** Must match the project's slug in ../projects.ts. */
  slug: string;

  /**
   * Optional: your own heading for any section, so each case study reads like
   * its own story instead of the same form. Sections you leave out use the
   * default ("The problem", "My role", ...). The table of contents always
   * keeps the short default names.
   *
   * e.g. headings: { problem: 'Trips live in the group chat' }
   */
  headings?: Partial<Record<CaseSectionId, string>>;

  /** Full-width mockup at the top. */
  hero: CaseImage;

  /** The meta row under the title. */
  meta: {
    role: string;
    timeline: string;
    team: string;
    platform: string;
    tools: string[];
  };

  /** The overview: the problem, what I did, the result. Shown as three short paragraphs. */
  tldr: {
    problem: string;
    did: string;
    result: string;
  };

  /** Optional demo video (e.g. for apps behind a login). */
  demo?: {
    /** Path under /public, e.g. "/images/needle/demo.mp4". */
    src: string;
    /** Still frame shown before playing. */
    poster?: string;
    caption: string;
  };

  problem: {
    /** One or two sentences. */
    statement: string;
    /** Who it is for. */
    audience: string;
    /** Extra paragraphs, optional. */
    details?: string[];
    images?: CaseImage[];
  };

  role: {
    /** What I owned, one item per line. */
    mine: string[];
    /** What teammates owned, if anyone. */
    team?: string[];
  };

  research: {
    /** How I learned about the problem (interviews, surveys, competitive audit...). */
    methods: string[];
    /** Who I talked to, and how many. */
    participants: string;
    /** 2 to 4 key insights. */
    insights: Insight[];
    images?: CaseImage[];
  };

  /** 2 to 4 key decisions. */
  decisions: Decision[];

  /**
   * Optional "Final Product" section: screenshots of the finished work, shown
   * full width in order. If they all share a caption it is shown once.
   */
  finalProduct?: CaseImage[];

  results: {
    stats: Stat[];
    notes?: string[];
  };

  reflection: {
    learned: string[];
    next: string[];
  };
};
