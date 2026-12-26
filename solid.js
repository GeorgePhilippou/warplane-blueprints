/* The 3D view. Each aircraft is built from the outlines used by the flat views: the side gives heights, the top gives widths and wing shapes,
   the front gives wing angle and thickness. Panel lines and rivets are then projected onto the finished surfaces.
   World space is in centimetres: x runs from nose to tail, y is up, z is towards the aircraft's own left. models.js describes each aircraft. */
const SOLID = (() => {
let T;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const table = pts => u => { if (u <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (u <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (u - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0] || 1)); return pts[pts.length - 1][1]; };
const even = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
/* closer together at the ends, where shapes curve most */
const ends = (a, b, n, both = true) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * (both ? (1 - Math.cos(Math.PI * i / n)) / 2 : Math.sin(Math.PI / 2 * i / n)));

/* ---- outlines ---- */
function flat(d, k = 1) {
  const out = []; let cur, x = 0, y = 0;
  for (const [, c, a] of d.matchAll(/([MmLlHhVvCcZz])([^MmLlHhVvCcZz]*)/g)) {
    const n = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number), rel = c > 'Z', C = c.toUpperCase();
    if (C === 'Z') { if (cur) { cur.push([...cur[0]]); [x, y] = [cur[0][0] / k, cur[0][1] / k]; } continue; }
    const step = { M: 2, L: 2, H: 1, V: 1, C: 6 }[C];
    for (let i = 0; i + step <= n.length || (i === 0 && !n.length); i += step) {
      const X = j => n[i + j] + (rel ? x : 0), Y = j => n[i + j] + (rel ? y : 0);
      if (C === 'C') { const [x0, y0, x1, y1, x2, y2, x3, y3] = [x, y, X(0), Y(1), X(2), Y(3), X(4), Y(5)]; for (let s = 1; s <= 6; s++) { const t = s / 6, u = 1 - t; cur.push([(u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3) * k, (u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3) * k]); } x = x3; y = y3; continue; }
      const nx = C === 'V' ? x : X(0), ny = C === 'H' ? y : C === 'V' ? n[i] + (rel ? y : 0) : Y(1); x = nx; y = ny;
      if (C === 'M' && i === 0) out.push(cur = [[x * k, y * k]]); else cur.push([x * k, y * k]);
    }
  }
  return out;
}
const cuts = (poly, u, ax) => { const r = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; if ((a[ax] <= u) !== (b[ax] <= u)) r.push(lerp(a[1 - ax], b[1 - ax], (u - a[ax]) / (b[ax] - a[ax]))); } return r.sort((p, q) => p - q); };
const area = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2);
const box2 = polys => { const q = polys.flat(); return [Math.min(...q.map(a => a[0])), Math.min(...q.map(a => a[1])), Math.max(...q.map(a => a[0])), Math.max(...q.map(a => a[1]))]; };
/* pull a hand-drawn edge onto the traced outline wherever the two are close, ignoring aerials, guns and wheels that stick out */
function snap(edge, real, a, b, tol) {
  const N = 90, d = even(a, b, N).map(u => { const e = edge(u), r = real(u, e); return r === undefined || Math.abs(r - e) > tol ? null : r - e; });
  const med = d.map((v, i) => { const w = d.slice(Math.max(0, i - 4), i + 5).filter(x => x !== null).sort((p, q) => p - q); return w.length > 2 ? w[w.length >> 1] : null; });
  const known = med.map((v, i) => [i, v]).filter(x => x[1] !== null); if (!known.length) return edge;
  const f = table(known), sm = med.map((_, i) => { let s = 0, w = 0; for (let j = -4; j <= 4; j++) { const k = Math.exp(-j * j / 6); s += f(i + j) * k; w += k; } return s / w; });
  return u => edge(u) + table(sm.map((v, i) => [i, v]))((u - a) / (b - a) * N);
}

/* ---- meshes ---- */
function mesh(verts, faces) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(verts.flat()), 3)); g.setIndex(faces.flat()); g.computeVertexNormals(); return g; }
/* a tube through rounded cross-sections: [x, top, bottom, half width, roundness above, roundness below, height of the widest point 0..1] in drawing heights (down is positive) */
function loft(st, z0 = 0, M = 40) {
  const v = [], f = [], ring = s => { const [x, t, b, w, n = 2.2, m = n, c = .5, rake = 0, dz = 0] = s, yc = lerp(t, b, c); return Array.from({ length: M }, (_, i) => { const a = i / M * 2 * Math.PI, C = Math.cos(a), Z = Math.sin(a), e = 2 / (Z >= 0 ? n : m), P = Math.sign(Z) * Math.pow(Math.abs(Z), e); return [x - rake * P, -(Z >= 0 ? yc - (yc - t) * Math.pow(Z, e) : yc + (b - yc) * Math.pow(-Z, e)), z0 + dz + w * Math.sign(C) * Math.pow(Math.abs(C), e)]; }); };
  st.forEach((s, k) => { v.push(...ring(s)); if (k) for (let i = 0; i < M; i++) { const a = (k - 1) * M + i, b = (k - 1) * M + (i + 1) % M; f.push([a, a + M, b], [b, a + M, b + M]); } });
  for (const [s, d] of [[st[0], 0], [st[st.length - 1], 1]]) { if (s[3] < .6) continue; const o = v.length; v.push([s[0], -(s[1] + s[2]) / 2, z0 + (s[8] || 0)], ...ring(s)); for (let i = 0; i < M; i++) { const a = o + 1 + i, b = o + 1 + (i + 1) % M; f.push(d ? [o, b, a] : [o, a, b]); } }
  return mesh(v, f);
}
/* a wing, tailplane or fin through sections { le, te, t }: front edge, back edge, thickness. up is the thickness direction */
const FOIL = ends(0, 1, 15).map((u, i, a) => { const x = Math.pow(u, 1.25); return [x, 5 * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4)]; });
function foil(secs, up = [0, 1, 0]) {
  const v = [], f = [], n = FOIL.length, M = 2 * n - 2;
  secs.forEach((s, k) => {
    const at = (x, h) => [0, 1, 2].map(i => lerp(s.le[i], s.te[i], x) + up[i] * h * s.t);
    for (let i = 0; i < n; i++) v.push(at(FOIL[i][0], FOIL[i][1])); for (let i = n - 2; i > 0; i--) v.push(at(FOIL[i][0], -FOIL[i][1]));
    if (k) for (let i = 0; i < M; i++) { const a = (k - 1) * M + i, b = (k - 1) * M + (i + 1) % M; f.push([a, b, a + M], [b, b + M, a + M]); }
  });
  for (const k of [0, secs.length - 1]) { const o = v.length, r = v.slice(k * M, k * M + M); v.push(...r); for (let i = 1; i < M / 2; i++) { const a = o + i, b = o + i + 1, c = o + (M - i) % M, d = o + (M - i - 1) % M; const q = [[a, c, b], [b, c, d]]; f.push(...(k ? q.map(t => [t[0], t[2], t[1]]) : q)); } }
  return mesh(v, f);
}
/* a flat outline given thickness. place(u, v, side) puts it in space */
function slab(poly, place) {
  let p = poly.filter((a, i) => { const b = poly[(i + 1) % poly.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > .05; }); if (p.length < 3) return null;
  const sg = p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0); if (sg < 0) p = p.reverse();
  const tri = [], idx = p.map((_, i) => i), cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  let guard = 0; while (idx.length > 2 && guard++ < 4000) { let cut = false; for (let i = 0; i < idx.length; i++) { const [a, b, c] = [idx[(i + idx.length - 1) % idx.length], idx[i], idx[(i + 1) % idx.length]]; if (cr(p[a], p[b], p[c]) <= 0) continue; if (idx.some(j => j !== a && j !== b && j !== c && cr(p[a], p[b], p[j]) >= 0 && cr(p[b], p[c], p[j]) >= 0 && cr(p[c], p[a], p[j]) >= 0)) continue; tri.push([a, b, c]); idx.splice(i, 1); cut = true; break; } if (!cut) idx.splice(0, 1); }
  const n = p.length, v = [...p.map(q => place(...q, 0)), ...p.map(q => place(...q, 1))], f = [...tri, ...tri.map(t => [t[0] + n, t[2] + n, t[1] + n])];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, o = v.length; v.push(v[i], v[j], v[i + n], v[j + n]); f.push([o, o + 2, o + 1], [o + 1, o + 2, o + 3]); }
  return mesh(v, f);
}
function rod(a, b, r0, r1 = r0, M = 14) {
  const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A).normalize(), u = new T.Vector3(Math.abs(d.y) > .9 ? 1 : 0, Math.abs(d.y) > .9 ? 0 : 1, 0).cross(d).normalize(), w = d.clone().cross(u), v = [], f = [];
  const ring = (c, r) => { for (let i = 0; i < M; i++) { const t = i / M * 2 * Math.PI; v.push(c.clone().addScaledVector(u, r * Math.cos(t)).addScaledVector(w, r * Math.sin(t)).toArray()); } };
  ring(A, r0); ring(B, r1); for (let i = 0; i < M; i++) { const j = (i + 1) % M; f.push([i, j, i + M], [j, j + M, i + M]); }
  for (const [c, r, e] of [[A, r0, 0], [B, r1, 1]]) { const o = v.length; v.push(c.toArray()); ring(c, r); for (let i = 0; i < M; i++) { const a = o + 1 + i, b = o + 1 + (i + 1) % M; f.push(e ? [o, a, b] : [o, b, a]); } }
  return mesh(v, f);
}
function wheel(x, y, z, r, w) {
  const pr = [[0, .36], [.5, .36], [.58, .5], [.78, .5], [.95, .34], [1, 0], [.95, -.34], [.78, -.5], [.58, -.5], [.5, -.36], [0, -.36]], M = 30, v = [], f = [];
  pr.forEach(([q, h], k) => { for (let i = 0; i < M; i++) { const a = i / M * 2 * Math.PI; v.push([x + r * q * Math.cos(a), -y + r * q * Math.sin(a), z + h * w]); } if (k) for (let i = 0; i < M; i++) { const a = (k - 1) * M + i, b = (k - 1) * M + (i + 1) % M; f.push([a, a + M, b], [b, a + M, b + M]); } });
  return mesh(v, f);
}
function flip(g) { const p = g.attributes.position.array.slice(), i = [...g.index.array]; for (let k = 2; k < p.length; k += 3) p[k] = -p[k]; for (let k = 0; k < i.length; k += 3) [i[k + 1], i[k + 2]] = [i[k + 2], i[k + 1]]; const n = new T.BufferGeometry(); n.setAttribute('position', new T.BufferAttribute(p, 3)); n.setIndex(i); n.computeVertexNormals(); return n; }

