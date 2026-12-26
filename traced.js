/* Which views use the traced line work. keep: parts still drawn by hand on top, because the source drawing leaves them out.
   under: kept parts that sit behind the traced lines. at: label positions in centimetres where the traced shape differs. */
{
  const put = (plane, view, { keep = [], under = [], at = {}, blades = false, move = {}, ink = INK[plane][view] } = {}) => {
    const v = PLANES[plane].views[view], [x0, y0, x1, y1] = ink.bb; Object.assign(v, { ink, keep, under });
    /* blades: the source has its own spinner, so keep only my propeller blades */
    if (blades) v.shapes = v.shapes.filter(([, p, pts]) => p !== 'propeller' || pts.some(q => Math.abs(v.f(...q)[1]) > 60));
    const [bx, by, bw, bh] = v.box, l = Math.min(bx, x0 - 6), t = Math.min(by, y0 - 4), r = Math.max(bx + bw, x1 + 6), b = Math.max(by + bh, y1 + 6); v.box = [l, t, r - l, b - t];
    /* turn centimetres back into the drawing's own units */
    const [ox, oy] = v.f(0, 0), [ax, ay] = v.f(1, 0), [cx, cy] = v.f(0, 1), a = ax - ox, b2 = cx - ox, c = ay - oy, d = cy - oy, det = a * d - b2 * c;
    const back = (x, y) => [(d * x - b2 * y) / det, (a * y - c * x) / det];
    v.shapes = v.shapes.map(s => { if (!move[s[1]]) return s; const [mx, my] = back(...move[s[1]]), n = [...s]; n[2] = s[2].map(([x, y, ...z]) => [x + mx, y + my, ...z]); return n; });
    v.at = { ...v.at }; for (const [p, [x, y]] of Object.entries(at)) if (v.at[p]) v.at[p] = back(x - ox, y - oy);
  };
  const prop = { keep: ['propeller'] }, blades = { ...prop, blades: true };
  put('hurricane', 'side', { ...blades, at: { radiator: [383, 126] } }); put('hurricane', 'top', prop); put('hurricane', 'front', prop);
  put('fw190', 'side'); put('fw190', 'top', { at: { guns: [245, 172], gear: [184, 132] } }); put('fw190', 'front', { at: { propeller: [-100, -62] } });
  put('bf109', 'side'); put('bf109', 'top', { at: { gear: [84, 158] } }); put('bf109', 'front');
  put('lancaster', 'side'); put('lancaster', 'top'); put('lancaster', 'front');
  put('mustang', 'side', { keep: ['tailwheel', 'gear', 'exhaust'] }); put('mustang', 'top', { at: { guns: [225, 306] } }); put('mustang', 'front', { keep: ['gear'], at: { propeller: [-31, -110] } });
  put('mosquito', 'side', { at: { propeller: [50, -85] } }); put('mosquito', 'top', { keep: ['propeller'], under: ['propeller'] }); put('mosquito', 'front');
  const spit = { mast: [467, -96], tailwheel: [827, 58], radiator: [339, 92], oil: [196, 87], cockpit: [385, -50], gunsight: [353, -45], wing: [310, 40], radio: [503, -16] };
  put('spitfire', 'side', { ...blades, at: spit });
  /* the Mk V shared the Mk I's body: same lines, less the parts that changed, which are drawn on top */
  const { guns, oil, exhaust, ...same } = INK.spitfire.side.parts;
  put('spitfire5', 'side', { ...blades, keep: ['propeller', 'guns', 'oil', 'exhaust', 'mirror'], ink: { ...INK.spitfire.side, parts: same }, move: { oil: [-21, -8], mirror: [-19, 10] }, at: { ...spit, mirror: [351, -71] } });
  put('spitfire9', 'side', { at: { mast: [493, -95], radiator: [371, 96], gear: [267, 165], tailwheel: [880, 57], wing: [335, 62], mirror: [390, -65], gunsight: [380, -41], pitot: [336, 50] } });
  put('superhornet', 'side', { keep: ['missile'], move: { missile: [0, -14] }, at: { missile: [1165, -18], hook: [1608, 52] } });
  /* big planes seen whole are drawn small, so let their panel lines show sooner */
  for (const [p, v] of [['superhornet', 'top'], ['tomcat', 'top']]) PLANES[p].views[v].fine = .25;
  put('tomcat', 'side', { at: { pod: [255, 62] } });
}
