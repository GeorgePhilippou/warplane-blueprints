{
const $ = id => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
const svg = $('svg'), n1 = n => Math.round(n * 10) / 10, fmt = n => n.toLocaleString('en-GB');
const S = { page: 'spitfire', view: 'side', xray: false, part: 'wing', gear: true, paint: false, names: innerWidth >= 760, sweep: 20, load: 0, z: 1, cx: 0, cy: 0 };
const FAM = {
  raf: { foot: 'raf', planes: ['spitfire', 'hurricane'], scale: [304.8, '10 ft'],
    lead: 'The Spitfire was faster and climbed better. The Hurricane was bigger, steadier and easier to keep flying. Together they made up most of Fighter Command in 1940.',
    stats: [['speed', 'Top speed', 'mph'], ['climb', 'Climb at 10,000 ft', 'ft/min'], ['ceiling', 'Highest altitude', 'ft'], ['range', 'Range, roughly', 'miles'], ['power', 'Engine power', 'hp'], ['loaded', 'Loaded weight', 'lb'], ['area', 'Wing area', 'sq ft'], ['fuel', 'Fuel', 'gallons'], ['rounds', 'Ammunition', 'rounds'], ['fire', 'Firing time', 's'], ['track', 'Gap between wheels', 'ft']] },
  bomber: { foot: 'raf', planes: ['lancaster', 'mosquito'], scale: [609.6, '20 ft'],
    lead: 'Two opposite answers to the same job. The Lancaster was big and defended itself with guns. The Mosquito left the guns at home and outran the fighters.',
    stats: [['speed', 'Top speed', 'mph'], ['bombs', 'Most bombs, normally', 'lb'], ['ceiling', 'Highest altitude', 'ft'], ['range', 'Range, roughly', 'miles'], ['climb', 'Climb', 'ft/min'], ['crew', 'Crew', ''], ['guns', 'Machine guns', ''], ['engines', 'Engines', ''], ['power', 'Power per engine', 'hp'], ['loaded', 'Heaviest take-off weight', 'lb'], ['area', 'Wing area', 'sq ft']] },
  emil: { foot: 'german', planes: ['bf109', 'spitfire'], scale: [304.8, '10 ft'],
    lead: 'The closest match on this site. Both fought over England in 1940, with almost the same speed and power. The Bf 109 climbed better and had cannon. The Spitfire turned tighter and could fire for longer.',
    stats: [['speed', 'Top speed', 'mph'], ['climb', 'Climb', 'ft/min'], ['ceiling', 'Highest altitude', 'ft'], ['range', 'Range, roughly', 'miles'], ['power', 'Engine power', 'hp'], ['loaded', 'Loaded weight', 'lb'], ['area', 'Wing area', 'sq ft'], ['fuel', 'Fuel', 'gallons'], ['rounds', 'Ammunition', 'rounds'], ['fire', 'Main guns run dry after', 's']] },
  wurger: { foot: 'german', planes: ['fw190', 'spitfire5'], scale: [304.8, '10 ft'],
    lead: 'Winter 1941 to summer 1942. The Fw 190 was faster, climbed better, rolled faster and hit harder. The Spitfire V could still turn inside it, but turning alone could not win a fight.',
    stats: [['speed', 'Top speed', 'mph'], ['climb', 'Climb', 'ft/min'], ['ceiling', 'Highest altitude', 'ft'], ['power', 'Engine power', 'hp'], ['loaded', 'Loaded weight', 'lb'], ['area', 'Wing area', 'sq ft'], ['fuel', 'Fuel', 'gallons'], ['rounds', 'Ammunition', 'rounds'], ['fire', 'Main guns run dry after', 's']] },
  wurger9: { foot: 'german', planes: ['fw190', 'spitfire9'], scale: [304.8, '10 ft'],
    lead: 'From summer 1942 it was close to even. At most heights there was little between them in speed or climb. The Spitfire IX was better high up and in a turn, the Fw 190 in a roll or a dive.',
    stats: [['speed', 'Top speed', 'mph'], ['climb', 'Climb', 'ft/min'], ['ceiling', 'Highest altitude', 'ft'], ['range', 'Range, roughly', 'miles'], ['power', 'Engine power', 'hp'], ['loaded', 'Loaded weight', 'lb'], ['area', 'Wing area', 'sq ft'], ['fuel', 'Fuel', 'gallons'], ['rounds', 'Ammunition', 'rounds'], ['fire', 'Main guns run dry after', 's']] },
  marks: { foot: 'raf',
    stats: [['speed', 'Top speed', 'mph'], ['climb', 'Best climb', 'ft/min'], ['ceiling', 'Highest altitude', 'ft'], ['range', 'Range, roughly', 'miles'], ['power', 'Engine power', 'hp'], ['loaded', 'Loaded weight', 'lb'], ['area', 'Wing area', 'sq ft'], ['fuel', 'Fuel', 'gallons'], ['rounds', 'Ammunition', 'rounds'], ['fire', 'Main guns run dry after', 's'], ['track', 'Gap between wheels', 'ft']] },
  jets: { foot: 'jets', planes: ['superhornet', 'tomcat'], scale: [609.6, '20 ft'],
    lead: 'The Tomcat is faster, heavier and carries more fuel. The Super Hornet is newer, simpler to look after and does far more jobs, which is why it took over.',
    stats: [['speed', 'Top speed, clean', 'mph'], ['ceiling', 'Highest altitude', 'ft'], ['thrust', 'Thrust per engine', 'lb'], ['loaded', 'Typical take-off weight', 'lb'], ['area', 'Wing area', 'sq ft'], ['fuel', 'Fuel inside', 'lb'], ['rounds', 'Cannon ammunition', 'rounds'], ['fire', 'Firing time', 's'], ['crew', 'Crew', '']] },
  prop: { foot: 'jets', planes: ['mustang', 'spitfire'], scale: [304.8, '10 ft'],
    lead: 'Both have a Merlin engine, but this is a 1944 Mustang beside a 1940 Spitfire, so four years of progress separate them. The Mustang’s range includes drop tanks.',
    stats: [['speed', 'Top speed', 'mph'], ['climb', 'Climb', 'ft/min'], ['ceiling', 'Highest altitude', 'ft'], ['range', 'Range, roughly', 'miles'], ['power', 'Engine power', 'hp'], ['loaded', 'Loaded weight', 'lb'], ['area', 'Wing area', 'sq ft'], ['fuel', 'Fuel inside', 'gallons'], ['rounds', 'Ammunition', 'rounds'], ['fire', 'Firing time', 's'], ['track', 'Gap between wheels', 'ft']] },
  star: { foot: 'jets', planes: ['darkstar', 'superhornet'], scale: [609.6, '20 ft'],
    lead: 'Darkstar is fictional, so there is little to compare. Its size comes from the film’s full-size model and its speed from the story. The Super Hornet is real.',
    stats: [['mach', 'Top speed, Mach', ''], ['long', 'Length', 'ft'], ['wide', 'Wingspan', 'ft'], ['crew', 'Crew', '']] }
};
const CMP = { compare: 'raf', 'compare-bombers': 'bomber', 'compare-bf109': 'emil', 'compare-fw190': 'wurger', 'compare-fw190-ix': 'wurger9', 'compare-jets': 'jets', 'compare-mustang': 'prop', 'compare-darkstar': 'star' };
const unit = (n, u) => u ? `${fmt(n)} ${u}` : fmt(n);
const isCmp = () => S.page.startsWith('compare'), fam = () => FAM[CMP[S.page] || PLANES[S.page].family];

/* Smooth curve through points, broken at corners (Catmull-Rom to Bezier). */
function path(pts, f) {
  const q = pts.map(p => [...f(p[0], p[1]), p[2]]), c = i => q[i][2] || i === 0 || i === q.length - 1;
  const loop = !q[0][2] && !q[q.length - 1][2] && Math.hypot(q[0][0] - q[q.length - 1][0], q[0][1] - q[q.length - 1][1]) < .1;
  let d = `M${n1(q[0][0])} ${n1(q[0][1])}`;
  for (let i = 0; i < q.length - 1; i++) {
    const a = q[i], b = q[i + 1];
    if (a[2] && b[2]) { d += `L${n1(b[0])} ${n1(b[1])}`; continue; }
    const p = c(i) ? (loop && i === 0 ? q[q.length - 2] : a) : q[i - 1];
    const s = c(i + 1) ? (loop && i + 1 === q.length - 1 ? q[1] : b) : q[i + 2];
    /* limit handles to the segment length, so uneven spacing cannot make bumps */
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const h = (u, v) => { const x = v[0] - u[0], y = v[1] - u[1], l = Math.hypot(x, y) || 1, k = Math.min(l / 6, len / 3) / l; return [x * k, y * k]; };
    const t = h(p, b), w = h(a, s);
    d += `C${n1(a[0] + t[0])} ${n1(a[1] + t[1])} ${n1(b[0] - w[0])} ${n1(b[1] - w[1])} ${n1(b[0])} ${n1(b[1])}`;
  }
  return d;
}
/* Traced line work (ink.js) replaces the drawn outlines where it exists. The drawn shapes stay underneath, unseen, as the areas you tap;
   the parts listed in `keep` are still drawn, because the source drawing leaves them out. */
const KINDS = { l: 'il', t: 'it', f: 'if', d: 'ir' };
function drawing(view) {
  const ink = view.ink; if (!ink) return shapes(view, view.shapes);
  const keep = view.keep || [], seen = s => s[0] === 'x' || keep.includes(s[1]), hidden = s => 'og'.includes(s[0]) && !seen(s), bare = s => 'pfd'.includes(s[0]) && !seen(s) && !ink.parts[s[1]];
  return `<g transform="scale(.1)"><path class="o sil" d="${ink.sil}"/><path class="g pane" data-p="cockpit" d="${ink.glass}"/></g>`
    + shapes(view, view.shapes.filter(s => seen(s) && s[0] !== 'x' && (view.under || []).includes(s[1])))
    + `<g class="hit">${shapes(view, view.shapes.filter(hidden))}</g><g class="ink" transform="scale(.1)">`
    + Object.entries(ink.parts).map(([p, o]) => Object.entries(o).map(([k, d]) => `<path class="${KINDS[k]}" data-p="${p}" d="${d}"/>`).join('')).join('') + '</g>'
    + `<g class="bare">${shapes(view, view.shapes.filter(bare))}</g>`
    + shapes(view, view.shapes.filter(s => seen(s) && s[0] !== 'x' && !(view.under || []).includes(s[1]))) + shapes(view, view.shapes.filter(s => s[0] === 'x'));
}
function shapes(view, list) {
  return list.map(([k, part, pts, m, w]) => {
    const f = w ? (x, y) => view.f(...view.swing(x, y, S.sweep)) : view.f;
    const one = path(pts, f), two = m ? path(pts, (x, y) => { const r = f(x, y); return [-r[0], r[1]]; }) : '';
    return `<path class="${k}" data-p="${part}" d="${one}"/>` + (m ? `<path class="${k}" data-p="${part}" d="${two}"/>` : '');
  }).join('');
}
/* Bombs of the chosen load, in centimetres from the front of the bay: seen from the side or from above */
function bombs(pl, view) {
  const b = pl.bay, id = (x, y) => [x, y];
  return pl.loads[S.load].items.map(([kind, x, lat]) => {
    const [len, wide] = BOMBS[kind], r = wide / 2, out = [], put = pts => out.push(path(pts, id));
    const x0 = b.x + x, x1 = x0 + len, c = view === 'top' ? lat : b.y + 4 + (kind === 'upkeep' ? len : wide) / 2;
    const at = (u, v) => view === 'top' ? [v, u] : [u, v], P = (u, v, k) => [...at(u, v), k];
    if (kind === 'box') put([P(x0, c - r, 1), P(x1, c - r, 1), P(x1, c + r, 1), P(x0, c + r, 1), P(x0, c - r, 1)]);
    else if (kind === 'upkeep') { if (view === 'top') put([P(x0, c - r, 1), P(x1, c - r, 1), P(x1, c + r, 1), P(x0, c + r, 1), P(x0, c - r, 1)]); else { for (const q of [len / 2, 14]) put(Array.from({ length: 25 }, (_, i) => [x0 + len / 2 + q * Math.cos(i * Math.PI / 12), c + q * Math.sin(i * Math.PI / 12)])); } }
    else if (kind === 'cookie') { put([P(x0 + 12, c - r, 1), P(x1, c - r, 1), P(x1, c + r, 1), P(x0 + 12, c + r, 1), P(x0, c + r * .6), P(x0, c - r * .6), P(x0 + 12, c - r, 1)]); put([P(x1 - 60, c - r, 1), P(x1 - 60, c + r, 1)]); }
    else {
      const t = len * .3, n = kind === 'lb1000' || kind === 'lb500' ? .2 : .32;
      put([P(x0, c), P(x0 + len * n * .35, c - r * .72), P(x0 + len * n, c - r), P(x1 - t - len * .12, c - r), P(x1 - t * .55, c - r * .55, 1), P(x1, c - r * .3, 1), P(x1, c + r * .3, 1), P(x1 - t * .55, c + r * .55, 1), P(x1 - t - len * .12, c + r), P(x0 + len * n, c + r), P(x0 + len * n * .35, c + r * .72), P(x0, c)]);
      for (const s of [-1, 1]) put([P(x1 - t * .75, c + s * r * .72, 1), P(x1 - t * .3, c + s * r, 1), P(x1, c + s * r, 1), P(x1, c + s * r * .3, 1)]);
    }
    return out.map(d => `<path class="x" data-p="bombs" d="${d}"/>`).join('');
  }).join('');
}
/* The bay on its own, larger, with a person for size */
function bay() {
  const pl = PLANES[S.page]; if (isCmp() || !pl.bay) return;
  const b = pl.bay, l = pl.loads[S.load], pad = 30, W = b.w + 190, deep = Math.max(b.h, 135), gap = 60, H = deep + gap + b.wide;
  const man = seated('p', 0, 0, 1);
  const rect = (x, y, w, h, open) => open ? `<path d="M${x} ${y + h}V${y}H${x + w}V${y + h}"/>` : `<path d="M${x} ${y}H${x + w}V${y + h}H${x}Z"/>`;
  $('bay').setAttribute('viewBox', `${-pad} ${-pad} ${W + pad * 2} ${H + pad * 2}`);
  $('bay').innerHTML = `<g class="bayline">${rect(0, 0, b.w, b.h, l.open)}${rect(0, deep + gap, b.w, b.wide)}</g><g class="load" transform="translate(${-b.x} ${-b.y})">${bombs(pl, 'side')}</g><g class="load" transform="matrix(0 1 1 0 ${-b.x} ${deep + gap + b.wide / 2})">${bombs(pl, 'top')}</g>`
    + `<g class="man" transform="translate(${b.w + 130} 86)">${man.map(m => `<path d="${path(m[2], (x, y) => [x, y])}"/>`).join('')}</g>`;
  $('loads').innerHTML = pl.loads.map((x, i) => `<button data-load="${i}" aria-pressed="${i === S.load}">${x.name}</button>`).join('');
  $('loadText').textContent = l.text; $('bayNote').textContent = pl.bay.note;
}
/* In 3D every outside part is listed; X-ray lists the inside ones, and the guns */
const shown3 = pl => { const V = ['side', 'top', 'front'].map(v => pl.views[v]), m = SOLID.names(S.page); return [...new Set(V.flatMap(v => Object.keys(v.at)))].filter(p => pl.parts[p] && (S.xray ? V.some(v => v.shapes.some(s => s[1] === p && s[0] === 'x')) || p === 'guns' : V.some(v => v.at[p] && !inside(v, p))) && (!m || m.at[p] || S.xray && m.inner && m.inner.at[p] || S.xray && !m.inner) && (S.gear || !['gear', 'tailwheel'].includes(p))); };
const inside = (view, p) => { const s = view.shapes.filter(x => x[1] === p); return s.length > 0 && s.every(x => x[0] === 'x'); };
/* Parts named in this view for the current mode */
const shown = pl => { if (S.view === '3d') return shown3(pl); const v = pl.views[S.view]; return Object.keys(v.at).filter(p => pl.parts[p] && (S.xray ? v.shapes.some(s => s[1] === p && s[0] === 'x') || p === 'guns' : !inside(v, p))); };

function dim(x1, y1, x2, y2, label) {
  const vert = x1 === x2, t = 6, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const ends = vert ? `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}"/><line x1="${x1 - t}" y1="${y2}" x2="${x1 + t}" y2="${y2}"/>`
    : `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}"/><line x1="${x2}" y1="${y1 - t}" x2="${x2}" y2="${y1 + t}"/>`;
  return `<g class="dim"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>${ends}<text ${vert ? `transform="translate(${x1 - 8} ${y1 + (y2 - y1) * .82}) rotate(-90)"` : `x="${mx}" y="${y1 + 18}"`}>${label}</text></g>`;
}

const ruler = document.createElement('canvas').getContext('2d');
/* Set labels along a row, near their targets, without overlaps. */
function rows(items, W, two) {
  const pad = 14, place = row => {
    row.forEach((l, i) => { l.x = Math.max(l.w / 2 + 2, l.tx); if (i) l.x = Math.max(l.x, row[i - 1].x + row[i - 1].w / 2 + l.w / 2 + pad); });
    for (let i = row.length - 1, lim = W - 2; i >= 0; i--) { const l = row[i]; l.x = Math.min(l.x, lim - l.w / 2); lim = l.x - l.w / 2 - pad; }
  };
  items.sort((a, b) => a.tx - b.tx);
  if (!two) { place(items); items.forEach(l => l.tier = 0); return; }
  items.forEach((l, i) => l.tier = i % 2);
  place(items.filter(l => l.tier === 0)); place(items.filter(l => l.tier === 1));
}

/* Names in rows above and below the aircraft, each with a line to its part. `hold` keeps every name on its side while the model turns. */
const size = W => W >= 760 ? 15 : 14, ROW = 24;
const measure = (pl, p, W) => { ruler.font = `${size(W)}px "Gill Sans", Cabin, sans-serif`; return ruler.measureText(pl.parts[p][0]).width + 4; };
const bands = (pl, list, W) => Math.max(1, Math.ceil(list.reduce((s, p) => s + measure(pl, p, W) + 14, 0) / 2 / (W * .86))) * ROW + 10;
function callouts(pl, labs, W, H, hold, x0 = 0, y0 = 0) {
  labs.forEach(l => l.w = measure(pl, l.p, W));
  let fresh = [...labs].filter(l => hold[l.p] === undefined);
  if (fresh.length) { const half = labs.reduce((s, l) => s + l.w, 0) / 2; let sum = 0; [...labs].sort((a, b) => a.ty - b.ty).forEach(l => { hold[l.p] = sum + l.w / 2 < half ? 1 : 0; sum += l.w; }); }
  let lines = '', text = '';
  for (const up of [1, 0]) {
    const set = labs.filter(l => hold[l.p] === up).sort((a, b) => a.tx - b.tx); let n = 1;
    const tiers = () => Array.from({ length: n }, (_, t) => set.filter((_, i) => i % n === t));
    while (n < set.length && tiers().some(t => t.reduce((s, l) => s + l.w + 14, 0) > W)) n++;
    tiers().forEach((t, r) => { rows(t, W); for (const l of t) {
      const y = y0 + (up ? 18 + r * ROW : H - 10 - r * ROW), x = x0 + l.x, tx = x0 + l.tx, ty = y0 + l.ty;
      lines += `<g class="lab" data-l="${l.p}"><line x1="${x}" y1="${up ? y + 5 : y - 14}" x2="${tx}" y2="${ty}"/><circle cx="${tx}" cy="${ty}" r="3.5"/></g>`;
      text += `<g class="lab" data-l="${l.p}"><rect x="${x - l.w / 2 - 5}" y="${y - 17}" width="${l.w + 10}" height="24" fill="transparent"/><text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size(W)}px">${pl.parts[l.p][0]}</text></g>`;
    } });
  }
  return lines + text;
}

/* The model and the drawing differ by a few centimetres in places, so the paint is trimmed to the drawing's own outlines.
   Small gaps are filled with the paint next to them, and propeller blades are filled straight from the drawing. */
let fills = { of: null }; const mask = document.createElement('canvas');
function fillIn(model, W, H, k, tx, ty) {
  const c = $('fill'), g = c.getContext('2d'), m = mask.getContext('2d'), ink = !!PLANES[S.page].views[S.view].ink;
  for (const e of [c, mask]) if (e.width !== W * 2 || e.height !== H * 2) { e.width = W * 2; e.height = H * 2; }
  if (fills.of !== svg.firstChild.firstChild) {
    fills = { of: svg.firstChild.firstChild, all: [], blades: [], props: [] };
    svg.firstChild.querySelectorAll('.o,.g').forEach(e => {
      const prop = e.dataset.p === 'propeller', hit = e.closest('.hit'), p = [new Path2D(e.getAttribute('d')), e.closest('[transform="scale(.1)"]') ? .1 : 1]; if (!hit) fills.all.push(p); if (!prop) return;
      const b = e.getBBox(); let r = [b.x, b.y, b.x + b.width, b.y + b.height]; if ((!ink || S.page === 'lancaster' && S.view === 'front') && Math.max(b.width, b.height) > 2.2 * Math.min(b.width, b.height)) fills.blades.push(p);
      fills.props = fills.props.filter(q => { const meet = q[0] < r[2] + 3 && r[0] < q[2] + 3 && q[1] < r[3] && r[1] < q[3]; if (meet) r = [Math.min(q[0], r[0]), Math.min(q[1], r[1]), Math.max(q[2], r[2]), Math.max(q[3], r[3])]; return !meet; }); fills.props.push(r);
    });
  }
  const put = (g, list) => { g.fillStyle = '#2a2b2e'; for (const [p, s] of list) { g.setTransform(2 * k * s, 0, 0, 2 * k * s, 2 * tx, 2 * ty); g.fill(p); } g.setTransform(1, 0, 0, 1, 0, 0); };
  m.clearRect(0, 0, W * 2, H * 2); put(m, fills.all);
  g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W * 2, H * 2);
  /* these outlines take in the aerial wire, so only the thinnest gaps are filled */
  const wire = ink && ['hurricane', 'mosquito', 'bf109', 'fw190', 'lancaster'].includes(S.page);
  for (const r of wire ? [5, 2.5] : S.view === 'front' ? [8, 3] : [40, 18, 6]) for (let a = 0; a < 8; a++) { const d = Math.max(1.5, r * k * 2); g.drawImage(model, d * Math.cos(a * Math.PI / 4), d * Math.sin(a * Math.PI / 4)); }
  g.drawImage(model, 0, 0); g.globalCompositeOperation = 'destination-in'; g.drawImage(mask, 0, 0);
  g.globalCompositeOperation = 'destination-over'; g.save(); g.beginPath();
  const thin = []; if (S.page !== 'lancaster' || S.view !== 'front') for (const [x0, y0, x1, y1] of fills.props) { const w = (x1 - x0) * k, h = (y1 - y0) * k, cx = (tx + (x0 + x1) / 2 * k) * 2, cy = (ty + (y0 + y1) / 2 * k) * 2; if (Math.max(w, h) > 2.2 * Math.min(w, h)) for (const q of [-1, 1]) thin.push(h > w ? [cx - w * 1.1, q < 0 ? cy - h * 1.1 : cy + h * .24, w * 2.2, h * .86] : [q < 0 ? cx - w * 1.1 : cx + w * .24, cy - h * 1.1, w * .86, h * 2.2]); else { g.moveTo(cx + Math.max(w, h) * 1.08, cy); g.arc(cx, cy, Math.max(w, h) * 1.08, 0, 7); } }
  g.clip(); if (fills.props.length) g.drawImage(mask, 0, 0); g.restore();
  g.globalCompositeOperation = ink ? 'destination-over' : 'source-over'; put(g, fills.blades);
  /* blades seen edge-on, beyond the hub */
  if (thin.length) { g.save(); g.beginPath(); thin.forEach(r => g.rect(...r)); g.clip(); g.globalCompositeOperation = 'source-over'; g.drawImage(mask, 0, 0); g.restore(); }
}

