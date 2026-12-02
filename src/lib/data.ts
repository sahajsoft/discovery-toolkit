// Loads every collection once and joins them, so pages can ask simple
// questions ("which activities produce this outcome?") without repeating
// lookups. Also runs the cross-file checks the schema cannot express.
import { getCollection, type CollectionEntry } from 'astro:content';
import { iconExists } from './icons';
import { activityArt } from './illustrations';

export type Activity = CollectionEntry<'activities'>;
export type Outcome = CollectionEntry<'outcomes'>;
export type Group = CollectionEntry<'groups'>;
export type Plan = CollectionEntry<'plans'>;
export type Resource = CollectionEntry<'resources'>;
export type DiscoveryType = CollectionEntry<'discoveryTypes'>;

/** The six questions a discovery answers, in the order we present them. */
export const AREA_META = {
  together: {
    icon: 'messages-square',
    title: 'Together',
    question: 'Are we aligned, and do we know who decides?',
    blurb: 'Shared understanding of scope, people and ways of working, so the group can make decisions.',
  },
  why: {
    icon: 'compass',
    title: 'Why',
    question: 'Why are we doing this, and how will we know it worked?',
    blurb: 'The business reasons, the measures of success, and what matters most when something has to give.',
  },
  who: {
    icon: 'user-round',
    title: 'Who',
    question: 'Who are we building for, and what is their world like?',
    blurb: 'The people who will use the product, how they work today, and how that should change.',
  },
  what: {
    icon: 'package',
    title: 'What',
    question: 'What are we building first, and what are we not?',
    blurb: 'The product vision, its boundaries, the features, and the slice that becomes the MVP.',
  },
  how: {
    icon: 'wrench',
    title: 'How',
    question: 'How will we build it, and what must it withstand?',
    blurb: 'The systems today, the target architecture, the qualities it needs, and the key technical decisions.',
  },
  when: {
    icon: 'calendar-clock',
    title: 'When',
    question: 'When will it arrive, with whom, at what cost and risk?',
    blurb: 'Estimates, releases, milestones, team, budget, and the risks and assumptions behind them.',
  },
} as const;
export type Area = keyof typeof AREA_META;
export const AREA_ORDER = Object.keys(AREA_META) as Area[];

/**
 * The broad phases a discovery moves through. Groups are placed into a phase
 * by their id; a group not listed here appears in the last phase.
 */
export const PHASES = [
  { id: 'align', title: 'Align', blurb: 'Agree why we are here and who decides.', groups: ['kick-off', 'vision', 'goals'] },
  { id: 'understand', title: 'Understand', blurb: 'Learn about the people and the systems as they are today.', groups: ['users', 'current-state'] },
  { id: 'shape', title: 'Shape', blurb: 'Imagine the future product and how it will be built.', groups: ['solution', 'tech'] },
  { id: 'decide', title: 'Decide', blurb: 'Choose what comes first and face the risks.', groups: ['prioritise', 'risks'] },
  { id: 'plan', title: 'Plan and hand over', blurb: 'Turn decisions into a plan and share it.', groups: ['delivery', 'playback'] },
] as const;
export type PhaseId = (typeof PHASES)[number]['id'];

/**
 * Each phase is a colour family, and its groups take their sticky-note colours
 * from it: Align warm (sun, coral, rose), Understand violet (plum, iris), Shape
 * blue-green (sky, teal), Decide green (mint, olive), Plan neutral (clay,
 * slate). This is the one colour that stands for the whole phase, for places
 * such as the activities jump bar. Groups outside the phases (rituals) are
 * plain paper with a dashed outline. See "Colours" in CONTENT_GUIDE.md.
 */
export const PHASE_COLOR: Record<PhaseId, string> = {
  align: 'sun',
  understand: 'plum',
  shape: 'sky',
  decide: 'mint',
  plan: 'slate',
};
/** The colour token for activities that run every day, outside the phases. */
export const EVERY_DAY_COLOR = 'paper';

let cache: Awaited<ReturnType<typeof load>> | undefined;

