// ─────────────────────────────────────────────────────────────────────────────
// Content schema for Discovery Toolkit.
//
// Every page on the site is generated from the files in src/content and
// src/data. This file describes what fields each file must have. If a file is
// missing a field, or points at an activity/outcome that does not exist, the
// build fails and tells you which file and which field to fix.
//
// Maintainers: you rarely need to edit this file. Edit the Markdown/YAML files.
// ─────────────────────────────────────────────────────────────────────────────
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/** The six questions every discovery answers. Outcomes are filed under one. */
export const AREAS = ['together', 'why', 'who', 'what', 'how', 'when'] as const;

/** Who should be in the room. */
export const PEOPLE = [
  'sponsor',
  'business',
  'product',
  'ux',
  'tech',
  'users',
  'everyone',
] as const;

/** Activity groups: the intent behind a set of activities. */
const groups = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/groups' }),
  schema: z.object({
    title: z.string(),
    /** The question this group of activities answers, in plain words. */
    question: z.string(),
    /** Position in the list of groups (1 = first). */
    order: z.number(),
    /**
     * A sticky-note colour token from src/styles/global.css. Pick one from the
     * group's phase family (see "Colours" in CONTENT_GUIDE.md); `paper` is for
     * groups outside the phases, such as the daily rituals.
     */
    color: z.enum([
      'sun',
      'coral',
      'rose',
      'plum',
      'iris',
      'sky',
      'teal',
      'mint',
      'olive',
      'clay',
      'slate',
      'paper',
    ]),
    /** An icon name from https://lucide.dev/icons, e.g. target, users, lightbulb. */
    icon: z.string(),
  }),
});

/** Outcomes and artifacts: what a discovery leaves behind. */
const outcomes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/outcomes' }),
  schema: z.object({
    title: z.string(),
    /** Which of the six discovery questions this outcome answers. */
    area: z.enum(AREAS),
    /** One sentence: what this artifact is. */
    summary: z.string(),
    /** The activity we recommend to produce it. It must list this outcome in its `produces`. */
    recommended_activity: reference('activities'),
    /** Who relies on this artifact once discovery is over. */
    used_by: z.string(),
    also_known_as: z.array(z.string()).default([]),
  }),
});

