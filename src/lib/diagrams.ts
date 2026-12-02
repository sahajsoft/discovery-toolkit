// Draws ```mermaid blocks from the content as diagrams. Loaded only on pages
// that have one. Every flowchart gets the shared classes below, so content can
// write `:::person` or `:::pain` without defining colours.
import mermaid from 'mermaid';

const INK = '#1a2340';
const box = (fill: string, extra = '') => `fill:${fill},stroke:${INK},stroke-width:2px,color:${INK}${extra}`;

/** Shared node styles. Documented in CONTENT_GUIDE.md. */
const CLASSES: Record<string, string> = {
  person: box('#ffd84d'), // a user or role (C4 person, impact-map actor)
  system: box('#95d3f4'), // something we build or change
  existing: box('#c6cfdb'), // something that exists today and stays
  external: box('#ffffff', ',stroke-dasharray:6 4'), // owned by someone else
  db: box('#b9e7a5'), // a database or data store
  pain: box('#ffa585'), // a red flag, pain point or failure path
  event: box('#ffc48a'), // a domain event (EventStorming)
  hotspot: box('#f6abc6'), // an open question or conflict
  goal: box('#ffe45c'), // a goal or decision point
  impact: box('#84d8cb'), // a change in behaviour (impact map)
  feature: box('#ffffff'), // a feature or deliverable
  step: box('#aeb8f6'), // a step in a process or pipeline
};
const CLASS_DEFS = Object.entries(CLASSES)
  .map(([name, style]) => `  classDef ${name} ${style}`)
  .join('\n');

export async function renderDiagrams(blocks: NodeListOf<HTMLElement>) {
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    fontFamily: '"Atkinson Hyperlegible Next", "Atkinson Hyperlegible", system-ui, sans-serif',
    themeVariables: {
      fontSize: '15px',
      primaryColor: '#ffffff',
      primaryBorderColor: INK,
      primaryTextColor: INK,
      lineColor: INK,
      textColor: INK,
      clusterBkg: '#f5f7fa',
      clusterBorder: '#c6cfdb',
      edgeLabelBackground: '#ffffff',
    },
    flowchart: { curve: 'basis', padding: 14, nodeSpacing: 36, rankSpacing: 36 },
    themeCSS: '.flowchart-link, .messageLine0, .messageLine1 { stroke-width: 2px; }',
  });
  for (const pre of blocks) {
    const src = pre.textContent ?? '';
    // Add the shared classes straight after the "flowchart LR" line.
    pre.textContent = /^\s*(flowchart|graph)\b/.test(src) ? src.replace(/^(\s*(?:flowchart|graph)[^\n]*)/, `$1\n${CLASS_DEFS}`) : src;
  }
  try {
    await mermaid.run({ nodes: [...blocks] });
  } catch (err) {
    console.error(err);
  } finally {
    blocks.forEach((b) => b.setAttribute('data-processed', 'true'));
  }
}
