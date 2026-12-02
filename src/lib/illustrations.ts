// Hand-drawn illustrations for cards, one SVG file per activity or outcome.
// See src/illustrations/README.md for how they are drawn.
const files = import.meta.glob('../illustrations/*/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>;

const art = new Map<string, string>();
for (const [path, svg] of Object.entries(files)) {
  const [, kind, file] = path.match(/illustrations\/(\w+)\/([\w-]+)\.svg$/)!;
  art.set(`${kind}/${file}`, svg.replace(/<\?xml[^>]*>\s*/, '').replace('<svg', '<svg aria-hidden="true" focusable="false"'));
}

/** The drawing for an activity, if one exists. */
export const activityArt = (id: string) => art.get(`activities/${id}`);

/** An outcome's own drawing, or else the drawing of the activity that makes it. */
export const outcomeArt = (id: string, recommendedActivity: string) =>
  art.get(`outcomes/${id}`) ?? art.get(`activities/${recommendedActivity}`);
