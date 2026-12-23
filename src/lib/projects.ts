export const SELECTED_PROJECT_SLUGS = ['bjjgym', 'indoeuromap', 'gcontext'] as const;

// Keep old project posts out of essays and RSS without changing their URLs.
export const HISTORICAL_PROJECT_SLUGS = ['everythingiscontext', 'contextagora', 'bjjgym', 'packdensack'] as const;
export const PROJECT_SLUGS = [...new Set([...HISTORICAL_PROJECT_SLUGS, ...SELECTED_PROJECT_SLUGS])];
export const projectSlugSet = new Set<string>(PROJECT_SLUGS);
export const isProjectSlug = (slug: string): boolean => projectSlugSet.has(slug);

export const selectedProjects = [
  {
    slug: 'bjjgym', name: 'BJJGym', category: 'Travel & training', url: 'https://bjjgym.com',
    purpose: 'Find a BJJ gym. Wherever you travel.',
    description: 'Find Brazilian jiu-jitsu gyms around the world and choose where to train.',
    problem: 'Gym listings often lack useful details about training styles, cleanliness, teachers, and training level.',
    solution: 'Use AI to extract labels from public reviews, such as no-gi, clean, good teacher, and high level. Show these details for each gym.',
  },
  {
    slug: 'indoeuromap', name: 'IndoEuroMap', category: 'Places & data', url: 'https://indoeuromap.com',
    purpose: 'Explore a city. See its local patterns.',
    description: 'A map of area profiles built from public place and review data.',
    problem: 'Scattered place and review data are hard to understand at the neighbourhood level.',
    solution: 'Combine public signals into area profiles and show them on a map. These profiles do not establish an individual’s ethnicity or culture.',
  },
  {
    slug: 'gcontext', name: 'gcontext', category: 'Agent context', url: 'https://gcontext.ai',
    purpose: 'A new session. The knowledge stays.',
    description: 'Shared, structured context for AI agents across sessions.',
    problem: 'Useful knowledge gets lost between sessions or stays scattered across tools.',
    solution: 'Store knowledge, connections, and procedures in plain files that agents can load and update through MCP.',
  },
] as const;

// ---------- Project cards (2026-11-22) ----------
// Every project on the site, defined once. The home cards, the /work page and the Jev answer cards all read from here.
// Bernat picks the projects, their order and their words. Change a line here and it changes everywhere.

export type Project = {
  name: string;
  /** One plain sentence: what it does, for someone who does not code. */
  line: string;
  /** Where the card goes. External sites open in a new tab. */
  href: string;
  /** Short name of the destination, for screen readers ("opens GitHub"). */
  where: string;
  /** A screenshot for the larger Jev answer cards. */
  image: string;
  alt: string;
  /** A story page on this site, when there is one (/maat, /gcontext). */
  door?: string;
  /** The picture on the /work card, when it differs from image (a logo). */
  thumb?: string;
  /** contain: show the whole picture centred on its own colour (logos). Default: cover from the top left (screenshots). */
  thumbFit?: 'cover' | 'contain';
  thumbBg?: string;
};

export const PROJECTS = {
  gcontext: {
    name: 'gcontext',
    line: 'A handbook your AI agent reads before it starts. It grows after each session, shows what a session read, and scores how well your project is set up.',
    // The card opens the product site until the page on this site is rebuilt (2026-12-24). The ask box still uses door.
    href: 'https://gcontext.ai', where: 'gcontext.ai',
    image: '/images/ask/gcontext.png', alt: 'The gcontext website',
    door: '/gcontext',
  },
  showcontext: {
    name: 'show-context',
    line: 'Shows everything your AI agent read before it answered, and how much space each part took.',
    href: 'https://github.com/bernatsampera/show-context', where: 'GitHub',
    image: '/images/ask/show-context.png', alt: 'The show-context page: what loaded at session start and each read, sized by tokens',
  },
  contexthealth: {
    name: 'context-health',
    line: 'Scores how well a project is set up for AI agents, and tells you what to fix.',
    href: 'https://github.com/bernatsampera/context-health', where: 'GitHub',
    image: '/images/ask/context-health.png', alt: 'A context-health report: a score of 76, four questions and a map of context files',
  },
  maat: {
    name: 'MAAT',
    line: 'I build the AI of a company that makes software for martial arts gyms: an agent that is live for all its gyms, around 600, and the shared knowledge of the company.',
    // The card opens the Admin Agent article until the page on this site is rebuilt (2026-12-24). The ask box still uses door.
    href: '/posts/how-we-built-the-maat-admin-agent', where: 'the Admin Agent article',
    image: '/images/ask/maat.jpg', alt: 'A MAAT screen that turns a schedule picture into classes',
    door: '/maat',
    thumb: '/images/ask/maat-logo.png', thumbFit: 'contain', thumbBg: '#000000',
  },
  eventdeepresearch: {
    name: 'event-deep-research',
    line: 'A research agent that turns the life of a historical figure into a timeline. Open source, 250+ stars.',
    href: 'https://github.com/bernatsampera/event-deep-research', where: 'GitHub',
    image: '/images/ask/event-deep-research.png', alt: 'The event-deep-research repository on GitHub, with 258 stars',
  },
  bjjgym: {
    name: 'BJJGym',
    line: 'Find a Brazilian jiu-jitsu gym wherever you travel.',
    href: 'https://bjjgym.com', where: 'bjjgym.com',
    image: '/images/ask/bjjgym.webp', alt: 'The BJJGym map of gyms in New York',
  },
  indoeuromap: {
    name: 'IndoEuroMap',
    line: 'An early map of how multicultural a place is.',
    href: 'https://indoeuromap.com', where: 'indoeuromap.com',
    image: '/images/ask/indoeuromap.png', alt: 'The IndoEuroMap home page',
  },
} satisfies Record<string, Project>;

export type ProjectId = keyof typeof PROJECTS;

/** Every project, in the order the home page and /work show them. One list for both pages. */
// show-context and context-health are parts of gcontext now. Their entries stay above for the Jev answer cards.
export const PROJECT_ORDER: ProjectId[] = ['gcontext', 'maat', 'eventdeepresearch', 'bjjgym', 'indoeuromap'];
export const HOME_PROJECTS = PROJECT_ORDER;
export const WORK_PROJECTS = PROJECT_ORDER;
