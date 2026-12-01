// Use case pages written as a flow (steps, lanes, phases, parallel tracks), laid out exactly as the other
// use cases: tracker, before, journey with a sample screen at every step, glance, gains. The words are
// the page's own; the sample screens are in use-case-screens.mjs. Used by use-cases.mjs.
import { SCREENS } from './use-case-screens.mjs';

const all = (html, re) => [...html.matchAll(re)];
const pick = (html, re) => re.exec(html)?.[1]?.trim() ?? '';

/** The help article behind a tag. The words of the tag stay as they are. */
const TAG_DOCS = {
  Approval: 'decide-on-a-step',
  'Approval group': 'approval-groups',
  'Automation rules': 'step-logic-and-automation',
  'API integration': 'integrations',
  Checklist: 'step-check-list',
  'Citizen portal': 'customer-portal-new-request',
  'Conditional routing': 'step-logic-and-automation',
  'Create request': 'step-logic-and-automation',
  'Date-based rule': 'step-logic-and-automation',
  Email: 'step-activities',
  'ERP integration': 'integrations',
  'Google Forms': 'vaults-keys-and-google-forms',
  'HIS integration': 'integrations',
  'Mobile push': 'mobile-app',
  Mobile: 'mobile-app',
  'Registry integration': 'integrations',
  'Repeating rule': 'step-logic-and-automation',
  'Self-service request': 'service-catalog',
  'SLA escalation': 'step-sla',
  SLA: 'step-sla',
  'SLA per agency': 'step-sla',
  'Smart routing': 'approval-groups',
  SMS: 'step-activities',
  'SMS &amp; email': 'step-activities',
  'Email &amp; in-app': 'step-activities',
  'Sub-requests': 'sub-requests',
  'Supplier portal': 'customer-portal-new-request',
  'Time-based rule': 'step-logic-and-automation',
  'Vendor categories': 'vendors',
  'Waits for sub-requests': 'sub-requests',
};

const ICONS = {
  approval: '<path d="M3 8h7M8 5l3 3-3 3"/><circle cx="13" cy="8" r="1"/>',
  automation: '<path d="M9 1 3 9h5l-1 6 6-8H8l1-6z"/>',
  integration:
    '<rect x="1.5" y="2" width="6" height="5" rx="1"/><rect x="8.5" y="9" width="6" height="5" rx="1"/><path d="M4.5 7v4.5h4"/>',
  notify: '<path d="M3 8.5 6.5 12 13 4.5"/>',
};

/** "approval", "automation", "integration" or "notify". */
const kind = (cls) => /t-(\w+)/.exec(cls)?.[1] ?? 'notify';

function tag([, cls, label]) {
  const doc = TAG_DOCS[label.trim()];
  const inner = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">${ICONS[kind(cls)]}</svg>${label}`;
  return doc
    ? `<a class="u-feature" href="__ROOT__/docs/${doc}">${inner}</a>`
    : `<span class="u-feature">${inner}</span>`;
}

const tagsOf = (html) => all(html, /<span class="(tag[^"]*)">([^<]+)<\/span>/g);
const chips = (list) => (list.length ? `<div class="u-tags">${list.map(tag).join('')}</div>` : '');

const pill = ([text, k]) => `<span class="u-pill u-p-${k}">${text}</span>`;

const screen = (head, body, aside) =>
  `<div class="u-ui"><div class="u-ui-h"><b>${head[0]}</b>${/^<span/.test(head[1]) ? head[1] : `<span>${aside || head[1]}</span>`}</div><div class="u-ui-b">${body}</div></div>`;

const chapter = (num, words, ui, state = '') =>
  `<div class="u-ch"><div class="u-rail"><span class="u-num${state}">${num}</span></div><div class="u-txt">${words}</div>${ui}</div>`;

/** A step of the journey, with its sample screen. */
function step(html, last, { screens, phase }) {
  const [, no, title] = /class="step-title"><b>(\d+)<\/b>([\s\S]*?)<\/div>/.exec(html);
  const s = screens[no];
  if (!s) throw new Error(`use case: no screen for step ${no} "${title}"`);
  const lane = pick(html, /class="lane-pill">([^<]+)</);
  const only = pick(html, /class="only">([^<]+)</);
  const desc = pick(html, /class="step-text">([\s\S]*?)<\/p>/);
  // The ways a step can go are its rule.
  const ways = all(
    html,
    /<div class="outcome \w+"><strong>([\s\S]*?)<\/strong><span>([\s\S]*?)<\/span><\/div>/g,
  ).map(([, head, txt]) => `<div><b>${head}:</b> ${txt}</div>`);
  const mini = all(
    pick(html, /<div class="mini">([\s\S]*?)<\/div>/),
    /<span>([\s\S]*?)<\/span>/g,
  ).map((m, i) => `<li><span>${m[1]}</span>${pill(s.state[i])}</li>`);
  const body =
    (s.top ?? '') +
    (ways.length ? `<div class="u-rule-plain">${ways.join('')}</div>` : '') +
    (mini.length ? `<ul class="u-qlist">${mini.join('')}</ul>` : '') +
    (s.end ?? '');
  const words =
    phase +
    (only && `<p class="u-kicker">${only}</p>`) +
    `<h3>${title}</h3>${desc && `<p>${desc}</p>`}${chips(tagsOf(html))}`;
  return chapter(Number(no), words, screen(s.head, body, lane), last ? ' u-ok' : '');
}

