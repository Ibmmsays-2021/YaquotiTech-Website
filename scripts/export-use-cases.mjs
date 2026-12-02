// Exports use cases from the built site as standalone HTML files that open with no server and no
// internet: the page's own styles, the font and the logo are built in; the site's menu, footer and
// scripts are left out. Links to the site's pages go to its public address.
//
// Run after `npm run build`:  node scripts/export-use-cases.mjs <folder> [ids...]
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = join(root, 'dist', 'yaquoti-tech', 'browser');
const origin = readFileSync(join(root, 'src/app/core/config.ts'), 'utf8').match(
  /SITE_ORIGIN = '([^']+)'/,
)[1];
const email = readFileSync(join(root, 'src/app/content/ui.ts'), 'utf8').match(
  /email: '([^']+)'/,
)[1];
const { useCaseStories } = await import(
  'data:text/javascript,' +
    encodeURIComponent(
      readFileSync(join(root, 'src/app/content/products/workflow/use-cases.generated.ts'), 'utf8')
        .replace(/^import .*$/m, '')
        .replace(/: readonly UseCaseStory\[\]/, ''),
    )
);
const CATEGORIES = Object.fromEntries(
  [
    ...readFileSync(join(root, 'src/app/content/products/workflow/use-cases.ts'), 'utf8').matchAll(
      /id: '([\w-]+)',\s*icon: '[\w-]+',\s*title: '([^']+)'/g,
    ),
  ].map((m) => [m[1], m[2]]),
);

const [out, ...wanted] = process.argv.slice(2);
if (!out) throw new Error('Give the folder to export to.');
const stories = useCaseStories.filter(
  (s) => !wanted.length || wanted.includes(s.category) || wanted.includes(s.id),
);

const data = (file, type) =>
  `data:${type};base64,${readFileSync(join(site, file)).toString('base64')}`;
const cssFile = readdirSync(site).find((f) => /^styles-.*\.css$/.test(f));
const css = readFileSync(join(site, cssFile), 'utf8')
  // The Latin font is built in; the others are only needed for Arabic, which these pages don't use.
  .replace(
    'url(/fonts/plus-jakarta-sans-latin-wght-normal.woff2)',
    `url(${data('fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'font/woff2')})`,
  )
  .replace(/@font-face\{[^}]*url\(\/fonts\/(?!plus-jakarta-sans-latin-wght)[^}]*\}/g, '');
const logo = data('assets/logos/yaquoti-workflow@2x.png', 'image/png');

/** Removes an element, by its opening tag, with everything inside it. */
function cut(html, open) {
  const start = html.indexOf(open);
  if (start < 0) return html;
  const name = /^<([\w-]+)/.exec(open)[1];
  const re = new RegExp(`<(/?)${name}\\b[^>]*>`, 'g');
  re.lastIndex = start;
  let depth = 0;
  for (let m; (m = re.exec(html));) {
    depth += m[1] ? -1 : 1;
    if (!depth) return html.slice(0, start) + html.slice(re.lastIndex);
  }
  return html;
}

const file = (s) => `${s.category}-${s.id}.html`;
const shell = (title, desc, styles, body) => `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc.replace(/"/g, '&quot;')}">
<style>${css}</style>
${styles}
<style>
  .x-bar { border-block-end: 1px solid var(--border); background: var(--surface); }
  .x-bar .container { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 68px; }
  .x-bar img { display: block; width: 132px; height: auto; }
  .x-bar a { color: var(--text-body); font-weight: 600; text-decoration: none; }
  .x-bar a:hover { color: var(--link); }
  .x-foot { padding-block: 28px; border-block-start: 1px solid var(--border); color: var(--text-muted); font-size: 0.875rem; }
  .x-foot .container { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 24px; }
  .x-foot a { color: inherit; }
</style>
</head>
<body>
<header class="x-bar"><div class="container"><a href="${origin}/systems/workflow" aria-label="Yaquoti Workflow"><img src="${logo}" width="132" height="36" alt="Yaquoti Workflow"></a><a href="index.html">All use cases</a></div></header>
${body}
<footer class="x-foot"><div class="container"><span>© ${new Date().getFullYear()} Yaquoti Tech. Example names and numbers are samples.</span><a href="${origin}/systems/workflow/use-cases">${origin.replace('https://', '')}</a></div></footer>
</body>
</html>
`;