/** Activities: the workshop exercises themselves. */
const activities = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/activities' }),
  schema: z.object({
    title: z.string(),
    group: reference('groups'),
    /** One sentence: what the activity does, for someone who has never run it. */
    summary: z.string(),
    /**
     * Where this activity usually sits in a discovery, from 0 (before the
     * workshop starts) to 100 (the very end). The plan builder orders by it.
     */
    sequence: z.number().min(0).max(100),
    /** Typical length in minutes when run with a group. */
    duration: z.number().positive(),
    /** How hard it is to facilitate well. */
    difficulty: z.enum(['easy', 'medium', 'hard']),
    people: z.array(z.enum(PEOPLE)).min(1),
    /** Outcomes this activity creates or updates. */
    produces: z.array(reference('outcomes')).default([]),
    /** Activities whose output this one genuinely cannot do without. */
    needs: z.array(reference('activities')).default([]),
    /** Other activities that reach a similar outcome, and when to prefer them. */
    alternatives: z
      .array(z.object({ activity: reference('activities'), when: z.string() }))
      .default([]),
    use_when: z.array(z.string()).min(1),
    skip_when: z.array(z.string()).default([]),
    materials: z.array(z.string()).default([]),
    /** Where the technique comes from: book, author, or practice. */
    origin: z.string().optional(),
    also_known_as: z.array(z.string()).default([]),
    /** Activity number in the Lean Inception toolkit, if it is one of the eleven. */
    lean_inception: z.number().optional(),
    /** Happens before the workshop days (interviews, reading). */
    prework: z.boolean().default(false),
    /**
     * A daily ritual rather than a one-off session. The plan builder places it
     * automatically: first-day-start (opens day one), day-start (opens every
     * later day), mid-day (after lunch on full days), day-end (closes every day).
     */
    ritual: z.enum(['first-day-start', 'day-start', 'mid-day', 'day-end']).optional(),
    /** A fill-in template, drawn on the activity page like a wall board. */
    // Four layouts: `board` (boxes on a grid; boxes can span columns and
    // rows), `matrix` (a 2x2 with axes), `table` (columns with example rows)
    // and `lanes` (steps across the top, rows down the side).
    template: z
      .object({
        kind: z.enum(['board', 'matrix', 'table', 'lanes']).default('board'),
        /** board: grid width, and the boxes in reading order. */
        columns: z.number().min(1).max(12).optional(),
        cells: z
          .array(
            z.object({
              title: z.string(),
              /** Fill-in order, drawn as a small circled numeral before the title. */
              order: z.number().int().positive().optional(),
              hint: z.string().optional(),
              span: z.number().min(1).max(12).default(1),
              rows: z.number().min(1).max(6).default(1),
              /** Example sticky notes for this box, written for FreshCart. */
              notes: z.array(z.string()).optional(),
            }),
          )
          .optional(),
        /** matrix: axes run low to high, left to right and bottom to top. */
        x_axis: z.object({ label: z.string(), low: z.string(), high: z.string() }).optional(),
        y_axis: z.object({ label: z.string(), low: z.string(), high: z.string() }).optional(),
        /** matrix: in the order top-left, top-right, bottom-left, bottom-right. */
        quadrants: z.array(z.object({ title: z.string(), hint: z.string().optional() })).length(4).optional(),
        /** matrix: example notes placed at x and y between 0 and 1. */
        notes: z.array(z.object({ text: z.string(), x: z.number().min(0).max(1), y: z.number().min(0).max(1) })).optional(),
        /** table: column headings, and example rows (use "" for an empty cell). */
        headers: z.array(z.string()).optional(),
        rows: z.array(z.array(z.string())).optional(),
        /** lanes: the steps across the top, and the rows down the side. */
        steps: z.array(z.string()).optional(),
        /** lanes: `notes` are example stickies, one per step ("" for none). */
        lanes: z
          .array(z.object({ title: z.string(), hint: z.string().optional(), notes: z.array(z.string()).optional() }))
          .optional(),
        caption: z.string().optional(),
        /** Where this template comes from. */
        source: z
          .object({ name: z.string(), author: z.string().optional(), url: z.url().optional() })
          .optional(),
        /** Ready-made versions to copy or print. Every link must be checked. */
        downloads: z
          .array(
            z.object({
              label: z.string(),
              url: z.url(),
              tool: z.enum(['miro', 'mural', 'figjam', 'pdf', 'web']).default('web'),
            }),
          )
          .default([]),
      })
      .superRefine((t, ctx) => {
        const need = (ok: unknown, msg: string) => !ok && ctx.addIssue({ code: 'custom', message: msg });
        if (t.kind === 'board') need(t.columns && t.cells?.length, 'A board template needs columns and cells');
        if (t.kind === 'matrix') need(t.x_axis && t.y_axis && t.quadrants, 'A matrix template needs x_axis, y_axis and quadrants');
        if (t.kind === 'table') {
          need(t.headers?.length, 'A table template needs headers');
          for (const r of t.rows ?? []) need(r.length === t.headers?.length, `Each table row needs ${t.headers?.length} cells: ${r.join(' | ')}`);
        }
        if (t.kind === 'lanes') need(t.steps?.length && t.lanes?.length, 'A lanes template needs steps and lanes');
      })
      .optional(),
  }),
});

/** Sample plans: ready-made agendas people can copy and adapt. */
const plans = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/plans' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** One of the ids in src/data/discovery-types.yaml */
    discovery_type: reference('discoveryTypes'),
    length: z.string(),
    /** Whether the plan runs in half-day or full-day sessions. */
    mode: z.enum(['half', 'full']).default('half'),
    order: z.number().default(50),
    days: z.array(
      z.object({
        title: z.string(),
        focus: z.string().optional(),
        sessions: z.array(reference('activities')),
      }),
    ),
  }),
});

/** The kinds of discovery the plan builder offers as a starting point. */
const discoveryTypes = defineCollection({
  loader: file('./src/data/discovery-types.yaml'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Position in the plan builder's list (1 = first, and the default). */
    order: z.number(),
    /** Typical number of workshop days; the plan builder starts from this. One of 1, 3, 5, 10. */
    suggested_days: z.union([z.literal(1), z.literal(3), z.literal(5), z.literal(10)]),
    examples: z.array(z.string()).default([]),
    /** Outcomes you should not leave without. Ticked by default, so keep them within suggested_days. */
    essential: z.array(reference('outcomes')),
    /** Outcomes worth adding if you have time. Shown but not ticked. */
    helpful: z.array(reference('outcomes')).default([]),
  }),
});

/** Books, articles, videos and tools for learning more. */
const resources = defineCollection({
  loader: file('./src/data/resources.yaml'),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    type: z.enum(['book', 'article', 'video', 'tool', 'course', 'podcast']),
    url: z.string().url().optional(),
    year: z.number().optional(),
    summary: z.string(),
    level: z.enum(['start-here', 'practitioner', 'deep-dive']),
    activities: z.array(reference('activities')).default([]),
    groups: z.array(reference('groups')).default([]),
  }),
});

/** Plain-language definitions of discovery jargon. */
const glossary = defineCollection({
  loader: file('./src/data/glossary.yaml'),
  schema: z.object({
    term: z.string(),
    meaning: z.string(),
    see: z.string().optional(),
  }),
});

export const collections = {
  groups,
  outcomes,
  activities,
  plans,
  discoveryTypes,
  resources,
  glossary,
};
