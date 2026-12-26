/* How each aircraft is put together in 3D. Lengths are centimetres in drawing coordinates: x from the nose, y down from the thrust line, z out along the wing. */
const MODELS = {};
{
  const gear = { gear: true }, pair = { mirror: true };
  /* a main leg and wheel on each side: top of the leg, wheel centre, wheel radius and width */
  const leg = (K, a, b, r, w, o = {}) => { const m = { gear: true, mirror: true, leg: true }; K.rod('gear', a, [b[0], b[1], b[2] - Math.sign(b[2] - a[2] || 1) * 0], o.r || 5, o.r2 || 4, m); K.wheel('gear', b[0], b[1], b[2] + (o.off ?? w * .7), r, w, { gear: true, mirror: true }); if (o.door) K.slab('gear', o.door.map(([x, y]) => [x, y]), (a[2] + b[2]) / 2 + (o.doorz ?? 8), (a[2] + b[2]) / 2 + (o.doorz ?? 8) + 2, m); };

  const spit = (dx, o) => ({
    onBody: [], make(K) {
      K.body({ part: 'body', cut: [[dx + 700, -38], [dx + 760, -32], [dx + 820, -25], [dx + 912, -12]], n: [[0, 2], [dx + 120, 2.3], [dx + 400, 2.2], [dx + 912, 2]], c: [[0, .5], [dx + 300, .4], [dx + 700, .42]] });
      K.canopy({ n: 2.2 });
      K.fin({ x0: dx + 745, y0: -22, t: .075 });
      K.wing({ part: 'wing', z: [0, 561], t: [.13, .08], zf: 130 });
      K.wing({ part: 'tail', z: [4, 161], y: [[0, -14], [161, -14]], t: [.1, .08], n: 20 });
      o(K);
      leg(K, [dx + 262, 66, 84], [dx + 236, 147, 86], 28, 17, { off: 9, door: [[dx + 250, 78], [dx + 276, 78], [dx + 262, 138], [dx + 232, 138]] });
      K.rod('tailwheel', [dx + 733, 50, 0], [dx + 741, 74, 0], 3, 2.5, { gear: true, leg: true }); K.wheel('tailwheel', dx + 741, 75, 0, 12, 8, gear);
    }
  });
  const stacks = (K, xs, w, y0, y1, z) => xs.forEach(x => K.loft('exhaust', [[x, y0 + 2, y1 - 1, 2], [x + 4, y0, y1, 7], [x + w - 4, y0, y1, 9], [x + w, y0 + 1, y1 - 1, 9]], z, { mirror: true, small: true }));
  const barrel = (K, x0, x1, y, z, r = 1.6, r2) => { const [x, h] = K.lead(z); y = h; x1 = x + 14; return K.rod('guns', [x0, y, z], [x1, y, z], r, r2 ?? r, { mirror: true, small: true }); };
  const bin = (K, part, x0, x1, y0, y1, z, w, o = {}) => K.loft(part, [[x0, y0, y1 - 2, w, 6], [x0 + 6, y0, y1, w, 6], [x0 + (x1 - x0) * .7, y0, y1, w, 6], [x1, y0, y0 + (y1 - y0) * .55, w * .95, 6]], z, o);

  MODELS.spitfire = spit(0, K => {
    K.prop({ x: 34, R: 146, n: 3, len: 61, r: 31, first: 90 });
    stacks(K, [98, 134, 169], 30, -13, -2, 42);
    bin(K, 'radiator', 287, 405, 74, 121, -156, 34); bin(K, 'oil', 196, 276, 76, 105, -151, 19);
    K.rod('mast', [488, -50, 0], [490, -122, 0], 3.4, 1.4, { small: true }); K.rod('pitot', [340, 56, 331], [290, 68, 331], 1, 1, { small: true });
    for (const [z, x] of [[223, 196], [256, 199], [297, 203], [398, 209]]) barrel(K, x, x + 30, K.wingY(z), z, 2);
  });
  const cannon = (K, dx) => { barrel(K, dx + 87, dx + 250, K.wingY(205) + 2, 205, 3.6); for (const [z, x] of [[297, 203], [398, 209]]) barrel(K, dx + x, dx + x + 30, K.wingY(z), z, 2); };
  MODELS.spitfire5 = spit(0, K => {
    K.prop({ x: 34, R: 146, n: 3, len: 61, r: 31, first: 90 }); stacks(K, [98, 134, 169], 30, -13, -2, 42); cannon(K, 0);
    bin(K, 'radiator', 287, 405, 74, 121, -156, 34); K.loft('oil', [[173, 78, 104, 17], [182, 74, 108, 20], [240, 72, 104, 20], [262, 74, 90, 17]], -151);
    K.rod('mast', [488, -50, 0], [490, -122, 0], 3.4, 1.4, { small: true }); K.rod('pitot', [340, 56, 331], [290, 68, 331], 1, 1, { small: true });
    K.loft('mirror', [[348, -62, -55, 5], [355, -62, -54, 6]], 0, { small: true }); K.rod('mirror', [352, -46, 0], [352, -56, 0], 1, 1, { small: true });
  });
  MODELS.spitfire9 = spit(35, K => {
    K.prop({ x: 40, R: 164, n: 4, len: 55, r: 32, first: 45 }); stacks(K, [85, 106, 127, 147, 168, 189], 17, -13, -2, 42); cannon(K, 35);
    bin(K, 'radiator', 321, 439, 76, 123, 151, 38, { mirror: true }); K.loft('intake', [[235, 90, 106, 14, 4], [250, 86, 107, 16, 4], [329, 84, 92, 14, 4]]);
    K.rod('mast', [523, -50, 0], [525, -122, 0], 3.4, 1.4, { small: true }); K.rod('pitot', [375, 56, 331], [325, 68, 331], 1, 1, { small: true });
    K.loft('mirror', [[402, -72, -65, 5], [409, -72, -64, 6]], 0, { small: true }); K.rod('mirror', [406, -50, 0], [406, -66, 0], 1, 1, { small: true });
  });
  MODELS.hurricane = { make(K) {
    K.body({ part: 'body', cut: [[755, -22], [860, -8], [958, 6]], n: [[0, 2], [150, 2.4], [430, 2.3], [958, 2]] }); K.canopy();
    K.fin({ x0: 780, y0: 0, t: .07 }); K.wing({ part: 'wing', z: [0, 610], t: [.17, .1], zf: 150 }); K.wing({ part: 'tail', z: [4, 164], y: [[0, -9], [164, -9]], t: [.1, .08], n: 20 });
    K.prop({ x: 31, R: 164, n: 3, len: 60, r: 37, round: 1.6 }); stacks(K, [87, 122, 154], 31, -14, -3, 47); bin(K, 'radiator', 321, 453, 78, 127, 0, 42);
    for (const z of [185, 208, 231, 254]) barrel(K, 205, 250, K.wingY(z), z, 2); K.rod('mast', [526, -55, 0], [527, -146, 0], 3, 1.5, { small: true });
    leg(K, [240, 62, 137], [228, 164, 137], 38, 18, { off: -11, door: [[222, 80], [256, 80], [250, 150], [212, 150]] });
    K.rod('tailwheel', [800, 60, 0], [809, 86, 0], 3.5, 3, { gear: true, leg: true }); K.wheel('tailwheel', 810, 87, 0, 14, 9, gear);
    for (const s of [1, -1]) K.loft('light', [[236, K.wingY(330) - 5, K.wingY(330) + 5, 9]].flatMap(([x, t, b, w]) => [[x - 3, t + 3, b - 3, w - 3], [x + 6, t, b, w], [x + 20, t, b, w]]), s * 330, { small: true, glass: true });
  } };
  MODELS.bf109 = { make(K) {
    K.body({ part: 'body', n: [[0, 2.1], [150, 2.3], [500, 2.3], [790, 2]] }); K.canopy({ n: 4 });
    K.fin({ from: 'tail', x0: 690, y0: -23, t: .07 }); K.wing({ part: 'wing', z: [0, 493], t: [.15, .1], zf: 130 }); K.wing({ part: 'tailplane', z: [2, 141], y: [[0, -77], [141, -77]], t: [.09, .08], n: 18 });
    K.rod('strut', [752, -28, 12], [750, -76, 76], 2.4, 2.2, { mirror: true, small: true });
    K.prop({ x: 20, R: 145, n: 3, len: 33, r: 30 }); K.loft('exhaust', [[87, 11, 17, 3], [92, 10, 18, 7], [166, 10, 18, 7], [171, 11, 17, 5]], 38, { mirror: true, small: true });
    bin(K, 'radiator', 270, 350, 28, 58, 76, 26, { mirror: true }); K.loft('oil', [[92, 34, 54, 22, 4], [100, 32, 56, 25, 4], [169, 34, 50, 20, 4]]); K.loft('intake', [[168, -18, -6, 7], [174, -20, -4, 9], [207, -18, -7, 6]], 43, { small: true });
    barrel(K, 146, 200, K.wingY(232), 232, 2.6); for (const z of [9]) K.rod('guns', [60, -46, z], [130, -52, z], 2.4, 2.4, { mirror: true, small: true });
    K.rod('mast', [396, -80, 0], [396, -132, 0], 2.4, 1.2, { small: true });
    leg(K, [205, 40, 42], [176, 124, 74], 32, 16, { off: 9 }); K.rod('tailwheel', [752, -20, 0], [766, 6, 0], 3, 3, { gear: true, leg: true }); K.wheel('tailwheel', 768, 7, 0, 13, 9, gear);
  } };
  MODELS.fw190 = { make(K) {
    K.body({ part: 'body', cut: [[600, -57], [680, -47], [830, -44]], n: [[0, 2], [260, 2.1], [500, 2.3], [830, 2]] }); K.canopy();
    K.fin({ from: 'tail', x0: 668, y0: 13, t: .075 }); K.wing({ part: 'wing', z: [0, 526], t: [.16, .1], zf: 130 }); K.wing({ part: 'tailplane', z: [2, 181], y: [[0, -27], [181, -27]], t: [.1, .08], n: 18 });
    K.prop({ x: 44, R: 165, n: 3, len: 58, r: 25, wide: .13 }); K.loft('fan', [[52, -44, 44, 44, 2], [60, -46, 46, 46, 2]], 0, { small: true });
    K.loft('duct', [[99, 8, 30, 4], [112, 6, 32, 11], [160, 6, 32, 11], [178, 10, 28, 4]], 59, { mirror: true, small: true });
    barrel(K, 140, 200, K.wingY(74), 74, 2.6); barrel(K, 130, 200, K.wingY(245), 245, 2.6); K.rod('guns', [100, -62, 14], [180, -72, 14], 2.2, 2.2, { mirror: true, small: true });
    leg(K, [196, 40, 200], [160, 172, 186], 36, 18, { off: -12, r: 6, door: [[172, 60], [206, 60], [184, 150], [140, 150]], doorz: 12 });
    K.rod('tailwheel', [798, 20, 0], [812, 50, 0], 4, 3, { gear: true, leg: true }); K.wheel('tailwheel', 814, 51, 0, 17, 12, gear);
  } };
  MODELS.mustang = { skip: ['tailwheel'], make(K) {
    K.body({ part: 'body', cut: [[640, -54], [690, -49], [780, -44], [983, -30]], n: [[0, 2], [140, 2.5], [430, 2.4], [983, 2]] }); K.canopy();
    K.fin({ x0: 742, y0: -42, t: .07 }); K.wing({ part: 'wing', z: [0, 564], t: [.15, .11], zf: 130 }); K.wing({ part: 'tail', z: [6, 202], y: [[0, -34], [202, -34]], t: [.1, .08], n: 20 });
    K.prop({ x: 52, R: 170, n: 4, len: 70, r: 37, first: 45, round: 1.8, wide: .1 }); stacks(K, [108, 125, 141, 158, 174, 190], 14, -19, -6, 44);
    K.loft('scoop', [[393, 64, 108, 27, 5], [402, 60, 110, 29, 5], [520, 50, 107, 30, 4], [620, 40, 88, 28, 3], [716, 35, 56, 16, 3]]);
    for (const z of [208, 228, 248]) barrel(K, 292, 330, K.wingY(z), z, 2.2);
    leg(K, [336, 50, 180], [318, 146, 180], 35, 20, { off: -13, door: [[312, 62], [348, 62], [340, 122], [306, 122]] }); K.rod('tailwheel', [778, 34, 0], [790, 62, 0], 3.5, 3, { gear: true, leg: true }); K.wheel('tailwheel', 792, 64, 0, 15, 9, gear);
  } };
  const bubble = (K, part, x0, x1, y0, y1, w, z = 0, o = {}) => { const n = 14, st = []; for (let i = 0; i <= n; i++) { const a = Math.PI * i / n, x = (x0 + x1) / 2 - (x1 - x0) / 2 * Math.cos(a), s = Math.pow(Math.sin(a), .7); st.push([x, y1 - (y1 - y0) * Math.max(.03, s), y1, Math.max(.4, w * s), 2.1, 6, .9]); } K.loft(part, st, z, { glass: true, main: true, ...o }); };
  MODELS.lancaster = { make(K) {
    K.body({ part: 'body', x1: 1960, n: [[0, 2.2], [200, 3.2], [1500, 3.2], [2000, 2.4]] }); K.canopy({ n: 3 });
    K.loft('nose', [[0, 30, 62, 10], [8, 12, 82, 28], [22, -2, 95, 40], [42, -8, 104, 49]], 0, { glass: true, main: true });
    bubble(K, 'noseturret', 45, 145, -90, 0, 44); bubble(K, 'astro', 534, 580, -144, -112, 22); bubble(K, 'midturret', 1268, 1391, -186, -108, 45);
    K.loft('rearturret', [[1935, -106, 30, 54, 2.6], [1985, -112, 34, 54, 2.4], [2030, -92, 28, 48, 2.2], [2058, -62, 14, 32, 2], [2068, -32, 0, 14, 2]], 0, { glass: true, main: true });
    K.loft('radar', [[1239, 100, 122, 20], [1260, 98, 146, 52], [1330, 98, 182, 70], [1420, 90, 180, 68], [1490, 90, 138, 44], [1510, 92, 112, 16]], 0, { main: true });
    K.wing({ part: 'wing', z: [0, 1555], t: [.18, .1], zf: 130 }); K.wing({ part: 'tailplane', z: [10, 492], y: [[0, -92], [492, -92]], t: [.12, .1], n: 20 }); K.fin({ from: 'tail', z: 498, x0: 1735, y0: 107, t: .08 });
    K.loft('engine', [[338, -6, 68, 38, 2.2], [380, -26, 108, 46, 2.6], [460, -42, 140, 50, 3], [600, -44, 143, 50, 3], [800, -20, 126, 46, 2.6], [930, 16, 80, 30, 2.3], [1016, 34, 46, 5, 2]], 351, { mirror: true, plain: true });
    K.loft('engine', [[391, -36, 38, 38, 2.2], [430, -56, 78, 46, 2.6], [510, -70, 112, 50, 3], [620, -72, 108, 50, 3], [740, -52, 60, 42, 2.6], [853, -22, 0, 5, 2]], 777, { mirror: true });
    K.prop({ x: 326, y: 31, R: 196, n: 3, len: 62, r: 36, x0: 278, z: 351 }); K.prop({ x: 380, y: 1, R: 196, n: 3, len: 60, r: 36, x0: 333, z: 777 });
    for (const [z, x, y] of [[351, 400, 6], [777, 454, -22]]) for (const s of [1, -1]) K.loft('exhaust', [[x, y - 8, y + 6, 3], [x + 8, y - 10, y + 9, 8], [x + 105, y - 10, y + 9, 8], [x + 118, y - 7, y + 6, 6]], z + s * 47, { mirror: true, small: true });
    for (const [x0, x1, y, z] of [[-30, 60, -46, 12], [2050, 2130, -44, 12], [2050, 2130, -22, 12], [1200, 1290, -148, 12]]) K.rod('guns', [x0, y, z], [x1, y, z], 2.4, 2.4, { mirror: true, small: true });
    for (const s of [-36, 36]) K.rod('gear', [640, 100, 351 + s], [606, 262, 351 + s], 7, 6, { gear: true, mirror: true, leg: true }); K.wheel('gear', 605, 263, 351, 84, 44, { gear: true, mirror: true });
    K.rod('tailwheel', [1765, 70, 0], [1798, 150, 0], 6, 5, { gear: true, leg: true }); K.wheel('tailwheel', 1800, 152, 0, 30, 18, gear);
  } };
  MODELS.mosquito = { skip: ['bombs'], make(K) {
    K.body({ part: 'wood', as: 'wood', cut: [[960, -45], [1100, -35], [1235, -14]], n: [[0, 2.1], [300, 2.2], [1235, 2]] }); K.canopy();
    K.loft('nose', [[25, 2, 14, 5], [30, -10, 26, 17], [44, -26, 42, 31], [62, -37, 52, 43], [72, -41, 57, 47]], 0, { glass: true, main: true });
    K.fin({ from: 'tail', x0: 966, y0: -34, t: .09 }); K.wing({ part: 'wing', z: [0, 826], t: [.15, .1], zf: 330 }); K.wing({ part: 'tailplane', z: [8, 316], y: [[0, -13], [316, -13]], t: [.11, .09], n: 20 });
    K.surf('radiator', [[207, 430, -9, 62, 40], [207, 430, -11, 206, 38]]);
    K.loft('engine', [[61, -30, 46, 38, 2.1], [100, -42, 72, 48, 2.5], [200, -45, 96, 53, 2.7], [330, -44, 101, 52, 2.7], [460, -30, 82, 42, 2.4], [560, -8, 40, 22, 2.1], [593, 6, 18, 5, 2]], 250, { mirror: true });
    K.prop({ x: 50, R: 182, n: 3, len: 62, r: 37, z: 250, wide: .13 }); for (const s of [1, -1]) K.loft('exhaust', [[85, -4, 6, 3], [92, -7, 9, 9], [178, -7, 9, 9], [187, -4, 6, 6]], 250 + s * 47, { mirror: true, small: true });
    for (const s of [-31, 31]) K.rod('gear', [262, 70, 250 + s], [238, 205, 250 + s], 5, 4.5, { gear: true, mirror: true, leg: true }); K.wheel('gear', 238, 207, 250, 55, 30, { gear: true, mirror: true });
    K.rod('gear', [1070, 25, 0], [1090, 64, 0], 4, 4, { gear: true, leg: true }); K.wheel('gear', 1092, 65, 0, 20, 12, gear); K.rod('aerial', [470, -70, 0], [474, -159, 0], 3, 1.4, { small: true });
  } };

  /* ---- jets: the side and top outlines include wings and intakes, so the centre body is given section by section ---- */
  /* a dark opening just inside an intake or nozzle */
  const hole = (K, part, s, z, back = 0) => { const [x, t, b, w, n = 2, m = n, c = .5, rake = 0] = s, i = Math.min(w, (b - t) / 2) * .13; K.loft(part, [[x - (back ? -1.2 : 1.2), t + i, b - i, w - i, n, m, c, rake * .86], [x + (back ? .4 : 1), t + i, b - i, w - i, n, m, c, rake * .86]], z, { mirror: true, dark: true, small: true }); };
  const nose = (K, x, y0, y1, r, z, w) => { K.rod('gear', [x, y0, 0], [x, y1, 0], 6, 5, { gear: true, leg: true }); K.wheel('gear', x, y1, z, r, w, { gear: true, mirror: true }); };
  const fin = (K, part, rows, up) => { const N = 10, out = []; for (let i = 1; i < rows.length; i++) for (let j = i > 1 ? 1 : 0; j <= N; j++) out.push(rows[i - 1].map((v, k) => v + (rows[i][k] - v) * j / N)); K.surf(part, out, { up }); };

  MODELS.superhornet = { make(K) {
    K.hull('body', [[0, 5, 11, 1, 2], [30, -11, 26, 17, 2], [80, -31, 33, 31, 2], [163, -54, 37, 44, 2.1], [264, -83, 40, 49, 2.2], [347, -104, 40, 51, 2.3], [450, -122, 39, 53, 2.4], [600, -132, 38, 55, 2.4], [760, -133, 40, 60, 2.4], [900, -130, 45, 62, 2.4], [1050, -121, 52, 62, 2.3], [1200, -109, 58, 56, 2.2], [1400, -84, 58, 38, 2.1], [1560, -73, 50, 22, 2], [1700, -58, 36, 8, 2]]);
    K.canopy({ w: [[347, 6], [385, 27], [440, 41], [520, 44], [600, 32], [664, 6]], n: 2.1, sink: 16 });
    const duct = [[942, -32, 74, 50, 5, 5, .5, 78], [1010, -40, 80, 51, 5, 5, .5, 40], [1120, -52, 85, 52, 4.4, 5, .5, 10], [1280, -62, 86, 52, 4, 4.6, .5, 0, -14], [1430, -67, 72, 50, 3.4, 3.4, .5, 0, -34], [1580, -68, 56, 47, 2.6, 2.6, .5, 0, -50], [1684, -67, 34, 45, 2.1, 2.1, .5, 0, -54]];
    K.loft('intake', duct, 108, { mirror: true, also: ['engine', 'body'] }); hole(K, 'intake', duct[0], 108);
    K.loft('engine', [[1682, -65, 32, 43, 2], [1720, -58, 26, 40, 2], [1776, -40, 9, 26, 2]], 54, { mirror: true }); hole(K, 'engine', [1776, -40, 9, 26, 2], 54, 1);
    K.surf('lerx', [[425, 1040, -52, 38, 15], [490, 1040, -50, 75, 13], [549, 1040, -48, 102, 11], [641, 1036, -46, 139, 9], [721, 1024, -44, 167, 8], [801, 1008, -42, 185, 6], [880, 992, -41, 193, 3]]);
    K.wing({ part: 'wing', z: [116, 645], y: [[110, -38], [651, -5]], t: [.065, .045] }); K.wing({ part: 'stab', z: [98, 364], y: [[98, 4], [364, 14]], t: [.05, .04], n: 20 });
    fin(K, 'tail', [[1284, 1594, -62, 120, 17], [1518, 1646, -319, 188, 6]], [0, -.25, .97]);
    K.missile(1022, 1326, -4, 658); K.loft('tank', [[613, 86, 92, 1, 2], [650, 71, 110, 17, 2], [720, 58, 128, 29, 2], [800, 52, 138, 33, 2], [960, 52, 138, 33, 2], [1060, 64, 126, 26, 2], [1130, 80, 106, 11, 2], [1157, 90, 94, 1, 2]], 0, { main: true });
    K.slab('tank', [[770, 30], [1000, 30], [980, 60], [800, 60]], -5, 5); K.rod('hook', [1540, 52, 0], [1700, 62, 0], 3, 3, { small: true });
    K.loft('guns', [[146, -51, -47, 3, 2], [158, -56, -50, 5, 2], [170, -58, -54, 3, 2]], 0, { small: true, dark: true });
    K.rod('gear', [1110, 60, 118], [1170, 120, 150], 7, 6, { gear: true, mirror: true, leg: true }); K.rod('gear', [1170, 116, 150], [1190, 152, 156], 6, 5, { gear: true, mirror: true, leg: true }); K.wheel('gear', 1190, 153, 172, 38, 28, { gear: true, mirror: true }); nose(K, 500, 38, 165, 27, 18, 15);
  } };
  MODELS.tomcat = { pivot: [1108, 273], swingParts: ['wing'], at: { wing: [1300, -58, 620, [0, 1, 0]] }, sideSkip: ['glove'], make(K) {
    K.hull('body', [[0, 23, 28, 1, 2], [40, 8, 34, 15, 2], [96, -20, 45, 34, 2], [152, -46, 56, 49, 2], [230, -70, 61, 62, 2.1], [313, -92, 57, 71, 2.2], [438, -104, 53, 78, 2.3], [576, -119, 48, 81, 2.4], [720, -122, 40, 77, 2.4], [889, -112, 20, 69, 2.3], [1068, -92, 0, 56, 2.2], [1224, -77, -10, 38, 2.1], [1425, -64, -20, 8, 2]]);
    K.canopy({ n: 2.1, sink: 16 });
    K.loft('body', [[660, -62, 0, 78, 4], [800, -78, -4, 150, 4], [1000, -80, -8, 210, 4], [1150, -78, -10, 216, 4], [1300, -70, -12, 196, 4], [1500, -66, -10, 178, 4], [1660, -62, -8, 150, 4], [1770, -52, -4, 86, 4], [1815, -42, 0, 50, 4], [1886, -26, 2, 27, 4]], 0, { plain: true });
    const duct = [[692, -60, 44, 41, 6, 6, .5, 52], [780, -62, 56, 43, 6, 6, .5, 30], [940, -62, 72, 45, 5, 5, .5, 6], [1130, -62, 86, 47, 4, 3.4], [1330, -62, 94, 50, 3.4, 2.7], [1530, -64, 92, 52, 2.6, 2.3], [1704, -62, 74, 51, 2.1]];
    K.loft('intake', duct, 137, { mirror: true, also: ['body', 'engine'] }); hole(K, 'intake', duct[0], 137);
    K.loft('engine', [[1702, -60, 72, 49, 2], [1770, -57, 65, 46, 2], [1851, -42, 49, 36, 2]], 137, { mirror: true }); hole(K, 'engine', [1851, -42, 49, 36, 2], 137, 1);
    K.surf('glove', [[640, 1420, -58, 96, 44], [668, 1370, -58, 172, 42], [790, 1310, -57, 220, 40], [916, 1236, -55, 269, 36], [994, 1186, -53, 300, 28], [1057, 1126, -52, 326, 12]]);
    K.wing({ part: 'wing', z: [180, 978], y: [[180, -51], [978, -45]], t: [.1, .08], opts: { swing: true } }); K.wing({ part: 'stab', z: [186, 500], y: [[186, 2], [500, 12]], t: [.05, .04], n: 20 });
    fin(K, 'tail', [[1520, 1829, -56, 145, 17], [1783, 1906, -304, 161, 7], [1806, 1908, -321, 162, 4]], [0, -.07, 1]); fin(K, 'ventral', [[1392, 1678, 78, 146, 9], [1434, 1650, 118, 151, 4]], [0, .1, 1]);
    K.loft('pod', [[237, 58, 70, 3, 2], [250, 56, 97, 9, 2], [285, 56, 105, 11, 2], [312, 58, 90, 9, 2], [322, 58, 72, 5, 2]], 0, { main: true });
    K.loft('guns', [[262, 5, 10, 2, 3], [270, 2, 13, 5, 3], [322, 2, 13, 5, 3], [330, 5, 10, 2, 3]], 62, { small: true, dark: true });
    K.rod('gear', [1190, 40, 214], [1196, 158, 236], 9, 7, { gear: true, mirror: true, leg: true }); K.wheel('gear', 1196, 159, 250, 42, 26, { gear: true, mirror: true }); nose(K, 470, 50, 168, 27, 19, 16);
  } };
  MODELS.darkstar = { make(K) {
    K.hull('body', [[0, -75, -71, 1, 1.15, 1.2, .5], [120, -94, -55, 31, 1.15, 1.2, .6], [241, -110, -40, 61, 1.15, 1.2, .62], [486, -139, -14, 123, 1.15, 1.2, .64], [698, -139, 6, 177, 1.15, 1.2, .66], [967, -116, 34, 245, 1.15, 1.2, .7], [1247, -84, 70, 269, 1.2, 1.3, .7], [1547, -52, 100, 230, 1.3, 1.6, .65], [1800, -8, 116, 160, 1.5, 2, .6], [2000, 36, 116, 100, 1.6, 2, .5], [2134, 68, 78, 30, 1.6, 2, .5]]);
    K.add('cockpit', K.slabOf(K.big('side', 'cockpit', 'g'), (x, y, s) => { const t = K.top(x), b = K.keel(x), c = t + (b - t) * .64, q = Math.min(1, Math.max(0, (c - y) / (c - t))), z = K.wide(x) * Math.pow(1 - Math.pow(q, 1.15), 1 / 1.15); return [x, -y + (s ? -3 : 1.4), z + (s ? -4 : 1.4)]; }), { mirror: true, glass: true, small: true });
    const duct = [[1036, 12, 76, 84, 5, 5, .5, 94], [1150, 14, 88, 88, 5, 5, .5, 50], [1302, 16, 104, 90, 5, 5, .5, 10], [1547, 22, 124, 90, 5], [1791, 32, 138, 86, 5], [2012, 48, 144, 80, 5], [2090, 64, 118, 76, 4]];
    K.loft('intake', duct, 212, { mirror: true }); hole(K, 'intake', duct[0], 212); hole(K, 'intake', duct[6], 212, 1);
    K.loft('engine', [[1170, -20, 10, 4, 2], [1240, -38, 26, 38, 2.1], [1384, -56, 34, 80, 2.3], [1547, -60, 44, 96, 2.4], [1700, -44, 54, 94, 2.4], [1856, -10, 62, 72, 2.3], [1991, 34, 66, 42, 2]], 200, { mirror: true });
    K.surf('wing', [[1000, 2095, 36, 130, 40], [1247, 2011, 40, 269, 30], [1434, 1946, 50, 400, 18], [1585, 1894, 58, 506, 6]]);
    fin(K, 'tail', [[1540, 2062, 6, 164, 18], [1700, 2030, -70, 150, 11], [1848, 2007, -117, 141, 6]], [0, .17, .98]);
    K.rod('gear', [1392, 90, 280], [1400, 184, 292], 7, 6, { gear: true, mirror: true, leg: true }); K.wheel('gear', 1400, 186, 306, 34, 20, { gear: true, mirror: true }); nose(K, 708, 10, 190, 26, 14, 12);
  } };
}
