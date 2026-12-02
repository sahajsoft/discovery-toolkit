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

/**
 * The same drawing as ink on plain paper: every filled shape becomes white
 * paper and the highlighter becomes a thin line. Colour on the site means
 * "activity group", so outcomes (what you leave with) carry none.
 */
const onPaper = (svg: string) =>
  svg.replace(/\bi-(note|soft|pos|neg)\b/g, 'i-paper').replace(/\bi-hl\b/g, 'i-thin');

/** The drawing for an activity, if one exists. */
export const activityArt = (id: string) => art.get(`activities/${id}`);

/**
 * An outcome's own drawing, or else the drawing of the activity that makes it,
 * always on plain paper. Show it inside an element that sets `--note: #fff`,
 * so the panel behind it is white paper too.
 */
export const outcomeArt = (id: string, recommendedActivity: string) => {
  const svg = art.get(`outcomes/${id}`) ?? art.get(`activities/${recommendedActivity}`);
  return svg && onPaper(svg);
};

/** A larger drawing used inside the guide (src/illustrations/guide/<id>.svg). */
export const guideArt = (id: string) => art.get(`guide/${id}`);