/** Work that runs at the same time, or on dates: its parts are in the words and on the screen. */
function group(head, parts, s, last) {
  const title = pick(head, /<h3>[\s\S]*?<\/span>([\s\S]*?)<\/h3>/);
  const words =
    `<p class="u-kicker">${pick(head, /class="count[^"]*">([^<]+)</)}</p><h3>${title}</h3><p>${pick(head, /<p>([\s\S]*?)<\/p>/)}</p>` +
    `<ul class="u-list">${parts
      .map(
        (p) =>
          `<li><b>${p.name}</b>${p.note ? ` · ${p.note}` : ''}${p.only ? ` · ${p.only}` : ''}. ${p.desc}</li>`,
      )
      .join('')}</ul>`;
  const seen = new Set();
  const tags = parts.flatMap((p) => p.tags).filter((t) => !seen.has(t[2]) && seen.add(t[2]));
  const body = s.state
    ? `<ul class="u-qlist">${parts.map((p, i) => `<li><span>${p.name}</span>${pill(s.state[i])}</li>`).join('')}</ul>`
    : `<ul class="u-hist">${parts.map((p) => `<li><span>${p.note}</span><span>${p.name}</span></li>`).join('')}</ul>`;
  // Between two steps, so it carries a sign instead of a number.
  const sign = s.state
    ? 'M5 4v8M8 4v8M11 4v8'
    : 'M8 4.5V8l2.5 1.5M14 8A6 6 0 1 1 2 8a6 6 0 0 1 12 0Z';
  const num = `<svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="${sign}"/></svg>`;
  return chapter(num, words + chips(tags), screen(s.head, body), last ? ' u-ok' : '');
}

const track = (html) => ({
  name: pick(html, /<h4>([\s\S]*?)<small>/),
  note: pick(html, /<small>([\s\S]*?)<\/small>/),
  only: pick(html, /class="only">([^<]+)</),
  desc: pick(html, /<\/h4>\s*<\/div>\s*<p>([\s\S]*?)<\/p>/),
  tags: tagsOf(html),
});

const milestone = (html) => ({
  name: pick(html, /<h4>([\s\S]*?)<\/h4>/),
  note: pick(html, /class="when">([^<]+)</),
  only: '',
  desc: pick(html, /<\/h4>\s*<p>([\s\S]*?)<\/p>/),
  tags: tagsOf(html),
});

/** The flow, in its order. */
function journey(html, screens) {
  const found = [];
  const re =
    /<div class="phase-head">[\s\S]*?<\/div>|<li class="step[^"]*">([\s\S]*?)<\/li>|<div class="(?:parallel|watch)">\s*<div class="parallel-head">([\s\S]*?)<\/div>([\s\S]*?)(?=<svg class="fan"|<ol class="flow|<\/section>|$)/g;
  let phase = '';
  let groups = 0;
  for (const m of html.matchAll(re)) {
    if (m[1] !== undefined) {
      const words = phase;
      phase = '';
      found.push((last) => step(m[1], last, { screens, phase: words }));
    } else if (m[2] !== undefined) {
      const tracks = m[3]
        .split(/<div class="track(?=[ "])/)
        .slice(1)
        .map(track);
      const dates = all(m[3], /<li class="milestone[^"]*">([\s\S]*?)<\/li>/g).map((t) =>
        milestone(t[1]),
      );
      const s = screens.groups[groups++];
      found.push((last) => group(m[2], tracks.length ? tracks : dates, s, last));
    } else {
      phase = `<p class="u-kicker">${pick(m[0], /phase-num">([^<]+)</)}. ${pick(m[0], /<h3>([\s\S]*?)<small>/)} · ${pick(m[0], /<small>([\s\S]*?)<\/small>/)}</p>`;
    }
  }
  return found.map((f, i) => f(i === found.length - 1)).join('\n');
}

