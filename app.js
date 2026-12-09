{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const GH = 'https://github.com/IshanMehta04/';
const doc = (repo, f) => `${GH}${repo}/blob/main/docs/${f}.md`;

/* ---------- INTRO: claims with receipts ---------- */
const OUTCOMES = [
  ['15%', 'shorter feature delivery time', 'Siemens'],
  ['37.5%', 'less weekly manual reporting time, from 8 hours to 5', 'Siemens', true],
  ['12 h', 'of downtime saved per 100 hours of baseline downtime', 'Siemens'],
  ['66.7%', 'less report preparation time, from 30 minutes to 10', 'Independent project'],
  ['18/20', 'test scenarios passed by an OpenAI API order‑tracking and returns assistant', 'Independent project']
];
const RECEIPTS = [
  { area: 'Product discovery & research', title: 'Understand the problem before choosing the solution',
    items: [['Nykaa', 'Used SQL and Google Analytics to find stock gaps and delivery delays before deciding which fulfilment issues to fix.'],
            ['Independent project', 'Turned customer research and support‑ticket trends into user stories and acceptance criteria.']],
    chips: ['Customer research', 'Support‑ticket analysis', 'Feedback synthesis', 'Journey mapping', 'Funnel analysis', 'Hypothesis development'],
    note: 'Customer feedback is evidence, not instructions.' },
  { area: 'Product strategy & prioritisation', title: 'Choose what matters most, and say why',
    items: [['Siemens', 'Built the roadmap around equipment monitoring and predictive maintenance, giving plant teams clearer visibility into asset health.'],
            ['Siemens', 'Ranked fixes before release by weighing product KPIs, model performance and UAT results.'],
            ['Nykaa', 'Prioritised backlog fixes by tracking inventory turnover, fulfilment accuracy and on‑time delivery.']],
    note: 'In my independent prototypes I practise RICE scoring, Now/Next/Later roadmaps and dependency mapping.' },
  { area: 'Measurable professional impact', title: 'Results I can point to', big: OUTCOMES.slice(0, 3),
    note: 'Siemens, as reported on my résumé.' }
];
const receipt = $('#receipt');
let rActive = -1;
function showReceipt(i) {
  if (i === rActive) return;
  rActive = i;
  const r = RECEIPTS[i];
  $$('.claim').forEach((c) => c.classList.toggle('on', +c.dataset.i === i));
  receipt.innerHTML = `<div class="anim">
    <div class="r-top"><span>${r.area}</span><b>0${i + 1} / 0${RECEIPTS.length}</b></div>
    <div class="r-title">${r.title}</div>
    ${r.items ? `<div class="r-rows">${r.items.map(([k, v]) => `<div class="r-item"><span>${k}</span><p>${v}</p></div>`).join('')}</div>` : ''}
    ${r.rows ? `<div class="r-rows">${r.rows.map(([k, v]) => `<div class="r-row"><span>${k}</span><b>${v}</b></div>`).join('')}</div>` : ''}
    ${r.big ? `<div class="r-rows">${r.big.map(([k, v]) => `<div class="r-big"><b>${k}</b><span>${v}</span></div>`).join('')}</div>` : ''}
    ${r.chips ? `<div class="r-rows chips">${r.chips.map((c) => `<span>${c}</span>`).join('')}</div>` : ''}
    <p class="r-note">${r.note}</p>
    <div class="r-dots">${RECEIPTS.map((_, d) => d).map((d) => `<i class="${d === i ? 'on' : ''}"></i>`).join('')}</div></div>`;
}
$$('.claim').forEach((c) => {
  const i = +c.dataset.i;
  c.addEventListener('mouseenter', () => showReceipt(i));
  c.addEventListener('focus', () => showReceipt(i));
  c.addEventListener('click', (e) => { e.preventDefault(); showReceipt(i); });
});
showReceipt(0);

/* ---------- EXPERIENCE ---------- */
$('#outcomes').innerHTML = OUTCOMES.map(([k, v, co, cs]) => `<div class="out"><b>${k}</b><span>${v}</span><em class="out-co${co === 'Siemens' ? '' : ' ind'}">${co}${cs ? ' · case study below' : ''}</em></div>`).join('')
  + `<p class="fine out-fine">Independent project: AI‑powered e‑commerce order tracking and returns (Jira, Figma, OpenAI API, SQL, Python, Power BI). Not Nykaa work.</p>`;

/* Anonymised professional case study (details supplied by Ishan, Dec 2026).
   Only stated facts are shown: evidence source, team names and measurement method are left out until confirmed. */
const PRO_CASE = {
  confirmed: true,
  context: 'Siemens · Industrial IoT and enterprise software',
  title: 'Simplifying operational reporting for industrial IoT users',
  sections: [
    ['Context', 'Industrial operational monitoring and reporting solutions. Customer identities, proprietary architecture and internal tools are anonymised.'],
    ['Problem', 'Operational reporting involved time‑consuming workflows. The goal was to make reporting more efficient and help users reach actionable operational insights sooner.'],
    ['My role', 'Translating operational business requirements into actionable product improvements, and supporting cross‑functional product delivery.'],
    ['Product decisions', ['Prioritised high‑friction reporting workflows over lower‑impact enhancements.', 'Looked for repetitive reporting tasks that could be simplified or automated.', 'Balanced user requirements, engineering feasibility and delivery effort.']],
    ['Hypothesis', 'Simplifying the reporting workflow would reduce operational effort and improve access to actionable information.'],
    ['Primary metric', 'Time required to complete reporting.'],
    ['Outcome', 'Guiding development of industrial IoT dashboards in Power BI cut weekly manual reporting time from 8 hours to 5, a 37.5% reduction, as reported on my résumé.'],
    ['What I would do next time', 'Set clearer baseline metrics up front, instrument the reporting workflow, and evaluate user adoption alongside operational efficiency.']
  ],
  note: 'Project details are anonymised to protect confidential information. Outcomes are based on reported professional experience.'
};
if (PRO_CASE.confirmed) {
  const p = PRO_CASE;
  const body = (t) => Array.isArray(t) ? `<ul>${t.map((x) => `<li>${x}</li>`).join('')}</ul>` : `<p>${t}</p>`;
  $('#proCase').innerHTML = `<article class="pc" aria-labelledby="pcTitle"><p class="kick red">Professional case study · ${p.context}</p>
    <h3 id="pcTitle" class="pc-title">${p.title}</h3>
    <div class="pc-grid">${p.sections.map(([h, t]) => `<div class="pc-sec"><h4>${h}</h4>${body(t)}</div>`).join('')}</div>
    <p class="fine pc-note">${p.note}</p></article>`;
}

/* ---------- THINK: signal from noise (Signal sample.json + offline classifier) ---------- */
const FRAGS = [
  ['Export reports to CSV is missing; we have to copy rows manually.', 'R'], ['The dashboard is helpful, but we need weekly reports.', 'R'],
  ['The dashboard report export failed twice today.', 'R'], ['A scheduled analytics report would save time.', 'R'],
  ['The first time setup is confusing.', 'O'], ['The onboarding tutorial is helpful.', 'O'], ['Sign up and setup take too many steps.', 'O'],
  ['The app is slow when loading a large list.', 'P'], ['Search speed is great for smaller lists.', 'P'], ['Loading timeout on big workspaces is frustrating.', 'P'],
  ['We need a webhook integration for internal workflows.', 'O'], ['The API is useful, but Slack integration would help.', 'O'], ['The sync integration is broken.', 'O'],
  ['Navigation is confusing when switching workspaces.', 'U'], ['The filter interface is easy to use.', 'U'], ['Billing price is expensive for a small team.', 'O'],
  ['A duplicate entry appears due to an error.', 'O'], ['Love the new workspace layout.', 'O']
];
const GROUPS = [
  ['R', 'RICE 2.0 · 4 records, 2 negative', 'Reporting', 'Easier access to reports, reliable exports, less manual work.'],
  ['P', 'RICE 1.5 · 3 records, 2 negative', 'Performance', 'Large lists and workspaces slow down everyday work.'],
  ['U', 'RICE 1.0 · 2 records, 1 negative', 'Usability', 'Navigation friction when switching workspaces.'],
  ['O', 'Five more themes', 'Lower scores', 'Onboarding, Integrations, Pricing, Reliability and Other. Real, but each scored 0.75 or less.']
];
const noise = $('#noise'), field = $('#field'), clusters = $('#clusters');
clusters.innerHTML = GROUPS.map(([g, k, t, d]) => `<div class="col"><h4><small>${k}</small>${t}</h4><p>${d}</p><div class="list" data-g="${g}"></div></div>`).join('');
const lists = Object.fromEntries($$('.list', clusters).map((l) => [l.dataset.g, l]));
const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const chips = FRAGS.map(([t, g], i) => {
  const c = document.createElement('div');
  c.className = `chip free g-${g}`;
  c.textContent = `“${t}”`;
  c.dataset.g = g;
  c.dataset.r = ((rnd(i, 3) - 0.5) * 12).toFixed(1);
  field.appendChild(c);
  return c;
});
let step = 0;
function placeFree() {
  const fw = field.clientWidth, fh = Math.max(field.clientHeight, 480);
  chips.forEach((c, i) => {
    c.style.left = Math.round(rnd(i, 1) * Math.max(0, fw - c.offsetWidth)) + 'px';
    c.style.top = Math.round(rnd(i, 2) * Math.max(0, fh - c.offsetHeight - 10)) + 'px';
  });
}
function finalT(c) { return c.classList.contains('free') ? `rotate(${c.dataset.r}deg)` : 'none'; }
function moveChips(toFree, animate) {
  const first = new Map(chips.map((c) => [c, c.getBoundingClientRect()]));
  chips.forEach((c) => {
    if (toFree) { field.appendChild(c); c.classList.add('free'); }
    else { c.classList.remove('free'); c.style.left = c.style.top = ''; lists[c.dataset.g].appendChild(c); }
  });
  if (toFree) placeFree();
  chips.forEach((c) => {
    const prev = c.dataset.t || 'none', fin = finalT(c);
    c.style.transition = 'none';
    c.style.transform = fin;
    if (!animate) { c.dataset.t = fin; return; }
    const a = first.get(c), b = c.getBoundingClientRect();
    c.style.transform = `translate(${a.left - b.left}px, ${a.top - b.top}px) ${prev === 'none' ? '' : prev}`;
    c.dataset.t = fin;
  });
  void field.offsetWidth;
  chips.forEach((c, i) => { c.style.transition = ''; c.style.transitionDelay = animate ? `${i * 18}ms` : '0ms'; c.style.transform = c.dataset.t; });
}
function setStep(n) {
  if (n === step) return;
  const from = step;
  step = n;
  $$('.step', noise).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.s === n)));
  $('#noiseNext').textContent = n === 2 ? 'Replay ↺' : n === 1 ? 'Show the product →' : 'Find the signal →';
  if (n === 2) {
    noise.classList.add('fading');
    setTimeout(() => { if (step === 2) { noise.dataset.step = '2'; noise.classList.remove('fading'); } }, 450);
    return;
  }
  noise.classList.remove('fading');
  noise.dataset.step = String(n);
  moveChips(n === 0, from !== 2);
}
$$('.step', noise).forEach((b) => b.addEventListener('click', () => setStep(+b.dataset.s)));
$('#noiseNext').addEventListener('click', () => setStep((step + 1) % 3));
moveChips(true, false);
const noiseRO = new ResizeObserver(() => { if (step === 0) placeFree(); });
noiseRO.observe(field);

