// Simple navigation for learn (20 Dec 2026), same idea as math:
// - Each subject page (/english/ …) is a calm front door: search, grade boxes, quick ways to practise.
//   The practice app moved to /english/practice/ (old "/english/#g5" links are sent there).
// - Every grade and lesson page gets the same path: Learn › English › Grade 5 › Grammar › Adverbs.
// Unit and lesson names are read from the pages themselves, so nothing here needs updating when lessons are added.

const files = import.meta.glob('../content/pages/**/page.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const page = (dir: string) => files[`../content/pages/${dir}/page.html`];

export const SUBJECTS = ['english', 'science', 'french', 'geography', 'history'];
export const SUBJECT_NAME: Record<string, string> = { english: 'English', science: 'Science', french: 'French', geography: 'Geography', history: 'History' };

const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').trim();
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// Lessons listed on a grade page: <a href="/english/grade-5/adverbs/" data-id="…"><span class="num">7</span><span><b>Adverbs</b>
export function lessonsOf(subj: string, g: number) {
  const s = page(`${subj}/grade-${g}`);
  if (!s) return [] as { url: string; title: string }[];
  const re = new RegExp(`<a href="(/${subj}/grade-${g}/[^"/]+/)" data-id="[^"]*"><span class="num">[^<]*</span><span><b>([^<]+)</b>`, 'g');
  return [...s.matchAll(re)].map((x) => ({ url: x[1], title: strip(x[2]) }));
}

export function searchIndex() {
  const out: { t: string; u: string; s: string; k: string }[] = [];
  for (const subj of SUBJECTS) {
    for (let g = 1; g <= 12; g++) {
      for (const l of lessonsOf(subj, g)) out.push({ t: l.title, u: l.url, s: `${SUBJECT_NAME[subj]} · Grade ${g}`, k: subj });
    }
  }
  // coding lessons (by course, not by grade)
  for (const [course, cname] of [['basics', 'Coding basics'], ['python', 'Python'], ['web', 'HTML & CSS'], ['js', 'JavaScript'], ['projects', 'Projects']]) {
    const s = page(`coding/${course}`);
    if (!s) continue;
    const re = new RegExp(`<a href="(/coding/${course}/[^"/]+/)"><span class="num">[^<]*</span><span><b>([^<]+)</b>`, 'g');
    for (const x of s.matchAll(re)) out.push({ t: strip(x[2]), u: x[1], s: `Coding · ${cname}`, k: 'coding' });
  }
  return out;
}

function crumb(parts: string[]) {
  return `<p class="crumb">${parts.join(' › ')}</p>`;
}

// row of grade buttons under the path, to jump to another grade of the same subject (20 Dec 2026)
function gradeRow(subj: string, g: number) {
  let h = '<nav class="gpick" aria-label="Change grade"><span>Grade</span>';
  for (let k = 1; k <= 12; k++) {
    if (!page(`${subj}/grade-${k}`)) continue;
    h += k === g ? `<a class="on" href="/${subj}/grade-${k}/" aria-current="page">${k}</a>` : `<a href="/${subj}/grade-${k}/">${k}</a>`;
  }
  return h + '</nav>';
}

export function applyNav(dir: string, html: string) {
  // shared look for the new navigation
  html = html.replace('</head>', '<link rel="stylesheet" href="/nav.css?v=3">\n</head>');
  // the practice app moved from /english/ to /english/practice/
  html = html.replace(/href="\/(english|science|french|geography|history)\/#(g\d+)"/g, 'href="/$1/practice/#$2"');
  html = html.replace(/href="https:\/\/learn\.freenetsave\.com\/(english|science|french|geography|history)\/#(g\d+)"/g, 'href="https://learn.freenetsave.com/$1/practice/#$2"');

  const m = dir.match(/^([a-z]+)\/grade-(\d+)(?:\/([^/]+))?$/);
  if (!m || !SUBJECTS.includes(m[1])) return html;
  const subj = m[1], g = +m[2], name = SUBJECT_NAME[subj];
  const learn = '<a href="/">Learn</a>', sl = `<a href="/${subj}/">${name}</a>`, gl = `<a href="/${subj}/grade-${g}/">Grade ${g}</a>`;
  if (!m[3]) {
    html = html.replace(/<p class="crumb">[\s\S]*?<\/p>/, crumb([learn, sl, `Grade ${g}`]) + gradeRow(subj, g));
  } else {
    const old = (html.match(/<p class="crumb">([\s\S]*?)<\/p>/) || [])[1];
    const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1];
    if (old && h1) {
      const sec = (old.match(/›\s*([^›<]*?)\s*·\s*Lesson \d+ of \d+\s*$/) || [])[1];
      const parts = [learn, sl, gl];
      if (sec) parts.push(esc(strip(sec)));
      parts.push(esc(strip(h1)));
      html = html.replace(/<p class="crumb">[\s\S]*?<\/p>/, crumb(parts) + gradeRow(subj, g));
    }
  }
  return html;
}
