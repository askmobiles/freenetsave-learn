// Each page lives in src/content/pages/<address>/page.html.
// Shared parts (top, header, footer) live once in src/partials and are put back in at build time.
import top from '../partials/top.html?raw';
import header from '../partials/header.html?raw';
import headerB from '../partials/header-b.html?raw';
import footer from '../partials/footer.html?raw';
import { sameLevelText, shortTitleBit, worldLine } from './world';
import { applyNav } from './nav';
const files = import.meta.glob('../content/pages/**/page.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const parts: Record<string, string> = { top, header, 'header-b': headerB, footer };
export function allPages() {
  return Object.keys(files).map((k) => {
    const dir = k.replace('../content/pages/', '').replace('/page.html', '');
    return { slug: dir === '_home' ? undefined : dir, dir };
  });
}
// Worldwide school-year labels: only on Math-style subjects that are the same around the world.
// English and Science get them; French, Geography and History stay Canada only.
const WORLD_SUBJECTS = ['english', 'science'];
const WORLD_SCRIPT = '<script src="/world.js?v=5" defer></script>\n';
function addWorld(dir: string, html: string): string {
  const m = dir.match(/^([a-z]+)\/grade-(\d+)(\/|$)/);
  if (!m || !WORLD_SUBJECTS.includes(m[1])) return html;
  const g = Number(m[2]);
  const isHub = dir === `${m[1]}/grade-${g}`;
  if (isHub) html = html.replace(/(<title>Grade \d+ \w+ Lessons \(free)\)/, `$1; ${shortTitleBit(g)})`);
  html = html.replace(/(<meta name="description" content="[^"]*?)(\.?)"/, (_s, a, dot) => `${a}${dot || '.'} Same level as ${sameLevelText(g)}."`);
  if (/<p class="lede">[\s\S]*?<\/p>/.test(html)) html = html.replace(/(<p class="lede">[\s\S]*?<\/p>)/, `$1${worldLine(g)}`);
  else html = html.replace(/(<\/h1>)/, `$1${worldLine(g)}`);
  html = html.replace('<script src="/sitenav.js', WORLD_SCRIPT + '<script src="/sitenav.js');
  return html;
}
export function buildPage(dir: string): string {
  const raw = files[`../content/pages/${dir}/page.html`];
  return applyNav(dir, addWorld(dir, raw).replace(/<!--FNS:([a-z-]+)-->/g, (m, name) => (name in parts ? parts[name] : m)));
}