let drawn = '';
const painted = () => S.paint && !S.xray && (S.view === '3d' || !isCmp());
function draw() {
  const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('class', S.xray && !isCmp() ? 'xr' : '');
  if (S.view === '3d') return draw3(W, H);
  if (isCmp()) {
    const [a, b] = fam().planes.map(p => PLANES[p].views[S.view]);
    const x0 = Math.min(a.box[0], b.box[0]), y0 = Math.min(a.box[1], b.box[1]);
    const x1 = Math.max(a.box[0] + a.box[2], b.box[0] + b.box[2]), y1 = Math.max(a.box[1] + a.box[3], b.box[1] + b.box[3]);
    const k = Math.min(W / (x1 - x0), (H - 34) / (y1 - y0)), tx = (W - k * (x1 - x0)) / 2 - x0 * k, ty = (H - 34 - k * (y1 - y0)) / 2 - y0 * k;
    const yb = ty + y1 * k + 12, tenft = fam().scale[0] * k;
    drawn = ''; svg.innerHTML = `<g class="both" transform="translate(${tx} ${ty}) scale(${k})"><g class="pb">${drawing(b)}</g><g class="pa">${drawing(a)}</g></g>` + dim(W / 2 - tenft / 2, Math.min(yb, H - 22), W / 2 + tenft / 2, Math.min(yb, H - 22), fam().scale[1]);
    return;
  }
  const pl = PLANES[S.page], v = pl.views[S.view], list = shown(pl), wide = W >= 760;
  ruler.font = '15px "Gill Sans", Cabin, sans-serif';
  const small = S.names && !wide ? bands(pl, list, W) : 0, dimV = S.view === 'top', cols = wide && dimV, bandT = wide && !cols ? 62 : 8 + small, bandB = (wide && !cols ? 62 : 6 + small) + 32, left = cols ? Math.max(165, Math.max(...list.map(p => measure(pl, p, W))) + 54) : dimV ? 28 : 0;
  let k = Math.min((W - 8 - 2 * left) / v.box[2], (H - bandT - bandB) / v.box[3]);
  let tx = (W - k * v.box[2]) / 2 - v.box[0] * k;
  let ty = bandT + (H - bandT - bandB - k * v.box[3]) / 2 - v.box[1] * k;
  const zoomed = S.z > 1; draw.base = { k, tx, ty };
  if (zoomed) {
    k *= S.z;
    const hold = (c, at, size, room) => size * k < room ? at + size / 2 : Math.max(at + room / 2 / k - 12 / k, Math.min(at + size - room / 2 / k + 12 / k, c));
    S.cx = hold(S.cx, v.box[0], v.box[2], W); S.cy = hold(S.cy, v.box[1], v.box[3], H);
    tx = W / 2 - S.cx * k; ty = H / 2 - S.cy * k;
  }
  draw.now = { k, tx, ty };
  svg.classList.toggle('fine', k >= (v.fine || .5)); svg.classList.toggle('finest', k >= .95); svg.classList.toggle('zoomed', zoomed);
  svg.style.setProperty('--iw', Math.max(.9, Math.min(3.2, k * .75))); svg.style.setProperty('--rv', n1(5 * k)); svg.style.setProperty('--rw', Math.max(1.1, Math.min(4, k * .95))); svg.style.setProperty('--bv', n1(16 * k));
  /* the plane is only rebuilt when it changes: zooming and dragging just move it */
  const key = [S.page, S.view, S.sweep, S.load].join(), place = `translate(${tx} ${ty}) scale(${k})`;
  if (drawn !== key) { svg.innerHTML = `<g>${drawing(v)}${pl.bay && S.view !== 'front' ? bombs(pl, S.view) : ''}</g><g></g>`; drawn = key; }
  svg.firstChild.setAttribute('transform', place);
  /* in colour, the painted 3D model seen square-on lies behind the line work */
  const coat = painted() && !broken; $('stage').classList.toggle('coat', coat && ready3);
  if (coat) { if (!ready3) load3(); else try { fillIn(SOLID.flatPaint(S.page, S, W, H, S.view, { k, tx, ty }), W, H, k, tx, ty); } catch (e) { broken = true; console.error(e); $('stage').classList.remove('coat'); } }
  let out = '';
  const half = (pl.half ? pl.half(S.sweep) : pl.dims.span[2] / 2) * k, room = pl.dims.span[2] / 2 * k, bottom = ty + (v.box[1] + v.box[3]) * k + 8;
  let dims = '';
  const txt = d => `${d[0]} (${d[1]})`;
  const ft = cm => `${Math.floor(Math.round(cm / 2.54) / 12)} ft ${Math.round(cm / 2.54) % 12} in (${(cm / 100).toFixed(2)} m)`;
  const span = !pl.half || S.sweep === 20 ? pl.dims.span : S.sweep === 68 ? pl.swept : null;
  if (S.view === 'side') dims += dim(tx, bottom, tx + pl.dims.length[2] * k, bottom, txt(pl.dims.length));
  else dims += dim(tx - half, bottom, tx + half, bottom, span ? txt(span) : ft(half / k * 2));
  if (dimV) { const x = Math.max(20, tx - room - 12); dims += dim(x, ty, x, ty + pl.dims.length[2] * k, W > 560 ? txt(pl.dims.length) : pl.dims.length[0]); }
  const labs = list.map((p, i) => { let q = v.at[p]; if (v.moving && v.moving.includes(p)) { const s = Math.sign(q[0]), t = v.swing(Math.abs(q[0]), q[1], S.sweep); q = [t[0] * s, t[1]]; } const [x, y] = v.f(...q); return { p, i: i + 1, tx: tx + x * k, ty: ty + y * k, w: ruler.measureText(pl.parts[p][0]).width + 4 }; });
  const near = l => l.tx > 4 && l.ty > 4 && l.tx < W - 4 && l.ty < H - 4;
  if (S.names && (zoomed || !wide)) out += callouts(pl, zoomed ? labs.filter(near) : labs, W, H, {});
  else if (S.names && cols) {
    /* labels in two columns beside the plane, level with their parts */
    const mid = W / 2, L = [], R = [];
    [...labs].sort((a, b) => a.ty - b.ty).forEach(l => (Math.abs(l.tx - mid) < 40 ? (L.length <= R.length ? L : R) : l.tx < mid ? L : R).push(l));
    for (const [set, d] of [[L, -1], [R, 1]]) {
      set.forEach((l, i) => l.y = Math.max(16, l.ty, i ? set[i - 1].y + 32 : 0));
      for (let i = set.length - 1, lim = H - 12; i >= 0; i--) { set[i].y = Math.min(set[i].y, lim); lim = set[i].y - 32; }
      const x = mid + d * (room + (d < 0 ? 48 : 34));
      out += set.map(l => `<g class="lab" data-l="${l.p}"><line x1="${x - d * 6}" y1="${l.y}" x2="${l.tx}" y2="${l.ty}"/><circle cx="${l.tx}" cy="${l.ty}" r="3.5"/><rect x="${d > 0 ? x - 4 : x - l.w - 4}" y="${l.y - 16}" width="${l.w + 8}" height="32" fill="transparent"/><text x="${x}" y="${l.y + 5}" text-anchor="${d > 0 ? 'start' : 'end'}">${pl.parts[l.p][0]}</text></g>`).join('');
    }
  } else if (S.names) {
    const byY = [...labs].sort((a, b) => a.ty - b.ty), cut = Math.ceil(byY.length / 2), up = byY.slice(0, cut), dn = byY.slice(cut);
    const topY = ty + v.box[1] * k, botY = bottom + 26;
    for (const [set, isUp] of [[up, 1], [dn, 0]]) {
      const two = set.reduce((s, l) => s + l.w + 22, 0) > W * .8; rows(set, W, two);
      for (const l of set) {
        const y = isUp ? Math.max(16, topY - 14) - 0 + (two ? (l.tier ? 0 : -24) : 0) : Math.min(H - 8, botY + 40) - (two ? (l.tier ? 0 : 24) : 12);
        const yy = Math.max(15, Math.min(H - 6, y));
        out += `<g class="lab" data-l="${l.p}"><line x1="${l.x}" y1="${isUp ? yy + 5 : yy - 15}" x2="${l.tx}" y2="${l.ty}"/><circle cx="${l.tx}" cy="${l.ty}" r="3.5"/><rect x="${l.x - l.w / 2 - 6}" y="${yy - 20}" width="${l.w + 12}" height="30" fill="transparent"/><text x="${l.x}" y="${yy}" text-anchor="middle">${pl.parts[l.p][0]}</text></g>`;
      }
    }
  } else {
    /* numbered markers, nudged apart */
    for (let r = 0; r < 60; r++) for (const a of labs) for (const b of labs) if (a !== b) {
      const dx = b.tx - a.tx || .5, dy = b.ty - a.ty || .5, d = Math.hypot(dx, dy); if (d < 21) { const m = (21 - d) / 2 / d; a.tx -= dx * m; a.ty -= dy * m; b.tx += dx * m; b.ty += dy * m; }
    }
    out += labs.map(l => `<g class="num" data-l="${l.p}"><circle cx="${l.tx}" cy="${l.ty}" r="10"/><text x="${l.tx}" y="${l.ty + 4.5}">${l.i}</text></g>`).join('');
  }
  svg.lastChild.innerHTML = out + (zoomed ? '' : dims); draw.labs = labs; mark();
}
/* the 3D view: a canvas behind the same markers */
let settle = 0, ready3 = false, broken = false;
const load3 = () => SOLID.load($('stage'), path, () => draw()).then(() => { if (ready3) return; ready3 = true; if (S.view === '3d') { draw(); chips(); } draw(); }, () => { broken = true; draw(); });
function draw3(W, H, exact = false) {
  drawn = ''; draw.labs = [];
  if (broken) { svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle">This device could not start the 3D view.</text>`; return; }
  if (!ready3) { svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle">Building the 3D model</text>`; load3(); return; }
  if (isCmp()) return both3(W, H, exact);
  const names = S.names ? bands(PLANES[S.page], shown(PLANES[S.page]), W) : 0;
  try { SOLID.render([{ id: S.page, x: 0, y: 0, w: W, h: H }], S, W, H, names); } catch (e) { broken = true; console.error(e); return draw3(W, H); }
  const pl = PLANES[S.page], list = shown(pl), labs = SOLID.marks(S, W, H, list, exact || settle === 0).filter(l => l.tx > 4 && l.ty > 4 && l.tx < W - 4 && l.ty < H - 4).map(l => ({ ...l, i: list.indexOf(l.p) + 1 })), seen = labs.filter(l => !l.hide), home = seen.map(l => [l.tx, l.ty]);
  if (S.names) { const now = steady(S.page, seen, exact || settle === 0); svg.innerHTML = callouts(pl, now.list, W, H, now.hold); draw.labs = now.list; return mark(); }
  for (let r = 0; r < 40; r++) for (const a of seen) for (const b of seen) if (a !== b) { const dx = b.tx - a.tx || .5, dy = b.ty - a.ty || .5, d = Math.hypot(dx, dy); if (d < 21) { const m = (21 - d) / 2 / d; a.tx -= dx * m; a.ty -= dy * m; b.tx += dx * m; b.ty += dy * m; } }
  svg.innerHTML = seen.map((l, i) => { const [x, y] = home[i], far = Math.hypot(x - l.tx, y - l.ty) > 9; return `<g class="num" data-l="${l.p}">${far ? `<line x1="${x}" y1="${y}" x2="${l.tx}" y2="${l.ty}"/>` : ''}<circle cx="${l.tx}" cy="${l.ty}" r="10"/><text x="${l.tx}" y="${l.ty + 4.5}">${l.i}</text></g>`; }).join('');
  draw.labs = seen; mark();
}
/* while turning, keep the names that were showing, on the side they were on; choose again once it stops */
const held = {};
function steady(id, seen, stopped) {
  const h = held[id]; if (stopped || !h) return held[id] = { list: seen, set: new Set(seen.map(l => l.p)), hold: {} };
  return { list: seen.filter(l => h.set.has(l.p)), hold: h.hold };
}
/* two aircraft at the same scale: next to each other, or one above the other on a narrow screen */
const MAIN = ['wing', 'cockpit', 'engine', 'propeller', 'radiator', 'intake', 'guns', 'tail', 'stab', 'gear'], CORE = ['engine', 'turbo', 'pilot', 'fuel', 'guns', 'radar', 'bombs', 'ammo'];
function both3(W, H, exact) {
  const ids = fam().planes, side = W > H * 1.5, w = side ? W / 2 : W, h = side ? H : H / 2, head = 46, stopped = exact || settle === 0;
  const areas = ids.map((id, i) => ({ id, x: side ? i * w : 0, y: (side ? 0 : i * h) + head, w, h: h - head })), pick = (id, m) => (S.xray ? CORE : MAIN).filter(p => PLANES[id].parts[p] && (S.gear || p !== 'gear') && (!m || (S.xray ? m.inner && m.inner.at[p] : m.at[p])));
  let out = '';
  const pad = S.names ? Math.max(...ids.map(id => bands(PLANES[id], pick(id, SOLID.names(id)), w))) : 0;
  try {
    SOLID.render(areas, { ...S, part: null }, W, H, pad, a => {
      const pl = PLANES[a.id]; out += `<g class="who"><text x="${a.x + a.w / 2}" y="${a.y - 26}">${pl.short}</text><text x="${a.x + a.w / 2}" y="${a.y - 6}">${pl.dims.span[0]} across, ${pl.dims.length[0]} long</text></g>`;
      if (!S.names) return;
      const labs = SOLID.marks(S, a.w, a.h, pick(a.id, SOLID.names(a.id)), stopped).filter(l => !l.hide && l.tx > 4 && l.ty > 4 && l.tx < a.w - 4 && l.ty < a.h - 4), now = steady(S.page + a.id, labs, stopped);
      out += callouts(pl, now.list, a.w, a.h, now.hold, a.x, a.y);
    });
  } catch (e) { broken = true; console.error(e); return draw3(W, H); }
  svg.innerHTML = out;
}
/* while turning, markers follow without checking what hides them; the check runs once it stops */
const turn3 = () => { clearTimeout(settle); settle = setTimeout(() => { settle = 0; if (S.view === '3d') draw(); }, 140); redraw(); };
function mark() {
  svg.querySelectorAll('[data-p]').forEach(e => e.classList.toggle('on', e.dataset.p === S.part));
  svg.querySelectorAll('[data-l]').forEach(e => e.classList.toggle('sel', e.dataset.l === S.part));
  document.querySelectorAll('#chips button').forEach(e => e.setAttribute('aria-pressed', e.dataset.c === S.part));
}
function chips() {
  if (isCmp()) return;
  const pl = PLANES[S.page], list = shown(pl);
  if (!list.includes(S.part)) S.part = list.includes('guns') ? 'guns' : list.includes('bombs') ? 'bombs' : list.includes('wing') ? 'wing' : list[0];
  $('partName').textContent = pl.parts[S.part][0]; $('partText').textContent = pl.parts[S.part][1];
  $('chips').innerHTML = list.map((p, i) => `<button data-c="${p}"><i>${i + 1}</i>${pl.parts[p][0]}</button>`).join('');
}
function pick(p) { S.part = p; if (S.view === '3d') redraw(); const q = PLANES[S.page].parts[p]; $('partName').textContent = q[0]; $('partText').textContent = q[1]; mark(); }

/* ---- guns ---- */
let used = 0, last = 0, firing = 0;
const gun = () => { const g = PLANES[S.page].guns, belts = g.belts || Array(g.n).fill(g.each), rates = g.rates || belts.map(() => g.rate); return { g, belts, rates, total: Math.max(...belts.map((b, i) => b / rates[i] * 60)) }; };
function showGuns() {
  const { g, belts, rates, total } = gun(), left = belts.map((b, i) => Math.max(0, b - used * rates[i] / 60)), done = total - used < .001;
  document.querySelectorAll('#belts i').forEach((e, i) => e.style.transform = `scaleX(${left[i] / (g.names ? belts[i] : g.each)})`);
  const dry = g.names ? [...new Set(g.names.filter((_, i) => left[i] < .001))].map(n => ` ${n} empty.`).join('') : '';
  $('left').textContent = !done ? `${fmt(left.reduce((t, b) => t + Math.ceil(b - .001), 0))} rounds left, ${(total - used).toFixed(1)} seconds${dry ? '.' + dry : ''}` : 'Empty. Time to go home and rearm.';
  $('fire').disabled = done;
}
function tick(t) { if (!firing) return; const { total } = gun(); used = Math.min(total, used + (t - last) / 1000); last = t; showGuns(); if (used < total) requestAnimationFrame(tick); else firing = 0; }
const start = () => { if (!firing && used < gun().total) { firing = 1; last = performance.now(); requestAnimationFrame(tick); } }, stop = () => firing = 0;
function reload() { firing = 0; used = 0; showGuns(); }
$('fire').addEventListener('pointerdown', e => { e.preventDefault(); start(); });
for (const t of ['pointerup', 'pointercancel', 'blur']) addEventListener(t, stop);
$('fire').addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start(); } });
$('fire').addEventListener('keyup', stop);
$('fire').addEventListener('contextmenu', e => e.preventDefault());
$('reload').addEventListener('click', reload);

