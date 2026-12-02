// @ts-check
import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';

// GitHub Pages serves a project site from /<repo-name>/. The deploy workflow
// sets BASE_PATH to that automatically; locally it is "/".
const base = process.env.BASE_PATH || '/';
const site = process.env.SITE_URL || 'https://example.github.io';

/**
 * Lets content authors write links like [Personas](/activities/personas)
 * without knowing the base path: any link starting with a single "/" gets the
 * base path added in front.
 */
function prefixBasePath() {
  const prefix = base.replace(/\/$/, '');
  /** @param {any} node */
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a') {
      const href = node.properties?.href;
      if (typeof href === 'string' && href.startsWith('/') && !href.startsWith('//')) {
        if (prefix && !href.startsWith(prefix + '/')) node.properties.href = prefix + href;
      }
    }
    node.children?.forEach(walk);
  };
  return () => walk;
}

/**
 * Links the first occurrence of each glossary term on a page to its entry in
 * the glossary, with a dotted underline (a.gloss). It skips headings, links,
 * code and diagrams, matches whole words in any case, and reads the terms from
 * src/data/glossary.yaml. An entry's id is its anchor on /glossary.
 */
function glossaryLinks() {
  const raw = readFileSync(new URL('./src/data/glossary.yaml', import.meta.url), 'utf8');
  /** @type {{ id: string, phrases: string[] }[]} */
  const entries = [];
  for (const block of raw.split(/^- id:/m).slice(1)) {
    const id = block.split('\n')[0].trim();
    const term = (block.match(/^\s+term:\s*"(.*)"\s*$/m) ?? [])[1];
    if (!id || !term) continue;
    // "MVP (minimum viable product)" and "Playback / showcase" are known by each name.
    const paren = (term.match(/\(([^)]*)\)/) ?? [])[1];
    const names = term.replace(/\([^)]*\)/, '').split(/\s+\/\s+/);
    entries.push({ id, phrases: [...names, ...(paren ? [paren] : [])].map((n) => n.trim()).filter(Boolean) });
  }
  /** @type {Map<string, string>} lower-case phrase to glossary id */
  const byPhrase = new Map();
  for (const e of entries) for (const p of e.phrases) byPhrase.set(p.toLowerCase(), e.id);
  const escapeRe = (/** @type {string} */ x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const phrases = [...byPhrase.keys()].sort((a, b) => b.length - a.length);
  const re = new RegExp(`(?<![\\w-])(${phrases.map(escapeRe).join('|')})(?:s|es)?(?![\\w-])`, 'i');
  const prefix = base.replace(/\/$/, '');
  const SKIP = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'a', 'code', 'pre', 'figure', 'script', 'style']);

  return () => (/** @type {any} */ tree) => {
    /** @type {Set<string>} */
    const seen = new Set();
    /** @param {any} node */
    const walk = (node) => {
      if (!node.children) return;
      /** @type {any[]} */
      const out = [];
      for (const child of node.children) {
        if (child.type === 'element') {
          if (!SKIP.has(child.tagName)) walk(child);
          out.push(child);
        } else if (child.type === 'text') {
          let rest = child.value;
          for (;;) {
            const m = re.exec(rest);
            if (!m) break;
            const id = byPhrase.get(m[1].toLowerCase());
            if (!id || seen.has(id)) {
              // Already linked: keep scanning after this match.
              out.push({ type: 'text', value: rest.slice(0, m.index + m[0].length) });
              rest = rest.slice(m.index + m[0].length);
              continue;
            }
            seen.add(id);
            if (m.index > 0) out.push({ type: 'text', value: rest.slice(0, m.index) });
            out.push({
              type: 'element',
              tagName: 'a',
              properties: { href: `${prefix}/glossary#${id}`, className: ['gloss'] },
              children: [{ type: 'text', value: m[0] }],
            });
            rest = rest.slice(m.index + m[0].length);
          }
          if (rest) out.push({ type: 'text', value: rest });
        } else out.push(child);
      }
      node.children = out;
    };
    walk(tree);
  };
}

/**
 * Turns ```mermaid code blocks into <pre class="mermaid"> inside a figure,
 * which src/lib/diagrams.ts draws as a diagram in the browser.
 */
function mermaidBlocks() {
  /** @param {any} node */
  const text = (node) => (node.type === 'text' ? node.value : (node.children ?? []).map(text).join(''));
  /** @param {any} node */
  const walk = (node) => {
    node.children?.forEach((/** @type {any} */ child, /** @type {number} */ i) => {
      const code = child.type === 'element' && child.tagName === 'pre' && child.children?.[0];
      const cls = code?.properties?.className;
      if (code?.tagName === 'code' && Array.isArray(cls) && cls.includes('language-mermaid')) {
        node.children[i] = {
          type: 'element',
          tagName: 'figure',
          properties: { className: ['diagram'] },
          children: [{ type: 'element', tagName: 'pre', properties: { className: ['mermaid'] }, children: [{ type: 'text', value: text(code) }] }],
        };
      } else walk(child);
    });
  };
  return () => walk;
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  markdown: {
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
    rehypePlugins: [mermaidBlocks(), glossaryLinks(), prefixBasePath()],
  },
});