/* ---- the kit each model is written with ---- */
function kit(pl) {
  const out = [], cache = {};
  const view = v => cache[v] ||= (() => { const w = pl.views[v]; return { w, sil: w.ink ? flat(w.ink.sil, .1).filter(p => p.length > 3) : null }; })();
  const flatShape = (v, s) => flat(path2(s[2], at20(view(v).w, s)));
  const K = {
    out, table,
    polys: (v, part, kinds = 'og') => view(v).w.shapes.filter(s => s[1] === part && kinds.includes(s[0])).flatMap(s => flatShape(v, s)),
    foil, slabOf: slab,
    /* the biggest outline of a part, mirrored halves treated as one side */
    big: (v, part, kinds) => K.polys(v, part, kinds).sort((a, b) => area(b) - area(a))[0],
    real: (v, u, ax) => { const s = view(v).sil; return s ? s.flatMap(p => cuts(p, u, ax)).sort((a, b) => a - b) : []; },
    near: (v, ax) => (u, e) => K.real(v, u, ax).sort((a, b) => Math.abs(a - e) - Math.abs(b - e))[0],
    add(part, geo, o = {}) { if (!geo) return; const m = { part, geo, ...o }; out.push(m); if (o.mirror) out.push({ ...m, geo: flip(geo), twin: true }); return m; },
    /* body from the side and top outlines. cut: a line the top may not rise above, used where the outline includes the fin or canopy */
    body(o) {
      const side = K.big('side', o.part), top = K.big('top', o.topPart || o.part), [a, , b] = box2([side]), x0 = o.x0 ?? a, x1 = o.x1 ?? b;
      const cut = o.cut && table(o.cut), sil = !!view('side').sil, tsil = !!view('top').sil, one = i => u => { const c = cuts(side, clamp(u, a + .3, b - .3), 0); return i ? c[c.length - 1] : c[0]; };
      let t = one(0), k = one(1); if (sil) { t = snap(t, K.near('side', 0), x0, x1, 9); k = snap(k, K.near('side', 0), x0, x1, 9); }
      const tb = box2([top]); let w = u => { const c = cuts(top, clamp(u, tb[1] + .3, tb[3] - .3), 1); return Math.max(...c.map(Math.abs), .2); }; if (tsil) w = snap(w, K.near('top', 1), x0, x1, 8);
      const top_ = u => cut && u >= o.cut[0][0] && u <= o.cut[o.cut.length - 1][0] ? Math.max(t(u), cut(u)) : t(u), keel = o.keel && table(o.keel), key = u => keel && u >= o.keel[0][0] && u <= o.keel[o.keel.length - 1][0] ? Math.min(k(u), keel(u)) : k(u), wide = o.w ? table(o.w) : w;
      const N = f => typeof f === 'number' ? () => f : table(f || [[0, 2.2]]), n = N(o.n), m = N(o.m || o.n), c = N(o.c ?? .5);
      K.top = top_; K.keel = key; K.wide = wide;
      return K.add(o.as || 'body', loft((o.even ? even : ends)(x0, x1, 72).map(u => [u, top_(u), key(u), Math.max(wide(u), .3), n(u), m(u), c(u)]), 0, 48), { main: true });
    },
    canopy(o = {}) {
      const s = K.polys('side', 'cockpit', 'g'), t = K.polys('top', 'cockpit', 'g'), [a, , b] = box2(s), tb = box2(t);
      const hi = u => Math.min(...s.flatMap(p => cuts(p, u, 0)), 1e3), w = u => Math.max(...t.flatMap(p => cuts(p, u, 1)).map(Math.abs), 0), W = o.w && table(o.w), H = o.top && table(o.top);
      const xs = ends(a + .6, b - .6, 34); let lastW = 4;
      return K.add('cockpit', loft(xs.map(u => { let y = H ? H(u) : hi(u); const base = K.top(u) + (o.sink ?? 10); if (y > base) y = base - 1; const q = W ? W(u) : w(clamp(u, tb[1] + .5, tb[3] - .5)) || lastW; lastW = q; return [u, y, base, Math.max(1, q), o.n || 2.3, 6, .93]; }), 0, 40), { main: true, glass: true });
    },
    /* wing or tailplane. z: [root, tip]; y and t can be given as [z, height], [z, thickness] */
    wing(o) {
      const poly = o.poly || K.big('top', o.from || o.part), fr = o.y ? null : K.big('front', o.from || o.part), [z0, z1] = o.z, tol = o.tol ?? 12, B = box2([poly]), tip = Math.min(z1, Math.max(Math.abs(B[0]), Math.abs(B[2])) - .25), sg = Math.abs(B[0]) > B[2] ? -1 : 1, root = Math.max(z0, Math.min(Math.abs(B[0]), Math.abs(B[2])) + .3);
      const e = i => u => { const c = cuts(poly, sg * clamp(Math.abs(u), root, tip), 0); return i ? c[c.length - 1] : c[0]; };
      let le = e(0), te = e(1); if (view('top').sil && !o.raw) { const N = K.near('top', 0); le = snap(le, N, root, tip * .985, tol); te = snap(te, N, root, tip * .985, tol); }
      const zf = o.zf ?? z0 + 40, fy = o.y ? table(o.y) : u => { const g = v => { const c = cuts(fr, v, 0); return c.length ? (c[0] + c[c.length - 1]) / 2 : null; }; if (u >= zf) return g(Math.min(u, tip - 1)); const p = g(zf), q = g(zf + 60), w = Math.max(0, 1 - (zf - u) / zf); return p + (p - q) * (zf - u) / 60 * (w + 1) / 2; };
      const r = o.t || [.13, .09], secs = ends(z0, tip, o.n || 34, false).map(u => { const a = le(u), b = te(u), y = -fy(u), t = Math.max(.4, (b - a) * lerp(r[0], r[1], (u - z0) / (tip - z0))); return { le: [a, y + (o.tilt || 0) * (b - a) * .5, u], te: [Math.max(b, a + .5), y - (o.tilt || 0) * (b - a) * .5, u], t }; });
      secs[secs.length - 1].t *= .4; K[o.part + 'Y'] = fy;
      return K.add(o.part, foil(secs), { mirror: true, flat: true, ...o.opts });
    },
    /* a fin on the centreline, read from the side outline above the body */
    fin(o) {
      const poly = K.big('side', o.from || 'body'), sil = view('side').sil, yT = o.top ?? box2([poly])[1], row = i => y => { const c = cuts(poly, y, 1).filter(x => x >= o.x0 - .01); return i ? c[c.length - 1] : c.length % 2 ? o.x0 : c[0]; };
      let a = row(0), b = row(1); const y0 = o.y0, y1 = yT + .3; if (sil) { const N = K.near('side', 1); a = snap(a, N, y0 - (y0 - y1) * .12, y1, 10); b = snap(b, N, y0, y1, 10); }
      return K.add(o.part || 'tail', foil(ends(y0, y1, 26, false).map((y, i, l) => { const p = a(y), q = Math.max(b(y), p + .5); return { le: [p, -y, o.z || 0], te: [q, -y, o.z || 0], t: Math.max(.5, (q - p) * (o.t || .085)) * (i === l.length - 1 ? .4 : 1) }; }), [0, 0, 1]), o.z ? { mirror: true } : { main: true });
    },
    /* centre body from stations given by hand, smoothed between them */
    hull(part, st, o = {}) { const f = i => table(st.map(s => [s[0], s[i] ?? 2.2])), g = i => { const h = f(i), a = st[0][0], b = st[st.length - 1][0]; return u => { const d = Math.min(35, u - a, b - u); return (h(u - d) + 2 * h(u - d / 2) + 2 * h(u) + 2 * h(u + d / 2) + h(u + d)) / 8; }; }, [t, b, w, n, m, c] = [1, 2, 3, 4, 5].map(g).concat(f(6)); K.top = t; K.keel = b; K.wide = w; const low = st[0][5] !== undefined;
      return K.add(part, loft(ends(st[0][0], st[st.length - 1][0], 72).map(u => [u, t(u), b(u), Math.max(.3, w(u)), n(u), low ? m(u) : n(u), st[0][6] !== undefined ? c(u) : .5]), 0, 48), { main: true, ...o }); },
    missile(x0, x1, y, z, r = 6.4) { const o = { mirror: true, small: true }; K.loft('missile', [[x0, y - .5, y + .5, .5, 2], [x0 + 18, y - r, y + r, r, 2], [x1, y - r, y + r, r, 2]], z, o); for (const [a, b, h] of [[x0 + 48, x0 + 74, 15], [x1 - 48, x1, 19]]) for (const q of [45, 135, 225, 315]) { const c = Math.cos(q * Math.PI / 180), d = Math.sin(q * Math.PI / 180); K.add('missile', foil([{ le: [a, -y + r * d * .8, z + r * c * .8], te: [b, -y + r * d * .8, z + r * c * .8], t: 1.2 }, { le: [a + 14, -y + h * d, z + h * c], te: [b, -y + h * d, z + h * c], t: .6 }], [0, c, -d]), o); } },
    /* the front edge of the wing at one place along it: [x, y down] */
    lead(z) { let best = 1e9, r = [0, 0]; for (const m of out) if (m.part === 'wing') { const p = m.geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const s = p[i] + Math.abs(p[i + 2] - z) * 4; if (s < best) { best = s; r = [p[i], -p[i + 1]]; } } } return r; },
    /* explicit surface: rows of [front x, back x, height, z, thickness] */
    surf: (part, rows, o = {}) => K.add(part, foil(rows.map(([a, b, y, z, t]) => ({ le: [a, -y, z], te: [b, -(o.te ? o.te(y) : y), z], t })), o.up), { mirror: true, flat: !o.up, ...o }),
    loft: (part, st, z = 0, o = {}) => K.add(part, loft(st, z), o),
    slab: (part, poly, z0, z1, o = {}) => K.add(part, slab(poly, (x, y, s) => [x, -y, s ? z0 : z1]), o),
    rod: (part, a, b, r0, r1, o = {}) => K.add(part, rod([a[0], -a[1], a[2]], [b[0], -b[1], b[2]], r0, r1), o),
    wheel: (part, x, y, z, r, w, o = {}) => K.add(part, wheel(x, y, z, r, w), { wheel: true, ...o }),
    /* propeller: x of the blades, radius, number of blades, spinner length and radius */
    prop(o) {
      const { x, R, n, len, r, z = 0, y = 0, wide = .11, first = 90, x0 = 0, round = 2 } = o, one = zz => {
        if (len) K.add('propeller', loft(ends(0, 1, 18, false).map(u => { const q = 1 - u, h = r * Math.pow(1 - Math.pow(q, round), 1 / round); return [x0 + len * u, y - h, y + h, Math.max(h, .2), 2]; }), zz, 28), { spin: true, hub: true });
        for (let i = 0; i < n; i++) { const a = (first + i * 360 / n) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), rows = [[.12, .5, 48], [.2, .62, 42], [.35, .95, 34], [.55, 1, 26], [.75, .88, 20], [.9, .62, 17], [.97, .36, 16], [1, .1, 16]].map(([q, w, tw]) => { const h = R * wide * w, t = tw * Math.PI / 180, C = R * q, dx = h * Math.sin(t), dy = h * Math.cos(t), P = (sx, sy) => [x + sx, -y + C * s + sy * c, zz + C * c - sy * s]; return { le: P(-dx, -dy), te: P(dx, dy), t: h * .22 }; }); K.add('propeller', foil(rows, [1, 0, 0]), { spin: true }); }
      };
      one(z); if (z) one(-z);
    }
  };
  return K;
}
let path2;
/* swinging wings are drawn fully swept; the model is built with them forward */
const at20 = (w, s) => s[4] && w.swing ? (x, y) => w.f(...w.swing(x, y, 20)) : w.f;

