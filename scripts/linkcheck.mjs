// Checks every internal link in a built site resolves to a page.
// Usage: node scripts/linkcheck.mjs dist /<base-path>   (or: npm run linkcheck)
import fs from 'node:fs'; import path from 'node:path';
const dist = process.argv[2], base = process.argv[3] || '';
const files = []; (function walk(d){ for (const f of fs.readdirSync(d)) { const p = path.join(d,f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p);} })(dist);
const bad = new Map();
for (const f of files) {
  const html = fs.readFileSync(f,'utf8');
  for (const m of html.matchAll(/href="([^"#?]*)(?:[#?][^"]*)?"/g)) {
    let h = m[1]; if (!h || /^(https?:|mailto:|\/\/)/.test(h)) continue;
    if (!h.startsWith('/')) continue;
    if (base && !h.startsWith(base)) { bad.set(`${h} (missing base)`, f); continue; }
    const rel = h.slice(base.length).replace(/\/$/,'');
    const cands = [path.join(dist, rel), path.join(dist, rel, 'index.html'), path.join(dist, rel + '.html')];
    if (!cands.some(c => fs.existsSync(c) && (fs.statSync(c).isFile()))) bad.set(h, f.replace(dist,''));
  }
}
console.log(files.length, 'pages checked;', bad.size, 'broken');
for (const [h,f] of bad) console.log(' ', h, '<-', f);
process.exitCode = bad.size ? 1 : 0;
