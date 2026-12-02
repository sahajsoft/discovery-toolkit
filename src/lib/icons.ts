// Inline SVG icons from Lucide (https://lucide.dev, ISC licence), read at
// build time so pages ship plain SVG and no JavaScript.
// To use a different icon, find its name on lucide.dev/icons and use that.
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), 'node_modules', 'lucide-static', 'icons');
const cache = new Map<string, string>();

export function iconExists(name: string): boolean {
  return fs.existsSync(path.join(DIR, `${name}.svg`));
}

/** Returns the SVG markup for a Lucide icon, sized to the surrounding text. */
export function iconSvg(name: string, className = 'icon'): string {
  let raw = cache.get(name);
  if (!raw) {
    const file = path.join(DIR, `${name}.svg`);
    if (!fs.existsSync(file)) {
      throw new Error(`Unknown icon "${name}". Pick a name from https://lucide.dev/icons`);
    }
    raw = fs
      .readFileSync(file, 'utf8')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    cache.set(name, raw);
  }
  return raw
    .replace(/class="[^"]*"/, `class="${className}" aria-hidden="true" focusable="false"`)
    .replace(/width="24"/, 'width="1em"')
    .replace(/height="24"/, 'height="1em"');
}

/** Icons for fixed parts of the site (not set in content files). */
export const UI_ICONS = {
  time: 'clock',
  difficulty: 'gauge',
  people: 'users',
  produces: 'file-check',
  leanInception: 'sticky-note',
  useWhen: 'circle-check',
  skipWhen: 'circle-x',
  alternatives: 'shuffle',
  order: 'route',
  materials: 'pencil-ruler',
  origin: 'book-marked',
  book: 'book-open',
  video: 'circle-play',
  article: 'newspaper',
  tool: 'layout-template',
  podcast: 'mic',
  course: 'graduation-cap',
} as const;