/* ---- projecting lines ---- */
/* a height map of some meshes: at (u, v), the largest or smallest value of the third axis */
function relief(geos, u, v, w, sign, cell = 1.5) {
  let a0 = 1e9, b0 = 1e9, a1 = -1e9, b1 = -1e9; for (const g of geos) { const p = g.attributes.position.array; for (let i = 0; i < p.length; i += 3) { a0 = Math.min(a0, p[i + u]); a1 = Math.max(a1, p[i + u]); b0 = Math.min(b0, p[i + v]); b1 = Math.max(b1, p[i + v]); } }
  const W = Math.ceil((a1 - a0) / cell) + 3, H = Math.ceil((b1 - b0) / cell) + 3, m = new Float32Array(Math.max(1, W * H)).fill(NaN); a0 -= cell; b0 -= cell;
  for (const g of geos) { const p = g.attributes.position.array, ix = g.index.array; for (let t = 0; t < ix.length; t += 3) {
    const [i, j, k] = [ix[t] * 3, ix[t + 1] * 3, ix[t + 2] * 3], x0 = (p[i + u] - a0) / cell, y0 = (p[i + v] - b0) / cell, x1 = (p[j + u] - a0) / cell, y1 = (p[j + v] - b0) / cell, x2 = (p[k + u] - a0) / cell, y2 = (p[k + v] - b0) / cell, D = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(D) < 1e-6) continue;
    for (let y = Math.ceil(Math.min(y0, y1, y2) - .02); y <= Math.max(y0, y1, y2) + .02; y++) for (let x = Math.ceil(Math.min(x0, x1, x2) - .02); x <= Math.max(x0, x1, x2) + .02; x++) {
      const b = ((x - x0) * (y2 - y0) - (x2 - x0) * (y - y0)) / D, c = ((x1 - x0) * (y - y0) - (x - x0) * (y1 - y0)) / D; if (b < -.02 || c < -.02 || b + c > 1.02) continue;
      const h = p[i + w] + b * (p[j + w] - p[i + w]) + c * (p[k + w] - p[i + w]), q = y * W + x; if (!(m[q] * sign >= h * sign)) m[q] = h;
    }
  } }
  return (a, b) => { const x = (a - a0) / cell, y = (b - b0) / cell, i = Math.floor(x), j = Math.floor(y); if (i < 0 || j < 0 || i >= W - 1 || j >= H - 1) return NaN; const q = j * W + i, c = [m[q], m[q + 1], m[q + W], m[q + W + 1]], ok = c.filter(h => h === h); if (!ok.length) return NaN; const f = ok.reduce((s, h) => s + h, 0) / ok.length, [d, e, g, h] = c.map(z => z === z ? z : f); return lerp(lerp(d, e, x - i), lerp(g, h, x - i), y - j); };
}