async function load() {
  const [activities, outcomes, groups, plans, resources, discoveryTypes, glossary] = await Promise.all([
    getCollection('activities'),
    getCollection('outcomes'),
    getCollection('groups'),
    getCollection('plans'),
    getCollection('resources'),
    getCollection('discoveryTypes'),
    getCollection('glossary'),
  ]);

  activities.sort((a, b) => a.data.sequence - b.data.sequence || a.data.title.localeCompare(b.data.title));
  groups.sort((a, b) => a.data.order - b.data.order);
  plans.sort((a, b) => a.data.order - b.data.order);
  glossary.sort((a, b) => a.data.term.localeCompare(b.data.term));

  const activityById = new Map(activities.map((a) => [a.id, a]));
  const outcomeById = new Map(outcomes.map((o) => [o.id, o]));
  const groupById = new Map(groups.map((g) => [g.id, g]));

  // Cross-file checks. Failing the build here is kinder than a broken page.
  const problems: string[] = [];
  for (const o of outcomes) {
    const rec = activityById.get(o.data.recommended_activity.id);
    if (rec && !rec.data.produces.some((p) => p.id === o.id)) {
      problems.push(
        `Outcome "${o.id}" recommends activity "${rec.id}", but that activity does not list "${o.id}" in its produces.`,
      );
    }
  }
  for (const g of groups) {
    if (!iconExists(g.data.icon)) {
      problems.push(`Group "${g.id}" uses icon "${g.data.icon}", which does not exist. Pick one from https://lucide.dev/icons`);
    }
  }
  for (const a of activities) {
    if (!activityArt(a.id)) {
      problems.push(
        `Activity "${a.id}" has no card illustration. Draw src/illustrations/activities/${a.id}.svg (see the README in that folder).`,
      );
    }
  }
  if (problems.length) {
    throw new Error('Content check failed:\n  - ' + problems.join('\n  - '));
  }

  /** Activities that produce an outcome, recommended one first. */
  const producersOf = (outcomeId: string) => {
    const o = outcomeById.get(outcomeId);
    const list = activities.filter((a) => a.data.produces.some((p) => p.id === outcomeId));
    const rec = o?.data.recommended_activity.id;
    return list.sort((a, b) => Number(b.id === rec) - Number(a.id === rec));
  };

  /** Activities that list this one in `needs` (they come after it). */
  const neededBy = (activityId: string) =>
    activities.filter((a) => a.data.needs.some((n) => n.id === activityId));

  /** Activities that list this one as an alternative. */
  const alternativeOf = (activityId: string) =>
    activities.filter((a) => a.data.alternatives.some((alt) => alt.activity.id === activityId));

  const activitiesIn = (groupId: string) => activities.filter((a) => a.data.group.id === groupId);

  const resourcesFor = (opts: { activity?: string; group?: string }) =>
    resources.filter(
      (r) =>
        (opts.activity && r.data.activities.some((x) => x.id === opts.activity)) ||
        (opts.group && r.data.groups.some((x) => x.id === opts.group)),
    );

  /** The phase a group belongs to, or undefined for groups that run every day (rituals). */
  const phaseOf = (groupId: string) => PHASES.find((p) => (p.groups as readonly string[]).includes(groupId));
  /** Groups that are not part of any phase, such as daily rituals. */
  const everyDayGroups = groups.filter((g) => !phaseOf(g.id));

  return {
    activities,
    outcomes,
    groups,
    plans,
    resources,
    discoveryTypes,
    glossary,
    activityById,
    outcomeById,
    groupById,
    producersOf,
    neededBy,
    alternativeOf,
    activitiesIn,
    resourcesFor,
    phaseOf,
    everyDayGroups,
  };
}

export async function data() {
  cache ??= await load();
  return cache;
}

/** "1 activity", "5 activities": a count with its noun. */
export const countOf = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/**
 * What you do: the five phases, each with its groups and how many activities
 * each group holds. Drawn as the wall on the home page and in the guide.
 */
export async function phaseWall() {
  const d = await data();
  return PHASES.map((p) => ({
    ...p,
    groups: p.groups
      .map((id) => d.groupById.get(id))
      .filter((g): g is Group => Boolean(g))
      .map((group) => ({ group, activities: d.activitiesIn(group.id).length })),
  }));
}

/** What you leave with: the six areas of outcomes, each with how many outcomes it holds. */
export async function outcomeAreas() {
  const d = await data();
  return AREA_ORDER.map((area) => ({
    area,
    ...AREA_META[area],
    outcomes: d.outcomes.filter((o) => o.data.area === area).length,
  }));
}

export function formatMinutes(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export const PEOPLE_LABEL: Record<string, string> = {
  sponsor: 'Sponsor',
  business: 'Business',
  product: 'Product',
  ux: 'UX',
  tech: 'Tech',
  users: 'Real users',
  everyone: 'Everyone',
};

/** Template layouts in plain words, for lists that show what kind of wall an activity uses. */
export const TEMPLATE_KIND_LABEL: Record<string, string> = {
  board: 'Board of boxes',
  matrix: '2×2 grid',
  table: 'Table',
  lanes: 'Map with rows',
};

export const DIFFICULTY_LABEL: Record<string, string> = {
  easy: 'Easy to run',
  medium: 'Needs some practice',
  hard: 'Needs an experienced facilitator',
};
