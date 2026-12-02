// Renders illustrations to one PNG contact sheet for checking.
// Usage: node scripts/preview-illustrations.mjs . <out.png> [activities/<id> ...]   (default: all)
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
const [root, out, ...want] = process.argv.slice(2);
const COLORS = { sun:'#ffc533', coral:'#ffa585', rose:'#f6abc6', plum:'#cfaeea', iris:'#aeb8f6', sky:'#95d3f4', teal:'#84d8cb', mint:'#b9e7a5', olive:'#d9dc8a', clay:'#ebc6a2', slate:'#c6cfdb', paper:'#ffffff' };
const mix = (hex, p, base='#ffffff') => { const h=(s)=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)); const a=h(hex), b=h(base); return '#'+a.map((v,i)=>Math.round(v*p+b[i]*(1-p)).toString(16).padStart(2,'0')).join(''); };
const groupColor = {};
for (const f of readdirSync(join(root,'src/content/groups'))) { const m = readFileSync(join(root,'src/content/groups',f),'utf8').match(/^color:\s*(\w+)/m); groupColor[f.replace('.md','')] = m?.[1] ?? 'slate'; }
const colorOf = (kind, id) => { const f = join(root,'src/content', kind, id + '.md'); if (!existsSync(f)) return 'slate'; const t = readFileSync(f,'utf8'); if (kind==='activities') return groupColor[t.match(/^group:\s*([\w-]+)/m)?.[1]] ?? 'slate'; const rec = t.match(/^recommended_activity:\s*([\w-]+)/m)?.[1]; return rec ? colorOf('activities', rec) : 'slate'; };
let items = want.length ? want : ['activities','outcomes'].flatMap(k => existsSync(join(root,'src/illustrations',k)) ? readdirSync(join(root,'src/illustrations',k)).filter(f=>f.endsWith('.svg')).map(f=>`${k}/${f.slice(0,-4)}`) : []);
const W=300,H=128,LBL=18,COLS=3,GAP=12;
const cells = items.map((it,i)=>{ const [kind,id]=it.split('/'); const svg = readFileSync(join(root,'src/illustrations',kind,id+'.svg'),'utf8').replace(/<\?xml[^>]*>/,''); const c = COLORS[colorOf(kind,id)];
  const x=(i%COLS)*(W+GAP)+GAP, y=Math.floor(i/COLS)*(H+LBL+GAP)+GAP;
  const style = `.i-ink{fill:none;stroke:#1a2340;stroke-width:2.5}.i-thin{fill:none;stroke:#4d5673;stroke-width:1.5}.i-paper{fill:#fff;stroke:#1a2340;stroke-width:2.5}.i-note{fill:${c};stroke:#1a2340;stroke-width:2.5}.i-soft{fill:${mix(c,.45)};stroke:#1a2340;stroke-width:2.5}.i-hl{fill:#ffe45c}.i-pos{fill:#b9e7a5;stroke:#1a2340;stroke-width:2.5}.i-neg{fill:#ffa585;stroke:#1a2340;stroke-width:2.5}.i-dot{fill:#1a2340}.i-hand{font-family:Kalam,'Comic Sans MS',cursive;fill:#1a2340}.i-dash{stroke-dasharray:5 6}*{stroke-linecap:round;stroke-linejoin:round}`;
  const scoped = style.replace(/(^|})([^{}]+)\{/g, (m, b, sel) => `${b}${sel.split(',').map(x => `#t${i} ${x.trim()}`).join(',')}{`);
  const inner = svg.replace(/<svg[^>]*>/, `<svg id="t${i}" x="0" y="0" width="${W}" height="${H}" viewBox="0 0 300 128"><style>${scoped}</style>`);
  return `<g transform="translate(${x},${y})"><rect width="${W}" height="${H}" fill="${mix(c,.32)}"/>${inner}<text x="2" y="${H+14}" font-family="Helvetica" font-size="12" fill="#333">${it}</text></g>`; });
const rows = Math.ceil(items.length/COLS);
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${COLS*(W+GAP)+GAP}" height="${rows*(H+LBL+GAP)+GAP}"><rect width="100%" height="100%" fill="#f5f7fa"/>${cells.join('')}</svg>`;
writeFileSync(out.replace(/\.png$/,'.svg'), sheet);
execFileSync('rsvg-convert', ['-z','1.5','-o', out, out.replace(/\.png$/,'.svg')]);
console.log(`rendered ${items.length} → ${out}`);