/* leave out lines where the surface turns away from the view they were drawn in: there they would only zigzag */
const facing = (f, a, b, most = 6.5) => { const z = f(a, b); if (z !== z) return NaN; const d = Math.max(...[[2.2, 0], [-2.2, 0], [0, 2.2], [0, -2.2]].map(([u, v]) => { const q = f(a + u, b + v); return q === q ? Math.abs(q - z) : 0; })); return d > most ? NaN : z; };

function build(id) {
  const pl = PLANES[id], K = kit(pl), spec = MODELS[id]; spec.make(K, pl);
  const parts = K.out, skip = new Set(['propeller', 'gear', 'tailwheel', 'missile', ...(spec.skip || [])]), lines = {}, dots = {};
  const solidParts = parts.filter(m => !m.spin && !m.wheel && !m.leg && !m.small), main = solidParts.filter(m => m.main), wings = solidParts.filter(m => m.flat);
  const put = (store, p, group, seg) => { ((store[p] ||= {})[group] ||= []).push(...seg); };
  /* one drawn line, followed across a surface in short steps */
  const run = (p, pts, dot, place, group = 'fixed') => {
    let last = null; const seg = []; if (dot) { for (const q of pts) { const h = place(...q); if (h) seg.push(...h); } put(dots, p, group, seg); return; }
    for (let i = 0; i < pts.length; i++) { const n = i ? Math.max(1, Math.ceil(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) / 7)) : 1; for (let s = 1; s <= n; s++) { const q = i ? [lerp(pts[i - 1][0], pts[i][0], s / n), lerp(pts[i - 1][1], pts[i][1], s / n)] : pts[0], h = place(...q); if (h && last && Math.hypot(h[0] - last[0], h[1] - last[1], h[2] - last[2]) < 26) seg.push(...last, ...h); last = h; } }
    if (seg.length) put(lines, p, group, seg);
  };
  /* every fine line of a view, as [part, points, is it a row of rivets] */
  const ink = v => { const w = pl.views[v], r = [], every = (pts, gap) => { const o = []; let rest = 0; for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); for (let d = rest; d < L; d += gap) o.push([lerp(pts[i - 1][0], pts[i][0], d / L), lerp(pts[i - 1][1], pts[i][1], d / L)]); rest = (rest - L % gap + gap) % gap; } return o; };
    if (w.ink) for (const [p, o] of Object.entries(w.ink.parts)) for (const [k, d] of Object.entries(o)) for (const q of flat(d, .1)) r.push([p, k === 'd' ? [q[0]] : q, k === 'd']);
    const drawnBy = s => !w.ink || (w.keep || []).includes(s[1]) || !w.ink.parts[s[1]];
    for (const s of w.shapes) if ('pfrbg'.includes(s[0]) && drawnBy(s) && (s[0] !== 'g' || !w.ink)) for (const q of flat(path2(s[2], at20(w, s)))) for (const m of s[3] ? [1, -1] : [1]) { const a = q.map(([x, y]) => [x * m, y]); r.push([s[1], 'rb'.includes(s[0]) ? every(a, s[0] === 'r' ? 5 : 16) : a, 'rb'.includes(s[0]), s[4]]); }
    return r; };
  const sideSkip = new Set([...skip, 'wing', 'tailplane', 'stab', 'flap', 'aileron', 'guns', 'radiator', ...(spec.sideSkip || [])]), mainMap = relief(main.map(m => m.geo), 0, 1, 2, 1), own = {};
  for (const [p, pts, dot] of ink('side')) {
    if (sideSkip.has(p)) continue;
    const mine = own[p] ||= solidParts.filter(m => (m.part === p || (m.also || []).includes(p)) && !m.main && !m.flat && !m.plain).map(m => ({ m, hi: relief([m.geo], 0, 1, 2, 1), lo: relief([m.geo], 0, 1, 2, -1) }));
    if (mine.length && !(spec.onBody || []).includes(p)) for (const m of mine) for (const [f, e] of [[m.hi, .3], [m.lo, -.3]]) run(p, pts, dot, (x, y) => { const z = facing(f, x, -y); return z === z ? [x, -y, z + e] : null; });
    if (!mine.length || mine.every(m => p !== m.m.part) || (spec.onBody || []).includes(p)) for (const e of [1, -1]) run(p, pts, dot, (x, y) => { const z = facing(mainMap, x, -y); return z === z && z > .2 ? [x, -y, (z + .3) * e] : null; });
  }
  const fixed = solidParts.filter(m => !m.swing), over = relief(fixed.map(m => m.geo), 0, 2, 1, 1), under = relief(wings.filter(m => !m.swing).map(m => m.geo), 0, 2, 1, -1), sw = wings.filter(m => m.swing), swO = sw.length && relief(sw.map(m => m.geo), 0, 2, 1, 1), swU = sw.length && relief(sw.map(m => m.geo), 0, 2, 1, -1), flatParts = new Set(['wing', 'aileron', 'flap', 'tailplane', 'stab', 'tail', 'light', 'slat', 'guns', 'fold', 'lerx', 'glove']);
  for (const [p, pts, dot, swing] of ink('top')) {
    if (skip.has(p) || (spec.topSkip || []).includes(p)) continue;
    const O = swing ? swO : over, U = swing ? swU : under, g = swing ? 'swing' : 'fixed';
    run(p, pts, dot, (l, x) => { const y = facing(O, x, -l, flatParts.has(p) ? 1.5 : 6.5); return y === y ? [x, y + .3, -l] : null; }, g);
    if (flatParts.has(p)) run(p, pts, dot, (l, x) => { const y = facing(U, x, -l, 1.5); return y === y ? [x, y - .3, -l] : null; }, g);
  }
  /* where each numbered marker goes: [x, y, z] on the surface, and which way that surface faces */
  const at = {}, tryAt = (p, geos, flatFirst) => {
    const V = pl.views, s = V.side.at[p] && V.side.f(...V.side.at[p]), t = V.top.at[p] && V.top.f(...V.top.at[p]), f = V.front.at[p] && V.front.f(...V.front.at[p]);
    const S = () => { if (!s) return; const z = relief(geos, 0, 1, 2, 1, 3)(s[0], -s[1]); return z === z && { p: [s[0], -s[1], z], n: [0, 0, 1] }; }, U = () => { if (!t) return; const y = relief(geos, 0, 2, 1, 1, 3)(t[1], -t[0]); return y === y && { p: [t[1], y, -t[0]], n: [0, 1, 0] }; }, F = () => { if (!f) return; const x = relief(geos, 2, 1, 0, -1, 3)(f[0], -f[1]); return x === x && { p: [x, -f[1], f[0]], n: [-1, 0, 0] }; };
    return flatFirst ? U() || S() || F() : S() || U() || F();
  };
  const all = new Set(Object.values(pl.views).flatMap(v => Object.keys(v.at)));
  for (const p of all) {
    if (spec.at && spec.at[p]) { const [x, y, z, n = [0, 0, 1]] = spec.at[p]; at[p] = { p: [x, -y, z], n }; continue; }
    const mine = parts.filter(m => m.part === p), flatOne = mine.some(m => m.flat) || ['aileron', 'flap', 'light', 'slat', 'fold'].includes(p);
    let a = mine.length && tryAt(p, mine.map(m => m.geo), flatOne);
    if (!a && mine.length) { mine[0].geo.computeBoundingBox(); const b = mine[0].geo.boundingBox; a = { p: [(b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, b.max.z], n: [0, 0, 1] }; }
    a ||= tryAt(p, solidParts.map(m => m.geo), flatOne); if (a) at[p] = a;
  }
  return { id, parts, lines, dots, at, inner: null, spec, K };
}