/* ---------- BUILD: x-ray (desktop lens, mobile tap-to-reveal) ---------- */
const THEMES = [['Reporting', 4], ['Onboarding', 3], ['Performance', 3], ['Integrations', 3], ['Usability', 2], ['Pricing', 1], ['Reliability', 1], ['Other', 1]];
$('#bars').innerHTML = THEMES.map(([t, n], i) => `<div><span>${t}</span><i class="${i > 4 || t === 'Onboarding' || t === 'Integrations' ? 'soft' : ''}" style="width:${n * 25}%"></i><em>${n}</em></div>`).join('');
const DEC = [
  { id: '01', area: 'src', t: 'Keep the original feedback', d: 'Original comments stay visible beside every theme.', w: 'PMs need to check that a summary really matches the problem underneath it.', alt: 'Rejected: high‑level summaries with no evidence behind them.' },
  { id: '02', area: 'chart', t: 'One consistent theme taxonomy', d: 'Feedback is sorted into a small, defined set of categories.', w: 'Consistent categories make recurring problems comparable over time.', alt: 'Trade‑off: unusual requests may need manual interpretation.' },
  { id: '03', area: 'param', t: 'Assumptions are editable', d: 'Impact, confidence and effort can be changed by the PM.', w: 'Estimates and priorities shift as the team learns more.', alt: 'Rejected: a permanently fixed ranking.' },
  { id: '04', area: 'kpi', t: 'Frequency is not reach', d: 'Volume is a proxy, not a count of affected customers.', w: 'Duplicate requests can make demand look bigger than it is.', alt: 'Trade‑off: customer‑level de‑duplication is still to come.' },
  { id: '05', area: 'head', t: 'Start with JSON import', d: 'Prove the core workflow before building integrations.', w: 'Test the product\'s value before paying for expensive connectors.', alt: 'Trade‑off: users prepare their data by hand for now.' },
  { id: '06', area: 'table', t: 'The PM keeps the decision', d: 'Signal recommends; it never commits work to the roadmap.', w: 'Strategy needs business context, technical judgement and stakeholder alignment.', alt: 'Rejected: letting the tool decide what engineering builds.' }
];
const screen = $('#screen'), wrapEl = $('#screenWrap'), bp = $('#bp');
const narrow = () => window.matchMedia('(max-width:700px)').matches;
bp.innerHTML = DEC.map((d) => `<div data-id="${d.id}" style="grid-area:${d.area};${d.area === 'head' || d.area === 'kpi' ? 'flex-direction:row;flex-wrap:wrap;align-items:center;column-gap:12px' : ''}"><i>${d.id}</i><b>${d.t}</b><span>${d.d}</span></div>`).join('');
DEC.forEach((d) => {
  const box = $(`.a-${d.area}`, screen);
  box.dataset.dec = d.id;
  box.insertAdjacentHTML('beforeend', `<button class="xbtn" aria-expanded="false" data-id="${d.id}">Decision ${d.id} · why?</button><div class="xnote"><b>${d.t}</b><span>${d.d} ${d.w}</span><span>${d.alt}</span></div>`);
});
const found = new Set();
let sel = null, allMode = false, scale = 1;
const xList = $('#xList');
function renderX() {
  xList.innerHTML = DEC.map((d) => {
    const on = allMode || found.has(d.id);
    return `<li><button data-id="${d.id}" class="${on ? 'found' : ''} ${sel === d.id ? 'sel' : ''}"><i>${d.id}</i><span>${on ? d.t : 'Hidden decision'}</span></button></li>`;
  }).join('');
  $('#xCount').textContent = `${allMode ? 6 : found.size}/6`;
  const d = DEC.find((x) => x.id === sel);
  $('#xDetail').innerHTML = d ? `<b>${d.t}</b><p>${d.d} ${d.w}</p><p>${d.alt}</p>` : '<p>Move the lens over the dashboard, or choose a decision above.</p>';
}
function openBox(id, open) {
  const box = $(`[data-dec="${id}"]`, screen);
  box.classList.toggle('open', open);
  $('.xbtn', box).setAttribute('aria-expanded', String(open));
}
function lensTo(x, y) {
  screen.style.setProperty('--x', x + 'px');
  screen.style.setProperty('--y', y + 'px');
  let hit = null;
  $$('div[data-id]', bp).forEach((el) => {
    if (x >= el.offsetLeft && x <= el.offsetLeft + el.offsetWidth && y >= el.offsetTop && y <= el.offsetTop + el.offsetHeight) hit = el.dataset.id;
  });
  if (hit && (hit !== sel || !found.has(hit))) { found.add(hit); sel = hit; renderX(); }
}
function fromEvent(e) {
  if (allMode || narrow()) return;
  const r = screen.getBoundingClientRect();
  lensTo((e.clientX - r.left) / scale, (e.clientY - r.top) / scale);
}
screen.addEventListener('pointermove', fromEvent);
screen.addEventListener('pointerdown', fromEvent);
screen.addEventListener('click', (e) => {
  const b = e.target.closest('.xbtn'); if (!b) return;
  const id = b.dataset.id, open = b.getAttribute('aria-expanded') !== 'true';
  openBox(id, open);
  if (open) { found.add(id); sel = id; }
  renderX();
});
function focusDecision(id) {
  found.add(id); sel = id;
  if (narrow()) {
    openBox(id, true);
    $(`[data-dec="${id}"]`, screen).scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else if (!allMode) {
    const el = $(`div[data-id="${id}"]`, bp);
    lensTo(el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2);
  }
  renderX();
}
xList.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) focusDecision(b.dataset.id); });
function setAll(v) {
  allMode = v;
  screen.classList.toggle('all', v);
  $('#xLens').setAttribute('aria-pressed', String(!v)); $('#xAll').setAttribute('aria-pressed', String(v));
  $('#xLens').classList.toggle('ghost', v); $('#xAll').classList.toggle('ghost', !v);
  DEC.forEach((d) => openBox(d.id, v));
  renderX();
}
$('#xLens').addEventListener('click', () => setAll(false));
$('#xAll').addEventListener('click', () => setAll(true));
function syncMode() {
  const n = narrow();
  $('#xLens').textContent = n ? 'Hide notes' : 'Lens';
  $('#xLede').textContent = n
    ? 'Tap “why?” on any panel to see the thinking underneath: what I chose, why, and what I rejected. Or pick a decision from the list.'
    : 'Move the lens over the screen to see the thinking underneath: what I chose, why, and what I rejected. Or pick a decision from the list.';
}
const xRO = new ResizeObserver(() => { scale = wrapEl.clientWidth / 760; screen.style.setProperty('--s', scale); syncMode(); });
xRO.observe(wrapEl);
let effort = 2;
function renderRank() {
  const rows = [{ n: 'Reporting', s: 4 * 2 * 0.5 / effort }, { n: 'Performance', s: 1.5 }, { n: 'Usability', s: 1.0 }]
    .sort((a, b) => b.s - a.s || (a.n === 'Reporting' ? -1 : 1));
  let rank = 0, prev = null;
  $('#rankBody').innerHTML = rows.map((o, i) => {
    if (o.s !== prev) rank = i + 1;
    prev = o.s;
    return `<tr class="${effort === 4 && o.n === 'Reporting' ? 'moved' : ''}"><td>${rank}</td><td>${o.n}</td><td class="num">${o.s.toFixed(1)}</td><td>${i === 0 ? 'Recommended' : 'Review'}</td></tr>`;
  }).join('');
}
$$('.seg button').forEach((b) => b.addEventListener('click', () => {
  effort = +b.dataset.e;
  $$('.seg button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  renderRank();
}));
renderRank();
requestAnimationFrame(() => {
  found.add('02'); sel = '02';
  if (!narrow()) {
    const el = $('div[data-id="02"]', bp);
    lensTo(el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2);
  }
  renderX();
});

/* ---------- DECIDE: how would you make the call? ---------- */
const AXES = [['Follow the loudest signal', 'Follow the evidence'], ['Take the win now', 'Protect long‑term quality'], ['Start immediately', 'Sequence deliberately']];
const DIL = [
  { topic: 'The loudest request', where: 'Based on Signal', url: GH + 'signal-feedback-intelligence', repo: 'Signal',
    sit: 'Your feedback dashboard ranks reporting as the top opportunity, with a RICE score of 2.0. Then engineering says it will take twice the estimated effort.',
    opts: [
      ['Re‑score with the new estimate', 'Update effort and let the ranking change', [0.9, 0.2, 0.4], 'Reporting drops from 2.0 to 1.0 and Performance, at 1.5, moves to the top. The plan now reflects what you know.'],
      ['Keep reporting at the top', 'It has the most feedback, and stakeholders expect it', [-0.9, 0, -0.3], 'Feedback volume is a proxy for reach, not proof of value. At double the effort you would spend more for less expected return than Performance.'],
      ['Ship an export‑only slice first', 'Cut scope so the original estimate holds', [0.3, 0.1, 0.2], 'A sensible follow‑up, but only after re‑scoring: the smaller slice needs its own estimate and must still beat Performance\'s 1.5.']
    ],
    mine: 0, why: 'Prioritisation has to respond to new evidence. Doubling the effort halves reporting\'s illustrative RICE score from 2.0 to 1.0, which puts it below Performance at 1.5.',
    cost: 'a feature that looks popular waits while a better value‑for‑effort opportunity goes first.', out: 'The re‑ranked prototype shows why roadmaps must stay adaptable. You can try it in “How I build” with the effort estimate.' },
  { topic: 'The winning experiment', where: 'Based on Variant', url: GH + 'variant-experimentation', repo: 'Variant',
    sit: 'An A/B test shows the new feature lifts conversion, but a user‑experience guardrail has risen past its predefined threshold.',
    opts: [
      ['Launch to everyone', 'Conversion is up and the result is significant', [0, -0.9, -0.4], 'Significance is not a ship decision. You would scale a known harm to every user. Variant returns “Hold” whenever the guardrail cap is exceeded.'],
      ['Roll out to a small share while investigating', 'Keep some of the gain and limit exposure', [0.2, -0.3, 0], 'Feels balanced, but it still knowingly exposes users to the breached guardrail and makes the investigation harder to read.'],
      ['Hold the rollout and investigate', 'Understand why the guardrail moved before any launch', [0.4, 0.9, 0.3], 'Short‑term conversion waits, but you protect the experience and keep a clean readout for the decision.']
    ],
    mine: 2, why: 'Improving one KPI while damaging another important part of the experience is a misleading win.',
    cost: 'short‑term conversion gains, given up to protect long‑term product quality.', out: 'Variant\'s decision logic will not recommend shipping when the observed guardrail threshold is breached.' },
  { topic: 'The feature nobody can build yet', where: 'Based on Compass', url: GH + 'compass-product-strategy', repo: 'Compass',
    sit: 'The highest‑scoring roadmap initiative depends on infrastructure work that isn\'t finished. Stakeholders want the feature now.',
    opts: [
      ['Build a temporary workaround', 'Ship the feature on top of a stopgap', [-0.2, -0.6, -0.8], 'Visible progress fast, but you take on debt and will likely rebuild once the real foundation lands.'],
      ['Sequence the prerequisite first', 'And share the dependency and timeline with stakeholders', [0.4, 0.3, 0.9], 'The feature arrives later, but on a stable base, and stakeholders know why and when.'],
      ['Start both in parallel', 'Overlap feature and infrastructure work', [0.1, -0.2, -0.3], 'Can work with clear interfaces, but the feature team builds against a moving target and absorbs rework.']
    ],
    mine: 1, why: 'Prioritisation and sequencing are different decisions. The most valuable feature isn\'t always the most sensible next engineering task.',
    cost: 'visible, customer‑facing progress waits while the foundation is built.', out: 'Compass shows incomplete dependencies, including indirect ones, right beside initiative scores.' }
];
let round = 0, choice = null, picks = [];
const avg = (vs, a) => vs.length ? 50 + (vs.reduce((s, v) => s + v[a], 0) / vs.length) * 42 : 50;
function renderGame(focusNext) {
  const ended = round >= 3, n = picks.length;
  $('#gDots').innerHTML = [0, 1, 2].map((i) => `<i class="${i < n ? 'done' : i === round ? 'now' : ''}"></i>`).join('');
  const you = picks.map((p, i) => DIL[i].opts[p][2]), me = DIL.slice(0, n).map((d) => d.opts[d.mine][2]);
  $('#gAxes').innerHTML = AXES.map(([l, r], a) => `<div class="axis"><div class="axis-l"><span>${l}</span><span>${r}</span></div><div class="axis-t"><span class="mk me" style="left:${avg(me, a)}%;opacity:${n ? 1 : 0}"></span><span class="mk you" style="left:${avg(you, a)}%;opacity:${n ? 1 : 0}"></span></div></div>`).join('');
  const g = $('#game');
  if (ended) {
    const agree = picks.filter((p, i) => p === DIL[i].mine).length;
    g.innerHTML = `<div class="end anim"><p class="kick red">Your result</p><p class="big">You'd have made <em>${agree} of 3</em> of my calls.</p>
      <p class="lede">Where we disagree is the interesting part. That's a conversation I'd enjoy.</p>
      <div class="sum">${DIL.map((d, i) => `<div><span class="n">${i + 1}</span><b>${d.topic}</b><span>You: ${d.opts[picks[i]][0]}</span><span class="me">Me: ${d.opts[d.mine][0]}</span></div>`).join('')}</div>
      <div class="row"><a class="btn" href="#contact">Talk to me about it →</a><button class="btn ghost" id="gAgain">Play again</button></div></div>`;
    $('#gAgain').addEventListener('click', () => { round = 0; choice = null; picks = []; renderGame(true); });
    if (focusNext) $('#gAgain').focus();
    return;
  }
  const d = DIL[round], chosen = choice !== null;
  g.innerHTML = `<div class="anim"><div class="g-meta"><span>Scenario ${round + 1} of 3 · ${d.topic}</span><span>${d.where}</span></div>
    <p class="g-sit">${d.sit}</p>
    <div class="opts">${d.opts.map(([t, l, , res], i) => {
      const yours = chosen && i === choice, mine = chosen && i === d.mine;
      const tag = !chosen ? '' : yours && mine ? 'You + me' : yours ? 'Your call' : mine ? 'My call' : '';
      return `<button class="opt ${yours ? 'yours' : ''} ${mine ? 'mine' : ''} ${chosen && !yours && !mine ? 'dim' : ''}" data-i="${i}" ${chosen ? 'aria-disabled="true"' : ''}><span class="k">${'ABC'[i]}</span><span class="t"><b>${t}.</b> ${l}</span><span class="tg">${tag}</span>${chosen ? `<span class="res">${res}</span>` : ''}</button>`;
    }).join('')}</div>
    ${chosen ? `<div class="reveal"><div class="v">${choice === d.mine ? 'Same call as me.' : 'I chose differently. Here\'s why.'}</div>
      <p class="did">I chose ${'ABC'[d.mine]}: ${d.opts[d.mine][0].toLowerCase()}.</p>
      <p>${d.why}</p><p><b>Trade‑off I accepted:</b> ${d.cost}</p><p><b>Outcome:</b> ${d.out}</p>
      <div class="go"><a href="${d.url}">See it in ${d.repo} ↗</a><button class="btn" id="gNext">${round === 2 ? 'See your result →' : 'Next scenario →'}</button></div></div>` : ''}</div>`;
  $$('.opt', g).forEach((b) => b.addEventListener('click', () => { if (choice !== null) return; choice = +b.dataset.i; picks.push(choice); renderGame(); $('#gNext').focus({ preventScroll: true }); }));
  if (chosen) $('#gNext').addEventListener('click', () => { round++; choice = null; renderGame(true); });
  else if (focusNext) $('.opt', g).focus({ preventScroll: true });
}
renderGame();

/* ---------- WORK: independent prototypes ---------- */
const PROJ = [
  { n: 'Signal', repo: 'signal-feedback-intelligence', k: 'Product discovery', tests: 6, featured: true,
    q: 'Which customer problems deserve engineering time, and can I show the evidence?',
    key: 'Volume is a proxy for reach, not proof of demand. The tool recommends; the PM decides.',
    users: 'PMs reviewing weekly feedback; support leads; engineering leads estimating effort. Hypothesised segments, not interview findings.',
    problem: 'Teams get feedback from tickets, surveys and conversations, but duplicate requests and competing priorities make it hard to know what to build next.',
    hyp: 'A transparent theme summary with editable prioritisation assumptions reduces time spent manually triaging feedback without losing source context. (From the PRD.)',
    prd: [['P0', 'Feedback ingestion with clear validation errors'], ['P0', 'One allowed theme and sentiment per record; offline by default'], ['P0', 'Evidence view: original feedback and source per theme'], ['P0', 'RICE = reach × impact × confidence ÷ effort, recalculated live'], ['P0', 'CSV export of themes, assumptions and scores'], ['P1', 'Optional, opt‑in AI classification with server‑only keys'], ['P2', 'Persistence and integrations, deferred until repeated use is validated']],
    prio: 'RICE with explicit, editable assumptions. Default sample scores: Reporting 2.0, Performance 1.5, Usability 1.0. If Reporting\'s effort doubles, it falls to 1.0.',
    metrics: ['Primary: median time to an evidence‑linked opportunity shortlist (proposed target: 25% faster than a manual baseline)', 'Evidence coverage, task success, theme accuracy and decision confidence', 'All targets are proposed hypotheses; none has been measured'],
    trade: ['A small fixed taxonomy keeps decisions auditable but needs manual review for unusual requests', 'JSON import first: the workflow is validated before costly integrations', 'Keyword classifier is simple and can misclassify ambiguous text'],
    valid: ['6 automated unit tests passing (classification, validation, aggregation, RICE)', 'Offline classifier verified on the sample: 18 records, 8 themes, 9 negative', 'Planned: counterbalanced usability study comparing manual triage with Signal, and a human‑labelled accuracy benchmark'],
    status: 'Local, single‑user MVP on synthetic data. No authentication, durable storage or production model evaluation yet.' },
  { n: 'Pulse', repo: 'pulse-product-analytics', k: 'Product analytics', tests: 5, featured: true,
    q: 'Where do users drop off, and is it an activation problem or an acquisition problem?',
    key: 'Investigate the largest sequential drop‑off before redesigning later steps.',
    users: 'Growth PM at a self‑serve B2B SaaS product; analyst checking tracking quality.',
    problem: 'PMs need to find the step that loses users and tell early‑engagement problems apart from acquisition problems.',
    hyp: 'If PMs can see the largest sequential drop‑off by segment, with only complete cohorts compared, they will prioritise the right next improvement.',
    prd: [['P0', 'Ordered, unique‑user funnel: signup → activation → project → paid; duplicates never inflate conversion'], ['P0', 'Weekly cohorts compared only over complete seven‑day windows'], ['P0', 'Validated event import; inconsistent records rejected; CSV export'], ['P0', 'SQLite example that reproduces the funnel counts']],
    prio: 'Fix the biggest sequential leak first; later‑stage redesigns wait until the earlier drop is understood.',
    metrics: ['Primary: activation conversion (users reaching activation in sequence ÷ users who signed up)', 'Secondary: paid conversion, per‑step conversion, week 1–3 retention', 'Guardrail: share of malformed records, never silently included'],
    trade: ['Day‑granular timestamps: same‑day events follow the defined funnel order', 'A conversion sequence does not prove causality', 'Instrumentation gaps, changing segments and survivorship bias can skew results'],
    valid: ['5 automated unit tests passing against hand‑calculated fixtures', 'Planned: five synthetic‑data scenario reviews; target four of five participants find the largest drop‑off within two minutes (not measured)'],
    status: 'Working, dependency‑free browser prototype on synthetic data.' },
  { n: 'Compass', repo: 'compass-product-strategy', k: 'Product strategy', tests: 7, featured: true,
    q: 'How do we explain what we build next, given value, capacity and dependencies?',
    key: 'RICE starts the conversation; it is not an automatic roadmap. Prerequisites move ahead of dependent work.',
    users: 'Product lead managing several teams; engineering lead reviewing scope and blocking work.',
    problem: 'Cross‑functional teams pile up requests with no consistent way to explain priority, capacity and dependencies.',
    hyp: 'If value, prerequisites and goals are visible together, teams make sequencing decisions they can explain, and treat estimates as inputs rather than commitments.',
    prd: [['P0', 'RICE ranking with editable inputs; zero effort rejected'], ['P0', 'Now / Next / Later horizons; unknown, self and circular dependencies rejected'], ['P0', 'Transitive incomplete blockers, goal progress and remaining effort'], ['P0', 'Local persistence, validated JSON import and roadmap export']],
    prio: 'RICE plus Now/Next/Later horizons, with dependency checks and capacity by horizon before anything is committed.',
    metrics: ['Primary: share of active initiatives linked to a goal (enforced by the schema)', 'Secondary: blocked active initiatives, effort by horizon, goal progress'],
    trade: ['Score precision can hide uncertainty', 'Reach estimates may not be comparable across horizons', 'Local only: no multi‑user editing or conflict resolution'],
    valid: ['7 automated unit tests passing (ordering, validation, transitive blockers)', 'Planned: four of five reviewers spot a blocked high‑priority initiative in under two minutes (not measured)'],
    status: 'Working, dependency‑free browser prototype on synthetic data.' },
  { n: 'Variant', repo: 'variant-experimentation', k: 'Experimentation', tests: 7,
    q: 'Is this experiment result a decision to ship?',
    key: 'Recommend shipping only when significance, a meaningful lift and the guardrail all agree.',
    users: 'Growth PM and experiment analyst deciding whether to roll out a feature.',
    problem: 'Teams often treat statistical significance as a decision to ship, or overlook harmful secondary outcomes.',
    hyp: 'If a readout puts guardrails and a minimum meaningful lift beside significance, teams make fewer “significant but wrong” launches.',
    prd: [['P0', 'Two‑sided pooled z‑test, confidence interval, absolute and relative lift'], ['P0', 'Alpha, minimum meaningful lift and guardrail cap drive the recommendation'], ['P0', 'Per‑arm sample‑size estimate; export of results']],
    prio: 'Decision rules: hold on any guardrail breach; inconclusive on sparse counts; ship candidate only if the interval clears the minimum lift.',
    metrics: ['Primary: conversion difference (variant minus control)', 'Secondary: relative lift, confidence interval, p‑value', 'Guardrail: observed adverse‑event rate difference'],
    trade: ['Fixed horizon only; no sequential testing or multiple‑comparison correction', 'Normal approximations fail for sparse counts', 'Guardrail check is descriptive, not a formal non‑inferiority test'],
    valid: ['7 automated unit tests passing against controlled fixtures', 'Target: no ship recommendation on sparse or guardrail‑breaching scenarios (fixture tested)'],
    status: 'Working, dependency‑free browser prototype on synthetic data.' },
  { n: 'Metric', repo: 'metric-saas-intelligence', k: 'SaaS intelligence', tests: 6,
    q: 'What actually created or destroyed recurring revenue this month?',
    key: 'If contraction or churn dominates the bridge, investigate retention before prioritising acquisition.',
    users: 'B2B SaaS PM working with revenue operations and customer success.',
    problem: 'Teams see recurring revenue change but struggle to separate acquisition, expansion and churn from reactivation.',
    hyp: 'If every MRR change is broken into its movements, teams can see what is really driving revenue and choose retention or growth work accordingly.',
    prd: [['P0', 'Closing MRR, NRR, GRR and logo churn by segment and month'], ['P0', 'Customer‑level new, reactivation, expansion, contraction and churn'], ['P0', 'Monthly reconciliation: opening plus net movements equals closing'], ['P0', 'Retention cohorts and a CSV revenue bridge']],
    prio: 'Bridge first: the dominant movement decides whether retention or acquisition work comes next.',
    metrics: ['Closing MRR, net and gross revenue retention, logo churn', 'Revenue movements by type; customer retention cohorts'],
    trade: ['Monthly snapshots miss intra‑month churn, discounts and billing adjustments', 'First observed payment may not be the first lifetime payment'],
    valid: ['6 automated unit tests passing (reconciliation, retention, movements)', 'Planned: five of five finance or product reviewers explain a sample bridge within three minutes (not measured)'],
    status: 'Working, dependency‑free browser prototype on synthetic data; no finance‑system integration.' },
  { n: 'ShopHub', repo: 'shophub-frontend', k: 'E‑commerce experience', tests: 0, noDocs: true,
    q: 'How short can the path from discovery to checkout be?',
    key: 'Validate the core journey before building payments, authentication and fulfilment.',
    users: 'Online shoppers browsing a multi‑category catalogue.',
    problem: 'Shoppers need to find relevant products, compare, save for later and complete an order without unnecessary friction.',
    hyp: 'A short, clearly signposted path from discovery to checkout reduces friction for shoppers.',
    prd: [['MVP', 'Browse, search and filter the catalogue; product details'], ['MVP', 'Cart and wishlist'], ['MVP', 'Validated checkout submitting an order through a Supabase function'], ['Out', 'Payments, production inventory and fulfilment']],
    prio: 'Scope stops at order submission; everything after it waits for validation of the core journey.',
    metrics: ['Proposed: product discovery rate, add‑to‑cart rate, checkout completion, order‑submission reliability', 'Proposed metrics, not measured results'],
    trade: ['React, TypeScript, Redux Toolkit, Tailwind and Supabase', 'Requires a configured Supabase backend for orders and contact'],
    valid: ['Live deployment and test run not verified', 'Next: event instrumentation, automated state tests and checkout usability tests'],
    status: 'Frontend prototype.' }
];
function links(p, cls) {
  const out = [`<a class="${cls || ''}" href="${GH}${p.repo}">GitHub ↗</a>`];
  if (!p.noDocs) out.push(`<a href="${doc(p.repo, 'CASE_STUDY')}">Case study ↗</a>`);
  if (p.demo) out.push(`<a href="${p.demo}">Live demo ↗</a>`);
  return out.join('');
}
$('#featured').innerHTML = PROJ.filter((p) => p.featured).map((p) => `<article class="fcard">
  <span class="pk">${p.k}</span><h4 class="pn">${p.n}</h4><p class="pq">${p.q}</p><p class="pdec">${p.key}</p>
  <div class="arts"><span>Hypothesis</span><span>PRD</span><span>RICE</span><span>Success metrics</span><span>${p.tests} tests passing</span></div>
  <div class="plinks"><button class="primary" data-p="${p.n}">Open case file</button>${links(p)}</div></article>`).join('');
$('#secondary').innerHTML = PROJ.filter((p) => !p.featured).map((p) => `<div class="mrow"><div><span class="pk">${p.k}</span><span class="pn">${p.n}</span></div><p>${p.q} ${p.key}</p>
  <div class="plinks"><button data-p="${p.n}">Case file</button>${links(p)}</div></div>`).join('');
const pd = $('#pd');
let opener = null;
function openCase(name, btn) {
  const p = PROJ.find((x) => x.n === name);
  opener = btn;
  const docLinks = p.noDocs ? `<a class="primary" href="${GH}${p.repo}">README on GitHub ↗</a>` :
    `<a class="primary" href="${GH}${p.repo}">GitHub ↗</a><a href="${doc(p.repo, 'CASE_STUDY')}">Case study ↗</a><a href="${doc(p.repo, 'PRD')}">PRD ↗</a><a href="${doc(p.repo, 'METRICS')}">Metrics plan ↗</a><a href="${doc(p.repo, 'QA')}">QA plan ↗</a>`;
  $('#pdBody').innerHTML = `<p class="kick red">Independent prototype · ${p.k} · synthetic data</p><h3 id="pdTitle">${p.n}</h3>
    <div class="grid2"><div><h4>Problem</h4><p>${p.problem}</p></div><div><h4>Users</h4><p>${p.users}</p></div></div>
    <h4>Product hypothesis</h4><p>${p.hyp}</p>
    <h4>${p.noDocs ? 'MVP scope' : 'PRD scope'}</h4><table>${p.prd.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>
    <h4>Prioritisation and key decision</h4><p>${p.prio}</p><p class="note">${p.key}</p>
    <div class="grid2"><div><h4>Success metrics</h4><ul>${p.metrics.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <div><h4>Trade‑offs and limitations</h4><ul>${p.trade.map((x) => `<li>${x}</li>`).join('')}</ul></div></div>
    <h4>Validation method and status</h4><ul>${p.valid.map((x) => `<li>${x}</li>`).join('')}</ul><p class="note">${p.status}</p>
    <div class="plinks">${docLinks}</div>`;
  if (pd.showModal) pd.showModal(); else pd.setAttribute('open', '');
  $('#pdX').focus();
}
$('#work').addEventListener('click', (e) => { const b = e.target.closest('button[data-p]'); if (b) openCase(b.dataset.p, b); });
$('#pdX').addEventListener('click', () => pd.close());
pd.addEventListener('click', (e) => { if (e.target === pd) pd.close(); });
pd.addEventListener('close', () => { if (opener) opener.focus(); });

/* ---------- ABOUT: skills ---------- */
const SKILLS = [
  ['Product strategy', 'Product vision, Discovery, Roadmapping, RICE, Prioritisation, Stakeholder management, Competitive analysis'],
  ['Product execution', 'PRDs, Agile, Scrum, User stories, Acceptance criteria, Backlog management, Sprint planning, UAT'],
  ['Product analytics', 'SQL, Python, Power BI, Tableau, Mixpanel, GA4, Funnel analysis, Cohort analysis, KPI measurement'],
  ['Technical product management', 'APIs, Integrations, SDLC, Industrial IoT, Predictive analytics, Generative AI, OpenAI API integration'],
  ['Design and collaboration', 'Figma, Jira, Confluence, Azure DevOps, Workflow mapping, Cross‑functional communication']
];
$('#skills').innerHTML = SKILLS.map(([h, s]) => `<div><b>${h}</b><div class="chips">${s.split(', ').map((x) => `<span>${x}</span>`).join('')}</div></div>`).join('');

/* ---------- THEME TOGGLE ---------- */
{
  const root = document.documentElement, btn = $('#themeBtn'), mq = matchMedia('(prefers-color-scheme: dark)');
  const meta = document.querySelector('meta[name="theme-color"]');
  const current = () => root.dataset.theme || (mq.matches ? 'dark' : 'light');
  const sync = () => {
    const dark = current() === 'dark', label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    btn.setAttribute('aria-label', label); btn.title = label; btn.classList.toggle('is-dark', dark);
    if (meta) meta.content = getComputedStyle(document.body).backgroundColor;
  };
  btn.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    sync();
  });
  mq.addEventListener('change', sync);
  sync();
}
}