/* ---- zoom: buttons, pinch, and drag to move ---- */
function zoomState() {
  if (S.view === '3d') { const v = SOLID.V; $('zout').disabled = v.zoom <= .7; $('zin').disabled = v.zoom >= 9; $('zall').disabled = false; $('zall').textContent = isCmp() ? 'Both planes' : 'Whole plane'; $('zoom').firstElementChild.textContent = 'Drag to turn'; return; }
  $('zall').textContent = 'Whole plane';
  $('zout').disabled = $('zall').disabled = S.z <= 1; $('zin').disabled = S.z >= 8;
  $('zoom').firstElementChild.textContent = S.z > 1 ? 'Drag to move around' : PLANES[S.page] ? 'Zoom in for fine detail' : 'Zoom in for a closer look';
}
/* keep the spot at (px, py) on the screen still while the size changes */
function zoom3(f, px = svg.clientWidth / 2, py = svg.clientHeight / 2) {
  if (isCmp()) { px = svg.clientWidth / 2; py = svg.clientHeight / 2; }
  const v = SOLID.V, z = Math.max(.7, Math.min(9, v.zoom * f)), k = z / v.zoom, x = px - svg.clientWidth / 2, y = py - svg.clientHeight / 2;
  v.x = z <= 1 ? 0 : x - (x - v.x) * k; v.y = z <= 1 ? 0 : y - (y - v.y) * k; v.zoom = z; zoomState(); turn3();
}
function zoomTo(z, px = svg.clientWidth / 2, py = svg.clientHeight / 2) {
  const o = draw.now, x = (px - o.tx) / o.k, y = (py - o.ty) / o.k; S.z = Math.max(1, Math.min(8, z)); if (S.z < 1.05) S.z = 1;
  const k = draw.base.k * S.z; S.cx = x + (svg.clientWidth / 2 - px) / k; S.cy = y + (svg.clientHeight / 2 - py) / k; zoomState(); redraw();
}
let queued = 0; const redraw = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; draw(); }); };
const in3 = () => S.view === '3d';
$('zin').addEventListener('click', () => in3() ? zoom3(1.5) : zoomTo(S.z * 1.8)); $('zout').addEventListener('click', () => in3() ? zoom3(1 / 1.5) : zoomTo(S.z / 1.8)); $('zall').addEventListener('click', () => { if (in3()) { SOLID.reset(); zoomState(); turn3(); } else zoomTo(1); });
const fingers = new Map(), drag = { moved: false, gap: 0 }, gapNow = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
svg.addEventListener('pointerdown', e => { if (isCmp() && !in3()) return; if (!fingers.size) drag.moved = false; fingers.set(e.pointerId, [e.clientX, e.clientY]); drag.from = [e.clientX, e.clientY]; if (fingers.size === 2) { drag.gap = gapNow(); drag.z = S.z; drag.moved = true; } });
svg.addEventListener('pointermove', e => {
  const was = fingers.get(e.pointerId); if (!was) return; fingers.set(e.pointerId, [e.clientX, e.clientY]);
  if (in3()) {
    const v = SOLID.V, r = svg.getBoundingClientRect(), dx = e.clientX - was[0], dy = e.clientY - was[1];
    if (fingers.size === 2) { const g = gapNow(), [a, b] = [...fingers.values()]; v.x += dx / 2; v.y += dy / 2; if (drag.gap) zoom3(g / drag.gap, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); drag.gap = g; return; }
    if (!drag.moved && Math.hypot(e.clientX - drag.from[0], e.clientY - drag.from[1]) < 5) { fingers.set(e.pointerId, was); return; }
    if (!drag.moved) { drag.moved = true; svg.setPointerCapture(e.pointerId); }
    if (e.shiftKey) { v.x += dx; v.y += dy; } else { v.yaw -= dx * .38; v.pitch = Math.max(-89, Math.min(89, v.pitch + dy * .32)); }
    return turn3();
  }
  if (fingers.size === 2) { const r = svg.getBoundingClientRect(), [a, b] = [...fingers.values()]; draw.now && zoomTo(drag.z * gapNow() / drag.gap, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); return; }
  if (S.z === 1) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.from[0], e.clientY - drag.from[1]) < 6) return;
  if (!drag.moved) { drag.moved = true; svg.setPointerCapture(e.pointerId); }
  S.cx -= (e.clientX - was[0]) / draw.now.k; S.cy -= (e.clientY - was[1]) / draw.now.k; redraw();
});
for (const t of ['pointerup', 'pointercancel', 'pointerleave']) svg.addEventListener(t, e => fingers.delete(e.pointerId));
svg.addEventListener('wheel', e => { if (isCmp() && !in3() || !e.ctrlKey && !e.metaKey) return; e.preventDefault(); const r = svg.getBoundingClientRect(), f = Math.exp(-e.deltaY * .01); in3() ? zoom3(f, e.clientX - r.left, e.clientY - r.top) : zoomTo(S.z * f, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
svg.addEventListener('keydown', e => { if (!in3()) return; const v = SOLID.V, d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[e.key]; if (d) { e.preventDefault(); v.yaw += d[0]; v.pitch = Math.max(-89, Math.min(89, v.pitch + d[1])); turn3(); } });

/* ---- pages ---- */
function page() {
  const h = location.hash.slice(1);
  S.page = PLANES[h] || CMP[h] ? h : 'spitfire'; S.load = 0; S.z = 1;
  const cmp = isCmp(); if (S.view === '3d' && !cmp && !SOLID.has(S.page)) S.view = 'side'; SOLID.V.zoom = 1; SOLID.V.x = SOLID.V.y = 0;
  const foot = fam().foot, cur = cmp ? { raf: 'compare', german: 'compare-bf109', jets: 'compare-jets' }[foot] : S.page.startsWith('spitfire') ? 'spitfire' : S.page;
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + cur ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const act = document.querySelector('nav a[aria-current]'), nav = document.querySelector('nav');
  if (act) nav.scrollLeft += act.getBoundingClientRect().right > nav.getBoundingClientRect().right || act.getBoundingClientRect().left < nav.getBoundingClientRect().left ? act.getBoundingClientRect().left - nav.getBoundingClientRect().left - 90 : 0;
  firing = 0;
  const F = fam(); document.querySelectorAll('[data-fam]').forEach(e => e.hidden = e.dataset.fam !== F.foot);
  $('pairs').hidden = !cmp; $('marks').hidden = !S.page.startsWith('spitfire');
  document.querySelectorAll('.pairs a').forEach(a => a.hash === '#' + S.page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('fiction').hidden = !cmp && !PLANES[S.page].fictional || cmp && S.page !== 'compare-darkstar'; $('fiction').textContent = cmp ? 'Darkstar is fictional' : 'Fictional';
  $('partband').hidden = $('onePlane').hidden = cmp; $('bothPlanes').hidden = !cmp;
  if (cmp) {
    const [a, b] = F.planes.map(p => PLANES[p]);
    $('name').textContent = 'Side by side'; $('mark').textContent = 'Both drawn at the same scale'; $('cmpLead').textContent = F.lead;
    $('keyA').textContent = a.short; $('keyB').textContent = b.short;
    $('bars').innerHTML = F.stats.map(([k, l, u]) => {
      const m = Math.max(a.stats[k], b.stats[k]);
      return `<div><h3>${l}</h3>` + [a, b].map(x => `<p>${x.short}<span style="width:${x.stats[k] / m * 100}%"></span><b>${unit(x.stats[k], u)}</b></p>`).join('') + '</div>';
    }).join('');
  } else {
    const pl = PLANES[S.page];
    $('name').textContent = pl.name; $('mark').textContent = pl.mark; $('line').textContent = pl.line;
    for (const g of ['good', 'bad']) $(g).innerHTML = pl[g].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    const g = pl.guns; $('gunbox').hidden = !g; const list = pl.real || pl.crew; $('realbox').hidden = !list; $('bombbox').hidden = !pl.bay; bay();
    if (list) $('realTitle').textContent = pl.crewTitle || 'What is real';
    if (list) $('real').innerHTML = list.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    if (g) {
      $('gunLead').textContent = g.lead;
      $('belts').innerHTML = Array.from({ length: g.n }, (_, i) => (g.names ? `<span>${g.names[i]}</span>` : '') + '<div><i></i></div>').join(''); $('belts').className = g.n === 1 ? 'single' : g.names ? 'named' : '';
      reload();
    }
    $('stats').innerHTML = pl.table ? '<tbody>' + pl.table.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('') + '</tbody>' : `<tbody><tr><td>Wingspan</td><td>${pl.dims.span[0]}</td></tr>` + (pl.swept ? `<tr><td>Wingspan, swept back</td><td>${pl.swept[0]}</td></tr>` : '') + `<tr><td>Length</td><td>${pl.dims.length[0]}</td></tr>` + F.stats.filter(l => l[0] !== 'fire' && pl.stats[l[0]] !== undefined).map(([k, l, u]) => `<tr><td>${l}</td><td>${unit(pl.stats[k], u)}</td></tr>`).join('') + (pl.more || []).map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('') + '</tbody>';
  }
  controls();
}
function controls() {
  document.querySelectorAll('#views button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.view));
  const d3 = S.view === '3d'; document.querySelector('[data-v="3d"]').hidden = !isCmp() && !SOLID.has(S.page); $('gearUp').hidden = !d3; $('gearUp').setAttribute('aria-pressed', !S.gear); $('stage').classList.toggle('solid', d3); svg.tabIndex = d3 ? 0 : -1;
  svg.setAttribute('aria-label', d3 ? '3D model. Use the arrow keys to turn it.' : 'Blueprint drawing');
  $('xray').setAttribute('aria-pressed', S.xray); $('paint').setAttribute('aria-pressed', S.paint); $('paint').hidden = isCmp() && !d3; $('stage').classList.toggle('paint', painted()); if (d3 || !painted()) $('stage').classList.remove('coat'); $('zoom').hidden = $('xray').hidden = isCmp() && !d3; $('key').hidden = !isCmp() || d3; $('labels').hidden = isCmp(); $('nameBtn').hidden = !isCmp() || !d3; zoomState();
  $('stage').classList.toggle('named', S.names && (d3 || !isCmp())); $('stage').classList.toggle('two', isCmp() && d3); $('chips').classList.toggle('named', S.names);
  document.querySelectorAll('#labels button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.n === '1') === S.names)); $('nameBtn').setAttribute('aria-pressed', S.names);
  $('swing').hidden = S.view === 'side' || S.page !== 'tomcat' && S.page !== 'compare-jets';
  chips(); draw(); if (d3) chips();
}
$('sweep').addEventListener('input', e => { S.sweep = +e.target.value; $('sweepOut').textContent = S.sweep + '°'; if (!isCmp() && shown(PLANES.tomcat).includes('wing') && S.part !== 'wing') pick('wing'); draw(); });
$('views').addEventListener('click', e => { const v = e.target.dataset.v; if (v) { S.view = v; S.z = 1; controls(); } });
$('xray').addEventListener('click', () => { S.xray = !S.xray; if (S.xray) S.paint = false; controls(); });
$('labels').addEventListener('click', e => { const n = e.target.dataset.n; if (n) { S.names = n === '1'; controls(); } });
/* colour and X-ray cannot show at once, so each turns the other off */
$('paint').addEventListener('click', () => { S.paint = !S.paint; if (S.paint) S.xray = false; controls(); });
$('nameBtn').addEventListener('click', () => { S.names = !S.names; controls(); });
$('gearUp').addEventListener('click', () => { S.gear = !S.gear; controls(); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { SOLID.recolour(); draw(); });
$('loads').addEventListener('click', e => { const n = e.target.dataset.load; if (n) { S.load = +n; bay(); draw(); $('loads').children[n].focus({ preventScroll: true }); } });
$('chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pick(b.dataset.c); if (S.z > 1 && !in3()) { const v = PLANES[S.page].views[S.view]; [S.cx, S.cy] = v.f(...v.at[b.dataset.c]); draw(); } } });
svg.addEventListener('click', e => {
  if (isCmp() || drag.moved) return;
  const g = e.target.closest('[data-l]'); if (g) return pick(g.dataset.l);
  const r = svg.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const near = [...draw.labs].sort((a, b) => Math.hypot(a.tx - x, a.ty - y) - Math.hypot(b.tx - x, b.ty - y))[0];
  if (near && Math.hypot(near.tx - x, near.ty - y) < 24) return pick(near.p);
  if (in3()) { const p = ready3 && SOLID.hit(x, y, svg.clientWidth, svg.clientHeight, S); if (p && shown(PLANES[S.page]).includes(p)) pick(p); return; }
  const p = e.target.dataset.p; if (p && draw.labs.some(l => l.p === p)) pick(p);
});
addEventListener('hashchange', () => { page(); scrollTo(0, 0); });
const ro = new ResizeObserver(draw); ro.observe(svg);
page();
}