/* what is inside, made when X-ray is first switched on */
/* the chosen bombs, hung under the roof of the bay */
function bombs3(pl, load, add) {
  const b = pl.bay; for (const [kind, x, z] of pl.loads[load].items) {
    const [len, wide] = BOMBS[kind], r = wide / 2, x0 = b.x + x, x1 = x0 + len, y = b.y + 4 + (kind === 'upkeep' ? len : wide) / 2, row = (u, k) => [u, y - r * k, y + r * k, Math.max(.3, r * k), 2];
    if (kind === 'box') add('bombs', slab([[x0, y - r], [x1, y - r], [x1, y + r], [x0, y + r]], (u, v, e) => [u, -v, z + (e ? -r : r)]));
    else if (kind === 'upkeep') add('bombs', slab(Array.from({ length: 36 }, (_, i) => [x0 + len / 2 + len / 2 * Math.cos(i * Math.PI / 18), y + len / 2 * Math.sin(i * Math.PI / 18)]), (u, v, e) => [u, -v, z + (e ? -r : r)]));
    else if (kind === 'cookie') add('bombs', loft([row(x0, .6), row(x0 + 12, 1), row(x1, 1)], z, 30));
    else { const t = len * .3, n = kind === 'lb1000' || kind === 'lb500' ? .2 : .32;
      add('bombs', loft([row(x0, .02), row(x0 + len * n * .12, .42), row(x0 + len * n * .35, .72), row(x0 + len * n * .65, .92), row(x0 + len * n, 1), row(x1 - t - len * .12, 1), row(x1 - t * .55, .55), row(x1, .3)], z, 26));
      for (const q of [0, 90, 180, 270]) { const c = Math.cos((q + 45) * Math.PI / 180), d = Math.sin((q + 45) * Math.PI / 180), at = (u, k) => [u, -y + r * k * d, z + r * k * c]; add('bombs', foil([{ le: at(x1 - t * .75, .55), te: at(x1, .25), t: 1.6 }, { le: at(x1 - t * .3, 1), te: at(x1, 1), t: 1 }], [0, c, -d])); } }
  }
}
function insides(M, load) {
  const pl = PLANES[M.id], K = M.K, spec = M.spec, out = [], at = {}, round = new Set(['engine', 'fuel', 'turbo', 'oiltank', 'scram', 'duct', 'fan']), power = new Set(['engine', 'turbo', 'scram', 'duct']), rings = new Set(['frames']), wires = new Set(['cables', 'controls', 'tubes', 'framework', 'spar']);
  const get = v => { const r = {}; for (const s of pl.views[v].shapes) if (s[0] === 'x') for (const q of flat(path2(s[2], at20(pl.views[v], s)))) (r[s[1]] ||= []).push({ q, m: s[3], w: s[4] }); return r; }, side = get('side'), top = get('top'), lines = {};
  const add = (p, geo, o = {}) => { if (!geo) return; out.push({ part: p, geo, ...o }); geo.computeBoundingBox(); const b = geo.boundingBox; if (!at[p]) at[p] = { p: b.getCenter(new T.Vector3()).toArray(), n: null }; };
  const wingAt = z => K.wingY ? -K.wingY(Math.abs(z)) : 0;
  for (const p of new Set([...Object.keys(side), ...Object.keys(top)])) {
    if (p === 'bombs' && pl.bay) { bombs3(pl, load, add); at.bombs.p = [pl.bay.x + pl.bay.w / 2, -pl.bay.y - pl.bay.h / 2, 0]; continue; }
    if ((spec.noInside || []).includes(p)) continue;
    const curve = p === 'fan' || power.has(p) && !/Merlin|DB 60/.test(pl.parts[p][0]) ? 2 : 3;
    const S = side[p] || [], U = top[p] || [];
    if (wires.has(p) || rings.has(p)) { const L = lines[p] = []; for (const { q } of S) for (const z of p === 'framework' || p === 'tubes' ? [-24, 24] : [0]) for (let i = 1; i < q.length; i++) { if (rings.has(p)) { if (i === 1) { const x = q[0][0], t = K.top(x), b = K.keel(x), w = K.wide(x); for (let k = 0; k < 28; k++) for (const j of [k, k + 1]) { const a = j / 28 * 2 * Math.PI; L.push(x, -(t + b) / 2 + (b - t) / 2 * .94 * Math.sin(a), w * .94 * Math.cos(a)); } } } else L.push(q[i - 1][0], -q[i - 1][1], z, q[i][0], -q[i][1], z); }
      if (!S.length) for (const { q, m } of U) for (const s of m ? [1, -1] : [1]) for (let i = 1; i < q.length; i++) L.push(q[i - 1][1], wingAt(q[i - 1][0]), -s * q[i - 1][0], q[i][1], wingAt(q[i][0]), -s * q[i][0]);
      if (L.length) at[p] = { p: L.slice(0, 3), n: null }; continue; }
    const outer = U.filter(({ q }) => { const b = box2([q]), l = Math.min(Math.abs(b[0]), Math.abs(b[2])), x = (b[1] + b[3]) / 2; return b[0] * b[2] > 0 && l > (K.wide ? K.wide(x) : 60) * .8; });
    for (const { q, m, w } of outer) for (const s of m ? [1, -1] : [1]) if (power.has(p) && S.length) {
      const b = box2([q]), g = S[0].q, f = box2([g]), inside = b[1] > f[0] - 40 && b[3] < f[2] + 40; if (b[3] - b[1] < 8) continue;
      const across = q.map(([l, x]) => [x, l]);
      add(p, loft(ends(b[1] + .2, b[3] - .2, 24).map(u => { const v = inside ? clamp(u, f[0] + .2, f[2] - .2) : f[0] + .2 + (u - b[1]) / (b[3] - b[1]) * (f[2] - f[0] - .4), c = cuts(g, v, 0), e = cuts(across, u, 0); return [u, c[0], c[c.length - 1], Math.max(.3, (e[e.length - 1] - e[0]) / 2), curve]; }), -s * (b[0] + b[2]) / 2, 26), { twin: s < 0 });
    } else add(p, slab(q, (l, x, e) => [x, wingAt(l) + (e ? -1 : 1) * (p === 'guns' ? 4 : 7), -s * l]), { swing: !!w, twin: s < 0 });
    const inner = U.filter(u => !outer.includes(u)); if (!S.length || (outer.length && !inner.length && p !== 'gear' && p !== 'guns')) continue;
    if (outer.length && !inner.length) continue;
    const hw = inner.length ? Math.max(...inner.flatMap(({ q, m }) => { const b = box2([q]); return m && b[0] > 4 ? [] : [Math.max(Math.abs(b[0]), Math.abs(b[2]))]; }), 0) : 0, pair = !hw && inner.length ? box2([inner[0].q]) : null;
    for (const { q } of S) {
      const b = box2([q]), W = Math.max(hw || (p === 'pilot' ? 20 : p === 'armour' ? 22 : 14), .5), size = p === 'pilot' && b[2] - b[0] < 26 ? Math.min(W, 10) : W;
      for (const [z0, z1] of pair ? [[pair[0], pair[2]], [-pair[2], -pair[0]]] : [[-size, size]]) {
        const cx = (z0 + z1) / 2, h = (z1 - z0) / 2;
        if ((round.has(p) || p === 'pilot' && b[2] - b[0] < 26) && b[2] - b[0] > 8) add(p, loft(ends(b[0] + .2, b[2] - .2, 24).map(u => { const c = cuts(q, u, 0), t = c[0], k = c[c.length - 1], s = p === 'pilot' ? Math.sqrt(Math.max(0, 1 - ((u - (b[0] + b[2]) / 2) / ((b[2] - b[0]) / 2)) ** 2)) : 1; return [u, t, k, Math.max(.3, h * s), p === 'pilot' ? 2 : curve]; }), cx, 26));
        else add(p, slab(q, (x, y, e) => [x, -y, e ? z0 : z1]));
      }
    }
  }
  return { parts: out, at, lines };
}