mkdirSync(out, { recursive: true });
for (const s of stories) {
  const page = readFileSync(join(site, 'systems/workflow/use-cases', s.id, 'index.html'), 'utf8');
  const styles = [...page.matchAll(/<style ng-app-id="ng">[\s\S]*?<\/style>/g)]
    .map((m) => m[0])
    .join('\n');
  let main = page.slice(page.indexOf('<main'), page.indexOf('</main>') + 7);
  main = cut(main, '<app-breadcrumbs');
  main = cut(main, '<div class="container uc-pager"');
  main = main
    .replace(
      /<button([^>]*)class="([^"]*)"([^>]*)>\s*Get in touch\s*<\/button>/g,
      (_, a, cls, b) =>
        `<a${a}class="${cls}"${b.replace(/ type="button"| jsaction="[^"]*"/g, '')} href="mailto:${email}?subject=${encodeURIComponent(`Yaquoti Workflow: ${s.title}`)}">Get in touch</a>`,
    )
    .replace(/ jsaction="[^"]*"| ngh="[^"]*"| ngb="[^"]*"/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/href="\/systems\/workflow\/use-cases\/([\w-]+)"/g, (m, id) =>
      stories.some((x) => x.id === id)
        ? `href="${file(stories.find((x) => x.id === id))}"`
        : `href="${origin}/systems/workflow/use-cases/${id}"`,
    )
    .replace(/href="\//g, `href="${origin}/`);
  writeFileSync(
    join(out, file(s)),
    shell(`${s.title} · Yaquoti Workflow use case`, s.desc, styles, main),
  );
  console.log(file(s));
}

// One page that leads to all of them, by category.
const groups = [...new Set(stories.map((s) => s.category))].map((c) => {
  const list = stories.filter((s) => s.category === c);
  return `<section class="x-group"><h2>${CATEGORIES[c] ?? c}</h2><ul>${list
    .map(
      (s) =>
        `<li><a href="${file(s)}"><b>${s.title}</b><span>${s.desc}</span><em>${s.stages[0]} → ${s.stages.at(-1)}</em></a></li>`,
    )
    .join('')}</ul></section>`;
});
writeFileSync(
  join(out, 'index.html'),
  shell(
    'Yaquoti Workflow use cases',
    'Use cases of Yaquoti Workflow, followed step by step.',
    `<style>
  .x-index { padding-block: 56px 72px; }
  .x-index h1 { margin-block-end: 10px; }
  .x-index > .container > p { max-width: 60ch; color: var(--text-body); font-size: 1.125rem; }
  .x-group { margin-block-start: 44px; }
  .x-group h2 { font-size: 1.375rem; margin-block-end: 16px; }
  .x-group ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 16px; padding: 0; list-style: none; }
  .x-group a { display: flex; flex-direction: column; gap: 8px; height: 100%; padding: 22px 24px; border: 1px solid var(--border); border-radius: 18px; background: var(--surface); color: var(--text-body); text-decoration: none; }
  .x-group a:hover { border-color: var(--primary-400); }
  .x-group b { color: var(--text); font-size: 1.125rem; line-height: 1.3; }
  .x-group em { margin-block-start: auto; padding-block-start: 6px; color: var(--primary-700); font-size: 0.875rem; font-style: normal; font-weight: 600; }
</style>`,
    `<main class="x-index"><div class="container"><h1>Use cases</h1><p>Follow one process step by step, from the first request to the result.</p>${groups.join('')}</div></main>`,
  ),
);
console.log('index.html');
