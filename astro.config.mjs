// @ts-check
import { defineConfig } from 'astro/config';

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
    rehypePlugins: [prefixBasePath(), mermaidBlocks()],
  },
});