/* ---- the viewer ---- */
let R, cv, cam, target, quad, flatScene, flatCam, cur, dpr = 2, built = {}, host;
const V = { yaw: -38, pitch: 17, zoom: 1, x: 0, y: 0 };
const css = n => new T.Color(n);
const SURF = { v: `varying vec3 n,q,wn;void main(){q=position;wn=normal;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  /* on = 1: painted. pa, pb upper colours, pu lower, pk pattern, cut, sz, metal, gx anti-glare panel */
  f: `varying vec3 n,q,wn;uniform vec3 a,b,pa,pb,pu,pg;uniform float o,on,pk,cut,sz,metal;uniform vec2 gx;
float tri(float x){return abs(fract(x)-.5)*2.;}float edge(float v){float w=max(fwidth(v),1e-4);return smoothstep(-w,w,v);}
void main(){float s=gl_FrontFacing?1.:-1.;vec3 m=normalize(n)*s;float l=dot(m,normalize(vec3(-.35,.8,.55)))*.5+.5;
 if(on<.5){gl_FragColor=vec4(mix(a,b,l*l),1.)*o;return;}
 float u=q.x/sz,w=(q.z+q.y*.9)/sz,v=pk<.5?-1.:pk<1.5?sin(u*.0125+1.5*sin(w*.0085+.7))+sin(w*.0115+1.2*sin(u*.0095)+1.):tri((u+.7*w)/330.)+tri((.45*u-w)/270.)-1.;
 float ny=normalize(wn).y*s;vec3 c=mix(pa,pb,edge(v));if(gx.y>0.)c=mix(c,pg,edge(ny-.62)*step(gx.x,q.x)*step(q.x,gx.y)*step(abs(q.z),38.));
 c=mix(pu,c,edge(ny-cut));float k=metal>.5?mix(.42,1.06,smoothstep(.1,1.,l)):mix(.5,1.12,l*l*.5+l*.5);gl_FragColor=vec4(min(c*k,1.),1.)*o;}` };
const IDS = { v: SURF.v, f: `varying vec3 n,q,wn;uniform float id,hot;void main(){vec3 m=normalize(n)*(gl_FrontFacing?1.:-1.);gl_FragColor=vec4(m.xy*.5+.5,id,hot);}` };
const EDGE = `varying vec2 uv_;uniform sampler2D t,d;uniform vec2 px;uniform float w,near,far,o;uniform vec3 c,h;
float Z(vec2 u){float z=texture2D(d,u).x;return near*far/(far-z*(far-near));}
void main(){vec4 m=texture2D(t,uv_);float z=Z(uv_),e=0.,hot=0.;vec2 mn=m.xy*2.-1.;bool on=texture2D(d,uv_).x<1.;
for(int i=0;i<8;i++){float a=float(i)*.785398;vec2 s=vec2(cos(a),sin(a))*px*w;vec4 q=texture2D(t,uv_+s);float y=Z(uv_+s);float g=0.;
 if(abs(q.z-m.z)>.002)g=1.;else if(on){float y2=Z(uv_-s);if(abs(y+y2-2.*z)>.012*z&&y>z)g=1.;vec2 qn=q.xy*2.-1.;if(distance(qn,mn)>.62)g=max(g,.55);}
 e+=g;if(g>0.)hot=max(hot,max(q.w*step(y,z+30.),m.w));}
float k=smoothstep(.6,3.,e)*o;vec3 col=mix(c,h,step(.5,hot));gl_FragColor=vec4(col*k,k);}`;
const LINE = { v: `attribute vec3 a,b;uniform vec2 res;uniform float w,lift;void main(){vec4 p=projectionMatrix*modelViewMatrix*vec4(a,1.),q=projectionMatrix*modelViewMatrix*vec4(b,1.);vec2 d=(q.xy/q.w-p.xy/p.w)*res;float l=length(d);d=l>.0001?d/l:vec2(1.,0.);vec4 r=position.x<.5?p:q;r.xy+=(vec2(-d.y,d.x)*position.y+d*(position.x-.5)*.8)*w/res*r.w;r.z-=lift*r.w;gl_Position=r;}`,
  f: `uniform vec3 c;uniform float o;void main(){gl_FragColor=vec4(c,1.)*o;}` };
const DOT = { v: `uniform float s,lift;void main(){vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);p.z-=lift*p.w;gl_Position=p;gl_PointSize=s;}`, f: `uniform vec3 c;uniform float o;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(c,1.)*o;}` };
const mat = (S, u, x = {}) => new T.ShaderMaterial({ vertexShader: S.v, fragmentShader: S.f, uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])), premultipliedAlpha: true, ...x });

function start(stage) {
  cv = document.createElement('canvas'); cv.id = 'cv'; cv.setAttribute('aria-hidden', 'true'); stage.prepend(cv);
  R = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, premultipliedAlpha: true }); R.autoClear = false; R.setClearColor(0, 0);
  R.outputColorSpace = 'srgb-linear';
  cam = new T.PerspectiveCamera(24, 1, 100, 20000); target = new T.WebGLRenderTarget(4, 4, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, depthTexture: new T.DepthTexture(4, 4) });
  flatScene = new T.Scene(); flatCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  quad = new T.Mesh(g, mat({ v: `varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`, f: EDGE }, { t: target.texture, d: target.depthTexture, px: new T.Vector2(), w: 1.5, near: 100, far: 20000, o: 1, c: new T.Color(1, 1, 1), h: new T.Color(1, .71, .62) }, { transparent: true, depthTest: false, depthWrite: false })); quad.frustumCulled = false; flatScene.add(quad);
  cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => host && host());
}
const raw = hex => { const n = parseInt(hex.slice(1), 16); return new T.Color((n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255); };
const colours = () => { const dark = getComputedStyle(document.querySelector('.sheet')).backgroundColor === 'rgb(14, 55, 107)'; return dark ? { hole: raw('#061a36'), lo: raw('#0a2a55'), hi: raw('#1d4f8f'), glo: raw('#2c5f9d'), ghi: raw('#5a92d4') } : { hole: raw('#0b2c57'), lo: raw('#11427f'), hi: raw('#2a6bb8'), glo: raw('#3b72b6'), ghi: raw('#74a6e2') }; };
const instanced = arr => { const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const n = arr.length / 6, a = new Float32Array(n * 3), b = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { a[i * 3 + k] = arr[i * 6 + k]; b[i * 3 + k] = arr[i * 6 + 3 + k]; } g.setAttribute('a', new T.InstancedBufferAttribute(a, 3)); g.setAttribute('b', new T.InstancedBufferAttribute(b, 3)); g.instanceCount = n; return g; };

/* turn a built model into something to draw */
/* which paint a piece gets: tyres, legs, glass, guns and so on have their own */
function coat(id, m) {
  const P = PAINT[id], one = (c, x = {}) => ({ pa: raw(c), pb: raw(c), pu: raw(c), pg: raw(c), pk: 0, cut: -1, sz: 1, metal: 0, gx: new T.Vector2(0, 0), ...x }), jet = ['superhornet', 'tomcat'].includes(id);
  if (m.dark) return one('#15171a'); if (m.glass) return one('#a9c4d6'); if (m.wheel) return one('#2f3032'); if (m.leg) return one('#a4a9ac');
  if (m.spin) return one(m.hub ? P.hub : '#2a2b2e'); if (m.part === 'exhaust') return one('#6d5545'); if (m.part === 'guns') return one('#34373a'); if (m.part === 'missile') return one('#dfe2e2');
  if (m.part === 'engine' && jet) return one('#5b5e61', { metal: 1 }); if (m.part === 'fan') return one('#3b3e42');
  return { pa: raw(P.a), pb: raw(P.b), pu: raw(P.under), pg: raw(P.glare ? P.glare[2] : P.a), pk: P.kind, cut: P.cut, sz: P.size || 1, metal: P.metal || 0, gx: new T.Vector2(...(P.glare || [0, 0]).slice(0, 2)) };
}
function stageUp(M) {
  const C = colours(), hull = new T.Scene(), ink = new T.Scene(), swing = [], all = [], strokes = [];
  const groupFor = (scene, m) => { if (!m || !m.swing) return scene; const g = new T.Group(); g.userData.side = m.side; swing.push(g); scene.add(g); return g; };
  let id = 0; const ids = {};
  const solid = (m, scene) => { const key = m.part + (m.twin ? 1 : 0) + (m.spin ? 'p' : ''); ids[key] ??= ++id; const mesh = new T.Mesh(m.geo, null), g = m.swing ? groupFor(scene, { swing: 1, side: m.twin ? -1 : 1 }) : scene; mesh.userData = { ...m, geo: null, paint: mat(SURF, { a: m.dark ? C.hole : m.glass ? C.glo : C.lo, b: m.dark ? C.hole : m.glass ? C.ghi : C.hi, o: 1, on: 0, ...coat(M.id, m) }, { side: T.DoubleSide, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }), id: mat(IDS, { id: (ids[key] * 37 % 251 + 2) / 255, hot: 0 }, { side: T.DoubleSide, blending: T.NoBlending }) }; g.add(mesh); all.push(mesh); return mesh; };
  M.parts.forEach(m => solid(m, hull));
  const stroke = (store, p, dot, scene) => { for (const [g, arr] of Object.entries(store)) { if (!arr.length) continue; const sets = g === 'swing' ? [1, -1].map(s => [s, arr.filter((_, i) => { const n = dot ? 3 : 6; return arr[Math.floor(i / n) * n + 2] * s > 0; })]) : [[0, arr]]; for (const [s, a] of sets) { const geo = dot ? new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(a), 3)) : instanced(a), mm = mat(dot ? DOT : LINE, dot ? { s: 2, lift: .00006, c: new T.Color(1, 1, 1), o: .75 } : { res: new T.Vector2(), w: 1, lift: .00006, c: new T.Color(1, 1, 1), o: .7 }, { transparent: true, depthWrite: false, side: T.DoubleSide }), o = new (dot ? T.Points : T.Mesh)(geo, mm); o.frustumCulled = false; o.userData = { part: p, dot }; (s ? groupFor(scene, { swing: 1, side: s }) : scene).add(o); strokes.push(o); } } };
  for (const [p, s] of Object.entries(M.lines)) stroke(s, p, false, ink); for (const [p, s] of Object.entries(M.dots)) stroke(s, p, true, ink);
  const box = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (const m of all) { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; [b.min.x, b.min.y, b.min.z].forEach((v, i) => box[i] = Math.min(box[i], v)); [b.max.x, b.max.y, b.max.z].forEach((v, i) => box[i + 3] = Math.max(box[i + 3], v)); }
  const mid = new T.Vector3((box[0] + box[3]) / 2, (box[1] + box[4]) / 2, 0), pts = [];
  for (const m of all) { const a = m.geometry.attributes.position.array, step = Math.max(1, Math.floor(a.length / 3 / 160)); for (let i = 0; i < a.length; i += 3 * step) pts.push([a[i] - mid.x, a[i + 1] - mid.y, a[i + 2]]); }
  return { M, pts, hull, ink, all, strokes, swing, solid, stroke, box, mid: new T.Vector3((box[0] + box[3]) / 2, (box[1] + box[4]) / 2, 0), size: Math.hypot(box[3] - box[0], (box[5] - box[2])) / 2 };
}
function open(st, load) {
  if (st.inner && st.load === load) return; if (st.inner) [...st.innerAll, ...st.innerStrokes].forEach(o => o.geometry.dispose());
  st.load = load; const M = st.M, I = insides(M, load); M.inner = I; st.inner = new T.Scene(); const n = st.all.length, k = st.strokes.length; I.parts.forEach(m => st.solid(m, st.inner)); st.innerAll = st.all.splice(n);
  for (const [p, a] of Object.entries(I.lines)) st.stroke({ fixed: a }, p, false, st.inner); st.innerStrokes = st.strokes.splice(k); st.innerAll.forEach(m => { m.userData.paint.uniforms.a.value = raw('#5f92cf'); m.userData.paint.uniforms.b.value = raw('#b9d3f0'); });
}
const show = (list, k) => list.forEach(m => { m.material = m.userData[k]; });

/* how far back the camera must stand to fit an aircraft at this tilt, whichever way it is turned */
function reach(st, asp, room) {
  const half = Math.tan(cam.fov / 2 * Math.PI / 180), tall = half * room;
  const need = q => { let most = 0; const cp = Math.cos(q), sp = Math.sin(q); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI, ca = Math.cos(a), sa = Math.sin(a); for (const [x, y, z] of st.pts) { const u = x * ca - z * sa, d = x * sa + z * ca; for (const g of [1, -1]) most = Math.max(most, Math.abs(u) / (half * asp) + g * d * cp + y * sp, Math.abs(y * cp - g * d * sp) / tall + g * d * cp + y * sp); } } return most; };
  st.fit ||= {}; const at = n => st.fit[[n, asp.toFixed(2), room.toFixed(2)]] ||= need(n * 6 * Math.PI / 180), n = V.pitch / 6, f = Math.floor(n);
  return lerp(at(f), at(f + 1), n - f) * 1.03;
}
const wide = st => Math.max((st.box[3] - st.box[0]) / 2, st.box[5]);
/* one aircraft per area of the canvas; two are drawn from the same distance, so they are at the same scale.
   areas: [{ id, x, y, w, h }] in page pixels, pad: space kept clear above and below for names */
function render(areas, S, w, h, pad = 0, after) {
  const all = areas.map(a => built[a.id] ||= stageUp(build(a.id))), W = Math.round(w * 2), H = Math.round(h * 2); dpr = 2;
  if (cv.width !== W || cv.height !== H) { R.setPixelRatio(1); R.setSize(W, H, false); }
  R.setRenderTarget(null); R.setScissorTest(false); R.setViewport(0, 0, W, H); R.setClearColor(0, 0); R.clear();
  const far = Math.max(...all.map((st, i) => reach(st, areas[i].w / areas[i].h, Math.max(.35, 1 - 2 * pad / areas[i].h)))), full = Math.max(...all.map(wide));
  areas.forEach((a, i) => { const x = Math.round(a.x * 2), y = Math.round(a.y * 2), aw = Math.round(a.w * 2), ah = Math.round(a.h * 2); R.setViewport(x, H - y - ah, aw, ah); R.setScissor(x, H - y - ah, aw, ah); R.setScissorTest(true); one(all[i], S, aw, ah, far, full); after && after(a); });
  R.setScissorTest(false);
}
function sweepTo(st, sweep) {
  const spec = st.M.spec, turn = spec.pivot && (sweep - 20) * Math.PI / 180;
  if (spec.pivot) for (const g of st.swing) { const [px, pz] = spec.pivot, s = g.userData.side, a = s * turn, c = Math.cos(a), q = Math.sin(a); g.rotation.y = a; g.position.set(px - (c * px + q * pz * s), 0, pz * s - (-q * px + c * pz * s)); }
}
function one(st, S, W, H, fit, full) {
  cur = st; if (S.xray) open(st, S.load); target.setSize(W, H);
  sweepTo(st, S.sweep);
  st.all.forEach(m => m.visible = !(m.userData.gear && !S.gear));
  /* camera: fit the whole plane whichever way it is turned */
  const ya = V.yaw * Math.PI / 180, pi = V.pitch * Math.PI / 180, asp = W / H, half = Math.tan(cam.fov / 2 * Math.PI / 180);
  const dist = fit / V.zoom + full * .25 * (1 - 1 / V.zoom); st.k = H / dpr / (2 * half * dist);
  cam.aspect = asp; cam.position.set(Math.sin(ya) * Math.cos(pi), Math.sin(pi), Math.cos(ya) * Math.cos(pi)).multiplyScalar(dist).add(st.mid); cam.up.set(0, 1, 0); cam.lookAt(st.mid);
  cam.near = Math.max(15, dist - full * 1.6); cam.far = dist + full * 2.2; cam.setViewOffset(W, H, -V.x * dpr, -V.y * dpr, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const U = quad.material.uniforms; U.px.value.set(1 / W, 1 / H); U.near.value = cam.near; U.far.value = cam.far; U.w.value = dpr * .62;
  const painted = S.paint && !S.xray, part = S.part, hot = painted ? new T.Color(1, .3, .1) : new T.Color(1, .71, .62), white = painted ? new T.Color(.05, .1, .17) : new T.Color(1, 1, 1), k = st.k;
  U.c.value = white; U.h.value = hot; st.all.forEach(m => m.userData.paint.uniforms.on.value = painted ? 1 : 0);
  const setInk = (list, ghost) => { for (const o of list) { const u = o.material.uniforms, on = o.userData.part === part; u.c.value = on && !painted ? hot : white; if (o.userData.dot) { o.visible = !ghost && k > .8; u.s.value = clamp(k * .9, 1.1, 3.6) * dpr; u.o.value = on ? .95 : .7; } else { u.res.value.set(W, H); u.w.value = (on ? 1.3 : clamp(.55 + k * .25, .6, .95)) * dpr; u.o.value = ghost ? (on ? .5 : .16) : on ? 1 : clamp(.35 + k * .35, .4, .85); } } };
  const pass = (scene, list, o, fill) => {
    list.forEach(m => { m.userData.id.uniforms.hot.value = m.userData.part === part ? 1 : 0; m.userData.paint.uniforms.o.value = fill; m.userData.paint.depthWrite = fill === 1; });
    show(list, 'id'); R.setRenderTarget(target); R.setClearColor(0, 0); R.clear(); R.render(scene, cam); R.setRenderTarget(null);
    show(list, 'paint'); R.clearDepth(); R.render(scene, cam); return () => { U.o.value = o; R.render(flatScene, flatCam); };
  };
  setInk(st.strokes, S.xray);
  if (S.xray) { let e = pass(st.hull, st.all, .5, .05); R.render(st.ink, cam); e(); setInk(st.innerStrokes, false); st.innerStrokes.forEach(o => { o.material.uniforms.o.value = .9; }); const vis = st.innerAll; const ns = st.innerStrokes; ns.forEach(o => o.visible = false); e = pass(st.inner, vis, 1, 1); ns.forEach(o => o.visible = true); vis.forEach(m => m.visible = false); R.render(st.inner, cam); vis.forEach(m => m.visible = true); e(); }
  else { const e = pass(st.hull, st.all, 1, 1); R.render(st.ink, cam); e(); }
}
/* the painted aircraft seen exactly square-on, to sit behind a flat drawing placed at tx, ty with k pixels to a centimetre */
function flatPaint(id, S, w, h, view, { k, tx, ty }) {
  const st = built[id] ||= stageUp(build(id)), W = Math.round(w * 2), H = Math.round(h * 2); if (cv.width !== W || cv.height !== H) { R.setPixelRatio(1); R.setSize(W, H, false); }
  R.setRenderTarget(null); R.setScissorTest(false); R.setViewport(0, 0, W, H); R.setClearColor(0, 0); R.clear(); sweepTo(st, S.sweep);
  const [f, up, right] = { side: [[0, 0, -1], [0, 1, 0], [1, 0, 0]], top: [[0, -1, 0], [-1, 0, 0], [0, 0, -1]], front: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] }[view].map(a => new T.Vector3(...a));
  const c = new T.OrthographicCamera(-w / 2 / k, w / 2 / k, h / 2 / k, -h / 2 / k, 1, 9000), at = right.multiplyScalar((w / 2 - tx) / k).add(up.clone().multiplyScalar((ty - h / 2) / k));
  c.position.copy(at).addScaledVector(f, -4000); c.up.copy(up); c.lookAt(at.clone().addScaledVector(f, 10)); c.updateMatrixWorld();
  st.all.forEach(m => { m.visible = !m.userData.spin || !!m.userData.hub; const u = m.userData.paint.uniforms; u.on.value = 1; u.o.value = 1; m.userData.paint.depthWrite = true; }); show(st.all, 'paint'); R.render(st.hull, c); return cv;
}
/* marker positions on screen; hidden ones are behind the aircraft */
function marks(S, w, h, list, exact) {
  const st = cur, M = st.M, ray = new T.Raycaster(), v = new T.Vector3(), out = [];
  for (const p of list) {
    const a = S.xray && M.inner && M.inner.at[p] || M.at[p]; if (!a) continue; let at = new T.Vector3(...a.p), n = a.n && new T.Vector3(...a.n);
    if (M.spec.pivot && (M.spec.swingParts || []).includes(p)) { const [px, pz] = M.spec.pivot, s = Math.sign(at.z), t = s * (S.sweep - 20) * Math.PI / 180, x = at.x - px, z = at.z - pz * s; at.set(px + Math.cos(t) * x + Math.sin(t) * z, at.y, pz * s - Math.sin(t) * x + Math.cos(t) * z); }
    /* parts on the side exist on both sides: use whichever faces the viewer */
    if (n && n.z && cam.position.z < 0 && !(M.spec.oneSide || []).includes(p)) { at.z = -at.z; n.z = -n.z; }
    v.copy(at).project(cam); let hide = false;
    if (n && exact) { const d = at.clone().sub(cam.position), L = d.length(); ray.set(cam.position, d.normalize()); ray.far = L - 9; const hit = ray.intersectObjects(st.all.filter(m => m.visible && !m.userData.spin), false)[0]; hide = !!hit && hit.object.userData.part !== p; }
    out.push({ p, tx: (v.x + 1) / 2 * w, ty: (1 - v.y) / 2 * h, hide });
  }
  return out;
}
function hit(x, y, w, h, S) { const ray = new T.Raycaster(); ray.setFromCamera(new T.Vector2(x / w * 2 - 1, 1 - y / h * 2), cam); const r = ray.intersectObjects((S.xray ? cur.innerAll : cur.all).filter(m => m.visible), false)[0]; return r && r.object.userData.part; }
let loading;
return {
  V, marks, hit, render, flatPaint, get model() { return cur; }, reset() { Object.assign(V, { yaw: -38, pitch: 17, zoom: 1, x: 0, y: 0 }); },
  has: id => !!MODELS[id], names: id => { const b = built[id]; return b ? b.M : null; },
  recolour() { built = {}; },
  load(stage, path, again) { path2 = path; host = again; return loading ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'three.js'; s.onload = () => { try { T = window.THREE; start(stage); ok(); } catch (e) { no(e); } }; s.onerror = no; document.head.append(s); }); }
};
})();
