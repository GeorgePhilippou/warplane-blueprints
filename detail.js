/* Fine detail for the Spitfire, added to the Mk I drawing before spitfires.js builds the later marks from it.
   Extra kinds: f fine line, r row of rivets, b row of larger fasteners. */
const between = (list, x) => { let i = 1; while (i < list.length - 1 && x > list[i][0]) i++; const [a, b] = [list[i - 1], list[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
const putBefore = (view, test, add) => { const i = view.shapes.findIndex(test); view.shapes.splice(i < 0 ? view.shapes.length : i, 0, ...add); };
const ring = (x, y, rx, ry = rx, n = 20) => Array.from({ length: n + 1 }, (_, i) => [x + rx * Math.cos(i * 2 * Math.PI / n), y + ry * Math.sin(i * 2 * Math.PI / n)]);
const steps = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

{ /* ---- side ---- */
  const TOP = [[174, 230], [215, 227], [560, 219], [724, 217], [948, 182], [1030, 180], [1278, 194], [1445, 208], [1560, 220], [1634, 222]];
  const LOW = [[174, 356], [235, 408], [320, 445], [400, 464], [468, 468], [640, 483], [946, 473], [1230, 451], [1590, 403], [1634, 398]];
  const Y = (x, t) => { const a = between(TOP, x), b = between(LOW, x); return a + (b - a) * t; };
  const frame = (x, t0 = .03, t1 = .97) => line([x, Y(x, t0)], [x, Y(x, t1)]);
  const stringer = (x0, x1, t, d = 0) => steps(x0, x1, 8).map(x => [x, Y(x, t) + d]);
  const cowl = x => 324 + (x - 174) / 281 * 134;
  putBefore(spitSide, s => s[1] === 'exhaust', [
    /* nose */
    ['f', 'engine', [[214, 252], [222, 242], [240, 238], [505, 232], [528, 235], [536, 243], [528, 250], [505, 252], [240, 257], [222, 258], [214, 252]]],
    ['f', 'engine', line([186, 230], [186, 262])], ['f', 'engine', line([232, 227], [232, 263])],
    ['f', 'engine', line([318, cowl(318)], [286, 431])], ['f', 'engine', line([396, cowl(396)], [385, 460])],
    ['f', 'engine', [[340, 387, 1], [351, 385], [363, 392], [364, 402], [355, 411], [340, 411, 1], [340, 387, 1]]],
    ['f', 'engine', [[306, 313, 1], [330, 315], [338, 320, 1], [338, 328, 1], [306, 327, 1], [306, 313, 1]]],
    ['b', 'engine', line([184, 257], [556, 262])], ['b', 'engine', line([182, 322], [450, 450])], ['b', 'engine', line([553, 228], [553, 350])], ['b', 'engine', line([181, 236], [181, 350])],
    ['r', 'engine', line([184, 268], [552, 274])], ['r', 'engine', line([190, 338], [446, 462])], ['r', 'engine', line([212, 312], [548, 318])],
    ...[[300, 300], [404, 296], [492, 292]].map(([x, y]) => ['r', 'engine', line([x, y], [x, cowl(x) - 6])]), ...[232, 300, 404, 492].map(x => ['r', 'engine', line([x + 5, between(TOP, x) + 4], [x + 5, 258])]),
    /* fuel tank bay and cockpit sides */
    ['f', 'body', line([664, 219], [664, 314])], ['f', 'body', line([724, 217], [724, 356])],
    ...[568, 604, 659, 669, 719, 755, 945, 953].map(x => ['r', 'body', frame(x, .04, .92)]), ['r', 'body', line([568, 252], [720, 252])],
    ...[309, 319].map(y => ['r', 'body', line([566, y], [948, y])]),
    ['r', 'cockpit', line([865, 262], [865, 332], [938, 332], [938, 262])],
    ['f', 'body', line([952, 234], [1052, 236], [1052, 240], [952, 238])],
    /* rear body */
    ...[1027, 1095, 1190, 1373, 1467, 1560].map(x => ['f', 'body', frame(x, .02, .98)]),
    ...[1022, 1032, 1090, 1100, 1185, 1195, 1273, 1283, 1368, 1378, 1462, 1472, 1555, 1565].map(x => ['r', 'body', frame(x)]),
    ...[.12, .27, .41, .46, .6, .73, .86].map(t => ['r', 'body', stringer(958, 1626, t)]),
    ['r', 'body', line([1629, 230], [1586, 398])], ['f', 'body', line([1278, 443], [1604, 392])],
    ['b', 'radio', box(1116, 232, 62, 58)], ['f', 'radio', line([1128, 224], [1166, 224])],
    ['f', 'body', ring(1622, 372, 9)], ['f', 'body', ring(1002, 432, 13, 12)],
  ]);
  putBefore(spitSide, s => s[1] === 'tail', [
    /* windscreen, gunsight and hood */
    ['f', 'cockpit', line([736, 212], [800, 169])], ['f', 'cockpit', line([834, 178], [856, 238], [938, 238], [938, 184])],
    ['f', 'cockpit', line([961, 188], [1020, 189], [1020, 219], [961, 219], [961, 188])],
    ['d', 'gunsight', line([776, 218], [796, 216], [796, 208], [776, 210], [776, 218])], ['f', 'gunsight', line([784, 209], [800, 190])],
    ['f', 'cockpit', line([930, 190], [944, 190], [944, 220], [930, 220], [930, 190])],
    ['r', 'cockpit', line([848, 243], [944, 243])], ['r', 'cockpit', line([823, 176], [840, 238])],
  ]);
  const TE = [[361, 740], [392, 840], [428, 905], [473, 946]].map(p => p), hinge = y => 724 + (y - 373) / 54 * 73;
  putBefore(spitSide, s => s[0] === 'p' && s[1] === 'wing', [
    ['f', 'tail', line([1744, 185], [1826, 185])], ['f', 'tail', line([1758, 112], [1826, 112])], ['f', 'tail', line([1835, 60], [1835, 372])],
    ['r', 'tail', line([1762, 78], [1720, 238])], ['r', 'tail', line([1774, 78], [1732, 238])], ['r', 'tail', line([1821, 76], [1821, 370])], ['r', 'tail', line([1748, 180], [1820, 180])], ['r', 'tail', line([1762, 107], [1820, 107])], ['r', 'tail', line([1640, 235], [1820, 235])],
    ['r', 'tail', line([1652, 290], [1820, 290])], ['r', 'tail', line([1640, 330], [1820, 330])],
    ['f', 'tail', [[1640, 266], [1665, 248], [1720, 243], [1800, 247]]], ['f', 'tail', [[1640, 266], [1665, 281], [1720, 286], [1800, 281]]],
    ['f', 'tail', line([1790, 253], [1797, 262], [1790, 272])], ['d', 'tail', [[1944, 258, 1], [1952, 260], [1956, 264], [1952, 268], [1944, 270, 1]]],
  ]);
  const ribs = [[[498, 379], [540, 382], [600, 384], [730, 381]], [[478, 399], [520, 409], [600, 413], [760, 412]], [[462, 421], [510, 432], [600, 435], [796, 431]], [[452, 443], [510, 451], [600, 453], [866, 446]]];
  putBefore(spitSide, s => s[1] === 'oil', [
    ...ribs.flatMap(p => [['f', 'wing', p], ['r', 'wing', p.map(([x, y]) => [x + 2, y - 4])], ['r', 'wing', p.map(([x, y]) => [x + 2, y + 4])]]),
    ['r', 'wing', line([558, 372], [558, 474])], ['r', 'wing', line([568, 372], [568, 474])], ['f', 'wing', line([722, 384], [752, 476])], ['r', 'wing', line([717, 388], [746, 474])],
    ...[[384, 393], [398, 407], [416, 425], [437, 446]].map(([a, b]) => ['f', 'guns', box(588, a, 142, b - a)]),
    ...[388, 402, 420, 441].map(y => ['d', 'guns', box(604, y, 20, 1.6)]),
    ...[[486, 398], [472, 414], [465, 424], [456, 441]].map(([x, y]) => ['d', 'guns', oval(x, y, 3, 4.5)]),
    ...[[540, 374], [528, 390], [516, 398], [506, 420], [492, 446], [490, 460]].map(([x, y]) => ['f', 'wing', oval(x, y, 7, 3)]),
    ['f', 'gear', ring(655, 464, 60, 10)], ['f', 'gear', ring(655, 464, 26, 5)],
    ...[382, 390, 398, 406, 414, 421].map(y => ['f', 'aileron', line([hinge(y) + 16, y], [between(TE, y) - 5, y])]), ['f', 'aileron', line([739, 374], [812, 427])],
    ['f', 'flap', line([846, 429], [890, 474])], ['f', 'flap', line([858, 429], [902, 474])], ...[438, 448, 458, 467].map(y => ['f', 'flap', line([861 + (y - 429), y], [between(TE, y) - 5, y])]),
    ['o', 'pitot', line([668, 384], [676, 384], [676, 410], [668, 424], [634, 424], [634, 421], [664, 420], [668, 410], [668, 384])],
    ['f', 'oil', line([470, 481], [470, 498])], ['f', 'oil', line([526, 484], [526, 500])],
    ['f', 'radiator', line([668, 486], [674, 531])], ['f', 'radiator', line([720, 484], [722, 531])], ['f', 'radiator', line([800, 482], [802, 521])], ['f', 'radiator', line([822, 517], [826, 502], [872, 490])],
    ...[715, 727, 795, 808].map(x => ['r', 'radiator', line([x, 488], [x, 520])]),
  ]);
  spitSide.shapes.push(['o', 'tailwheel', ring(1590, 442, 14, 13)], ['d', 'tailwheel', oval(1590, 442, 4, 4)],
    ['f', 'propeller', line([152, 236], [152, 348])], ['f', 'propeller', line([166, 232], [166, 354])], ['f', 'propeller', line([80, 264], [80, 320])],
    ['f', 'propeller', [[117, 20], [120, 100], [119, 200], [118, 238]]], ['f', 'propeller', [[117, 564], [120, 484], [119, 384], [118, 346]]],
    /* inside */
    ['x', 'oiltank', [[190, 338, 1], [300, 392, 1], [276, 422, 1], [235, 402], [190, 362, 1], [190, 338, 1]]],
    ['x', 'engine', [[186, 268, 1], [203, 258, 1], [203, 300, 1], [186, 304, 1], [186, 268, 1]]], ['x', 'engine', line([222, 240], [496, 236], [496, 250], [222, 252], [222, 240])],
    ['x', 'engine', line([558, 366], [300, 408])], ['x', 'engine', line([558, 430], [380, 398])], ...[0, 1, 2, 3, 4, 5].map(i => ['x', 'engine', ring(243 + i * 45, 330, 13, 14)]),
    ['x', 'controls', line([752, 232], [760, 232], [768, 320], [758, 320], [752, 232])], ...[250, 268, 288].map(y => ['x', 'controls', ring(757 + (y - 240) * .08, y, 3, 7)]),
    ['x', 'controls', line([800, 372], [806, 372], [812, 312], [805, 312], [800, 372])], ['x', 'controls', ring(808, 303, 9, 9)],
    ['x', 'controls', line([924, 262], [932, 262], [934, 374], [856, 374], [856, 366], [926, 366], [924, 262])],
    ['x', 'cables', line([810, 390], [1000, 398], [1700, 300], [1830, 262])], ['x', 'cables', line([764, 402], [1000, 414], [1700, 316], [1836, 330])]);
  Object.assign(spitSide.at, { guns: [478, 408], pitot: [672, 405], gunsight: [786, 212], oiltank: [246, 388], controls: [808, 335], cables: [1230, 365], wing: [592, 472], engine: [430, 340] });
}

{ /* ---- top ---- */
  const LE = [[60, 267], [209, 272], [260, 276], [330, 283], [411, 293], [455, 302], [490, 314], [535, 334], [556, 350]];
  const TR = [[82, 525], [133, 525], [180, 522], [211, 518], [279, 510], [345, 495], [428, 470], [490, 441], [526, 417], [554, 387]];
  const end = l => l > 279 && l < 490 ? 466 - (l - 279) * .18 : between(TR, l);
  putBefore(spitTop, s => s[0] === 'o' && s[1] === 'aileron', [
    ...steps(76, 544, 18).flatMap(l => [['r', 'wing', line([l, 344], [l, end(l) - 6]), 1], ['r', 'wing', line([l, between(LE, l) + 6], [l, 328]), 1]]),
    ['r', 'wing', line([66, 329], [540, 336]), 1], ['r', 'wing', line([66, 340], [540, 347]), 1], ['f', 'wing', line([92, 420], [270, 418]), 1], ['r', 'wing', line([92, 426], [270, 424]), 1],
    ['f', 'wing', line([84, 345], [112, 345], [112, 500], [92, 500], [84, 345]), 1], ['f', 'wing', ring(148, 402, 9, 9), 1], ['f', 'wing', ring(448, 372, 6, 7), 1],
    ['f', 'wing', [[118, 356], [150, 350], [180, 356]], 1], ['d', 'wing', oval(557, 352, 3, 6), 1],
    ['f', 'flap', line([90, 497], [279, 489]), 1], ...steps(110, 262, 5).map(l => ['f', 'flap', line([l, 499], [l, between(TR, l) - 3]), 1]),
  ]);
  putBefore(spitTop, s => s[0] === 'p' && s[1] === 'flap', [['f', 'aileron', line([486, 434], [283, 472]), 1], ['f', 'aileron', line([304, 459], [304, 474]), 1], ['f', 'aileron', line([440, 435], [440, 449]), 1], ['f', 'aileron', line([326, 499], [380, 485], [378, 480], [325, 493]), 1]]);
  const BW = [[137, 32], [150, 36], [240, 43], [330, 47], [430, 47], [524, 43], [688, 36], [850, 23], [890, 18]], fr = (y, d = 0) => line([0, y + d], [between(BW, y) - 1.5, y + d]);
  putBefore(spitTop, s => s[1] === 'exhaust', [
    ['f', 'body', fr(150), 1], ['f', 'engine', line([0, 236], [31, 236]), 1], ...[156, 230, 242, 324].map(y => ['r', 'engine', line([0, y], [26, y]), 1]), ['b', 'engine', line([31, 144], [39, 326]), 1], ['r', 'engine', line([24, 144], [31, 326]), 1],
    ...[372, 610, 655, 730, 775, 820, 862].map(y => ['f', 'body', fr(y), 1]), ...[366, 378, 604, 616, 649, 661, 682, 694, 724, 736, 769, 781, 814, 826, 856, 868].map(y => ['r', 'body', fr(y), 1]),
    ['r', 'body', [[27, 535], [24, 688], [14, 860]], 1], ['r', 'body', [[38, 335], [39, 430], [35, 524], [29, 688], [18, 860]], 1],
    ['f', 'fuel', ring(0, 350, 8, 8)], ['f', 'body', ring(0, 628, 9, 14)], ['f', 'body', line([25, 530], [28, 530], [28, 612], [25, 612]), 1],
  ]);
  putBefore(spitTop, s => s[0] === 'o' && s[1] === 'tail' && s[2][0][0] === 0, [
    ['f', 'cockpit', line([0, 416], [14, 418], [23, 456], [0, 451]), 1], ['d', 'gunsight', oval(0, 447, 5, 5)], ['f', 'cockpit', [[0, 470, 1], [25, 475, 1], [27, 500], [25, 520, 1], [0, 520, 1]], 1], ['f', 'cockpit', line([3, 531], [21, 531], [20, 560], [3, 560], [3, 531]), 1],
    ...[28, 46, 64, 82, 100, 118, 136].map(l => ['r', 'tail', line([l, l < 100 ? 886 : 900 + (l - 100) * .5], [l, 948]), 1]), ['r', 'tail', line([14, 946], [124, 946]), 1], ['f', 'tail', [[20, 886], [60, 887], [105, 905], [138, 932]], 1], ['f', 'tail', line([20, 958], [132, 958], [146, 944]), 1],
    ['f', 'mast', line([0, 592], [0, 1004])],
  ]);
  spitTop.shapes.push(['f', 'propeller', [[17, 92, 1], [0, 94]], 1], ['f', 'propeller', [[30, 128, 1], [0, 129, 1]], 1], ['f', 'propeller', [[30, 113], [80, 110], [140, 111]], 1],
    ['x', 'controls', line([-18, 448], [18, 448], [18, 453], [-18, 453], [-18, 448])], ['x', 'controls', ring(0, 468, 5, 5)], ['x', 'cables', line([5, 530], [4, 900])], ['x', 'cables', line([-5, 530], [-4, 900])]);
  Object.assign(spitTop.at, { gunsight: [0, 447], controls: [-16, 450], cables: [5, 760] });
}

{ /* ---- front ---- */
  const top = l => between([[46, 52], [70, 58], [100, 58], [300, 41], [480, 28], [552, 23]], l), low = l => between([[60, 94], [100, 90], [300, 62], [480, 38], [550, 29]], l);
  putBefore(spitFront, s => s[0] === 'd' && s[1] === 'guns', [
    ['r', 'wing', line(...steps(74, 540, 6).map(l => [l, top(l) + 4])), 1], ['r', 'wing', line(...steps(74, 540, 6).map(l => [l, low(l) - 4])), 1],
    ...[118, 172, 330, 438].map(l => ['f', 'wing', line([l, top(l)], [l, low(l)]), 1]), ['d', 'wing', oval(556, 25, 3, 2), 1],
  ]);
  spitFront.shapes.splice(spitFront.shapes.findIndex(s => s[0] === 'd' && s[1] === 'guns') + 4, 0, ...[[205, 63], [235, 60], [290, 53], [382, 43.5]].map(([x, y]) => ['f', 'guns', ring(x, y, 6.5), 1]));
  putBefore(spitFront, s => s[0] === 'c' && s[1] === 'propeller', [
    ['f', 'body', [[0, 88], [22, 84], [37, 69], [42, 40], [40, 10], [31, -18], [18, -31], [0, -34]], 1], ['f', 'body', line([24, 42], [43, 52]), 1], ['r', 'body', [[4, 82], [20, 78], [33, 64], [38, 40]], 1],
    ['f', 'exhaust', ring(47, -7, 3.4, 4.2), 1], ['d', 'gunsight', oval(0, -45, 4, 5)], ['f', 'cockpit', [[0, -64], [14, -60], [21, -48], [25, -31]], 1],
  ]);
  putBefore(spitFront, s => s[0] === 'o' && s[1] === 'wing', [
    ['f', 'gear', line([80, 128], [88, 128]), 1], ['f', 'gear', line([80, 136], [88, 136]), 1], ['f', 'gear', line([92, 82], [92, 160]), 1], ['o', 'gear', line([83, 158], [88, 158], [88, 176], [83, 176], [83, 158]), 1],
    ['o', 'pitot', line([330, 58], [333, 58], [333, 72], [330, 72], [330, 58])],
  ]);
  spitFront.shapes.push(['f', 'propeller', oval(0, 0, 27, 27)], ['f', 'propeller', oval(0, 0, 18, 18)], ...[0, 120, 240].map(a => { const t = a * Math.PI / 180, s = Math.sin(t), c = -Math.cos(t); return ['f', 'propeller', line([s * 34, c * 34], [s * 138, c * 138])]; }),
    ['x', 'controls', line([-22, -30], [22, -30], [22, -12], [-22, -12], [-22, -30])], ...[-13, 0, 13].map(x => ['x', 'controls', ring(x, -21, 5, 5)]));
  Object.assign(spitFront.at, { pitot: [331.5, 68], gunsight: [0, -45], controls: [-13, -21] });
}
Object.assign(PLANES.spitfire.parts, {
  pitot: ['Pitot tube', 'Points into the airflow and measures how fast the aircraft is flying.'],
  gunsight: ['Gunsight', 'Shines a glowing ring onto a small glass screen, so the pilot aims with both eyes open.'],
  oiltank: ['Oil tank', 'Sits under the engine. On the Mk I its outside is also part of the nose.'],
  controls: ['Cockpit controls', 'The control stick with its round grip, the instrument panel and the seat. The guns fire from a button on the grip.'],
  cables: ['Control cables', 'Steel wires that run from the cockpit to the rudder and elevators at the tail.']
});