const kicker = (html) =>
  `<p class="u-kicker">${pick(html, /class="eyebrow">([\s\S]*?)<\/span>/)}</p>`;
const h2 = (html) => `<h2>${pick(html, /<h2>([\s\S]*?)<\/h2>/)}</h2>`;

/** The parts of a page written as a flow. `body` is the document's body. */
export function flowPage(id, body) {
  const sections = all(body, /<section(?! class="cta")[^>]*>([\s\S]*?)<\/section>/g).map(
    (m) => m[1],
  );
  if (sections.length !== 5) throw new Error(`use case: ${id}: 5 sections expected`);
  const [why, flow, features, impact, people] = sections;
  const screens = SCREENS[id];
  const [challenge, objective] = all(
    why,
    /<div class="card[^"]*">\s*<h3>([\s\S]*?)<\/h3>([\s\S]*?)<\/div>/g,
  );
  const aims = all(objective[2], /<p>([\s\S]*?)<\/p>/g).map((m) => m[1]);
  const lanes = all(
    flow,
    /<li class="lane-head \w"[^>]*>[\s\S]*?class="name">([^<]+)<small>([^<]+)<\/small>/g,
  ).map(([, n, s]) => `<b>${n}</b> · ${s}`);
  const notes = all(body, /<span class="chip">([^<]+)<\/span>/g).map(
    (m, i) => `<span class="u-n${(i % 3) + 1}">${m[1]}</span>`,
  );
  const works = all(
    features,
    /<div class="card feature">\s*<span class="(tag[^"]*)">([^<]+)<\/span>\s*<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>\s*<span class="ref">([^<]+)<\/span>/g,
  ).map(
    ([, cls, t, h, p, ref], i, list) =>
      `<div class="u-box${i === list.length - 1 ? ' u-end' : kind(cls) === 'automation' ? ' u-auto' : ''}" role="listitem"><b>${h}</b><span>${p}</span><span class="u-ref">${t} · ${ref}</span></div>`,
  );
  const rows = all(
    impact,
    /<tr><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><\/tr>/g,
  ).map(([, a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`);
  const heads = all(impact, /<th scope="col">([\s\S]*?)<\/th>/g).map(
    (m) => `<th scope="col">${m[1]}</th>`,
  );
  const gains = all(
    people,
    /<div class="icon"><svg[\s\S]*?<\/svg><\/div>\s*<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g,
  ).map(([, h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`);

  const html = [
    `<section class="u-before"><div class="container u-before-grid"><div><p class="u-kicker">${objective[1]}</p><h2>${aims[0]}</h2>${aims
      .slice(1)
      .map((p) => `<p class="u-aim">${p}</p>`)
      .join(
        '',
      )}</div><div><p class="u-kicker">${challenge[1]}</p>${challenge[2].replace(' class="pain-list"', '').trim()}</div></div></section>`,
    `<section class="u-journey"><div class="container">${kicker(flow)}${h2(flow)}<p>${pick(flow, /<\/h2>\s*<p>([\s\S]*?)<\/p>/)}</p>${
      lanes.length ? `<p class="u-sub">${lanes.join(', ')}</p>` : ''
    }<div class="u-chapters">${journey(flow, screens)}</div></div></section>`,
    `<section class="u-glance"><div class="container">${kicker(features)}${h2(features)}<div class="u-flow" role="list">${works.join('<span class="u-arr" aria-hidden="true">›</span>')}</div><div class="u-flow-notes">${notes.join('')}</div></div></section>`,
    `<section class="u-impact"><div class="container">${kicker(impact)}${h2(impact)}<table><thead><tr>${heads.join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div></section>`,
    `<section class="u-gains"><div class="container">${kicker(people)}${h2(people)}<div class="u-gain-grid">${gains.join('')}</div></div></section>`,
  ];
  const [name, sub, done] = screens.tracker;

  return {
    kicker: pick(body, /class="eyebrow">([\s\S]*?)<\/span>/),
    lead: pick(body, /<p class="lead">([\s\S]*?)<\/p>/),
    stages: screens.stages,
    extra:
      `<div class="u-tracker" role="group" aria-label="${name}: all ${screens.stages.length} stages complete"><div class="u-tracker-head"><div><div class="u-t">${name}</div><div class="u-s">${sub}</div></div><span class="u-done">${done}</span></div>` +
      `<ol class="u-stages" style="--n:${screens.stages.length}">${screens.stages
        .map((s, i) => `<li><span class="u-dot">${i + 1}</span>${s}</li>`)
        .join('')}</ol></div>`,
    html: html.join('\n').replace(/\n\s*/g, '\n'),
  };
}
