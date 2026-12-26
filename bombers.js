/* Lancaster and Mosquito: drawings, crews, bomb loads and facts (see planes.js for the format). */

/* People, drawn to scale. (x, y) is the hip in grid units; s is centimetres per grid unit; d = -1 faces right. */
const seated = (part, x, y, s, d = 1) => {
  const p = pts => pts.map(([a, b, c]) => [x + d * a / s, y + b / s, c]);
  return [
    ['x', part, oval(x - d * 3 / s, y - 68 / s, 11 / s, 13 / s)],
    ['x', part, p([[-8, -54, 1], [-13, -30], [-16, -13], [-46, -15], [-58, -8], [-60, 36, 1], [-73, 40, 1], [-73, 47, 1], [-47, 47, 1], [-45, 5, 1], [0, 8], [11, -4], [12, -30], [8, -54, 1], [-8, -54, 1]])]];
};
const prone = (part, x, y, s) => {
  const p = pts => pts.map(([a, b, c]) => [x + a / s, y + b / s, c]);
  return [['x', part, oval(x + 12 / s, y - 10 / s, 11 / s, 13 / s)], ['x', part, p([[24, -8, 1], [50, -13], [95, -10], [165, -3, 1], [172, -12, 1], [178, -10, 1], [176, 12, 1], [90, 12], [40, 12], [10, 16, 1], [8, 8, 1], [28, 5, 1], [24, -8, 1]])]];
};
const fromAbove = (part, x, y, s) => [['x', part, oval(x, y, 24 / s, 13 / s)], ['x', part, oval(x, y - 3 / s, 10 / s, 11 / s)]];
/* One propeller blade from r0 to r1, pointing at `a` degrees (0 = up) */
const blade = (cx, cy, a, r0, r1, w) => {
  const t = a * Math.PI / 180, u = [Math.sin(t), -Math.cos(t)], q = (r, e) => [cx + u[0] * r - u[1] * e, cy + u[1] * r + u[0] * e], L = r1 - r0;
  return [[...q(r0, -w * .45), 1], q(r0 + L * .35, -w), q(r0 + L * .75, -w * .85), q(r1, 0), q(r0 + L * .75, w * .85), q(r0 + L * .35, w), [...q(r0, w * .45), 1]];
};

/* ---------------- Avro Lancaster B I ---------------- */
const LS = 3.48;
const lancSide = {
  f: (x, y) => [(x - 648) * LS, (y - 512) * LS],
  box: [-24, -282, 2140, 440],
  shapes: [
    ['p', 'aerial', line([770, 468], [1158, 441])],
    ['o', 'tailwheel', line([1146, 535], [1160, 548], [1166, 546], [1154, 533])],
    ['o', 'radar', [[1004, 549, 1], [1012, 558], [1032, 565], [1056, 563], [1074, 554], [1082, 541, 1], [1004, 549, 1]]],
    ['o', 'body', [[688, 486, 1], [704, 484, 1], [722, 493, 1], [766, 493], [806, 481], [820, 478, 1], [1070, 478, 1], [1145, 479], [1195, 480, 1], [1195, 516, 1], [1241, 516, 1], [1232, 523], [1200, 528], [1145, 535], [1057, 545], [993, 551, 1], [745, 552, 1], [720, 551], [690, 548], [672, 544], [659, 540, 1], [659, 510, 1], [688, 510, 1], [688, 486, 1]]],
    ['g', 'nose', [[659, 510, 1], [652, 513], [648, 519], [648, 526], [659, 540, 1], [659, 510, 1]]],
    ['p', 'nose', line([649, 527], [659, 531])],
    ['p', 'nose', box(661, 519, 8, 7)],
    ['g', 'noseturret', [[661, 510, 1], [661, 498], [663, 491], [672, 487], [682, 487], [688, 491], [688, 510, 1], [661, 510, 1]]],
    ['p', 'noseturret', line([661, 501], [688, 501])],
    ['p', 'noseturret', line([672, 487], [672, 510])],
    ['d', 'noseturret', line([641, 497], [662, 498], [662, 499], [641, 498], [641, 497])],
    ['p', 'body', line([709, 484], [709, 549])],
    ['p', 'body', line([688, 510], [688, 548])],
    ['p', 'body', line([709, 498], [819, 498])],
    ['p', 'body', line([820, 489], [1145, 489])],
    ['p', 'body', line([709, 531], [1053, 531])],
    ['p', 'body', line([1053, 480], [1053, 545])],
    ['p', 'body', line([1053, 533], [1145, 527])],
    ...[938, 961, 984, 1010, 1034, 1067, 1089, 1110].map((x, i) => ['p', 'body', box(x, i < 3 ? 492 : 500, 9, 4)]),
    ['p', 'bombs', line([712, 551], [712, 536], [750, 536])],
    ['p', 'bombs', line([932, 536], [993, 536], [993, 551])],
    ['p', 'bombs', line([935, 551.5], [993, 551])],
    /* canopy and astrodome */
    ['g', 'cockpit', [[704, 484, 1], [713, 477], [723, 471], [740, 468], [772, 469], [801, 474, 1], [801, 482, 1], [780, 487], [766, 493, 1], [722, 493, 1], [704, 484, 1]]],
    ['p', 'cockpit', line([711, 482], [720, 477], [801, 477])],
    ...[721, 737, 754, 776, 791].map(x => ['p', 'cockpit', line([x, 471], [x, x < 760 ? 492 : 486])]),
    ['g', 'astro', oval(808, 476, 6, 5.5)],
    /* turrets */
    ['p', 'midturret', [[1003, 478, 1], [1015, 484], [1033, 486], [1055, 483], [1070, 478, 1]]],
    ['g', 'midturret', [[1014, 477, 1], [1013, 468], [1019, 460], [1033, 458], [1043, 461], [1047, 469], [1046, 477, 1], [1014, 477, 1]]],
    ['p', 'midturret', line([1031, 458], [1031, 477])],
    ['p', 'midturret', line([1013, 470], [1047, 470])],
    ['d', 'midturret', line([1046, 468], [1064, 462], [1064, 463], [1046, 469], [1046, 468])],
    ['o', 'rearturret', line([1195, 516], [1195, 480], [1208, 480], [1221, 479], [1221, 516], [1195, 516])],
    ['g', 'rearturret', [[1221, 516, 1], [1221, 479, 1], [1232, 482], [1239, 491], [1242, 503], [1241, 516, 1], [1221, 516, 1]]],
    ['p', 'rearturret', line([1221, 487], [1233, 492], [1238, 515])],
    ...[0, 4].map(y => ['d', 'rearturret', line([1239, 496 + y], [1255, 490 + y], [1255, 491 + y], [1239, 497 + y], [1239, 496 + y])]),
    /* fin */
    ['d', 'tailwheel', oval(1165, 548, 9, 9)],
    ['o', 'tail', [[1172, 432], [1160, 438], [1152, 456], [1148, 478], [1147, 500], [1150, 522], [1158, 538], [1168, 543], [1180, 540], [1190, 525], [1196, 505], [1197, 485], [1193, 458], [1184, 438], [1172, 432]]],
    ['p', 'tail', line([1175, 433], [1175, 511], [1165, 511], [1165, 543])],
    ['p', 'tail', line([1151, 463], [1175, 463])],
    ['p', 'tail', line([1148, 482], [1175, 482])],
    /* inner engine and wheel housing, wing, outer engine */
    ['o', 'engine', [[746, 509, 1], [760, 505, 1], [860, 500, 1], [940, 519, 1], [934, 533], [920, 543], [900, 549], [870, 553], [800, 552], [770, 550], [752, 546], [746, 534, 1], [746, 509, 1]]],
    ['p', 'gear', line([806, 552], [806, 537], [893, 537], [893, 550])],
    ['o', 'wing', [[819, 504, 1], [853, 480], [866, 478], [890, 478], [908, 481], [916, 487], [940, 519, 1], [914, 525, 1], [893, 515, 1], [836, 513], [822, 510], [819, 504, 1]]],
    ['p', 'wing', line([831, 512], [852, 490], [908, 490])],
    ['p', 'wing', line([885, 490], [885, 514])],
    ['p', 'wing', line([898, 490], [924, 523])],
    ['o', 'propeller', [[746, 509, 1], [736, 513], [728, 521], [736, 529], [746, 534, 1], [746, 509, 1]]],
    ['o', 'propeller', blade(741, 521, 0, 9, 56, 3)], ['o', 'propeller', blade(741, 521, 180, 9, 56, 3)],
    ['o', 'engine', [[761, 501, 1], [817, 500, 1], [820, 507], [836, 513], [893, 515, 1], [888, 526], [875, 535], [850, 539], [812, 541], [792, 546], [774, 544], [765, 536], [761, 523, 1], [761, 501, 1]]],
    ['p', 'engine', line([804, 501], [804, 526])],
    ['p', 'engine', line([762, 524], [872, 527])],
    ['p', 'radiator', [[766, 535, 1], [780, 527], [798, 527], [806, 541, 1]]],
    ['o', 'exhaust', box(767, 508, 34, 6)],
    ...[1, 2, 3, 4, 5].map(i => ['p', 'exhaust', line([767 + i * 5.7, 508], [767 + i * 5.7, 514])]),
    ['o', 'propeller', [[761, 501, 1], [752, 504], [744, 512], [752, 520], [761, 523, 1], [761, 501, 1]]],
    ['o', 'propeller', blade(757, 512, 0, 9, 56, 3)], ['o', 'propeller', blade(757, 512, 180, 9, 56, 3)],
    /* inside */
    ['x', 'bombs', line([712, 526], [993, 526], [993, 551], [712, 551], [712, 526])],
    ['x', 'spar', box(822, 479, 4, 46)], ['x', 'spar', box(889, 479, 4, 46)],
    ['x', 'engine', box(764, 505, 44, 20)],
    ...prone('aimer', 660, 536, LS),
    ...seated('pilot', 735, 497, LS), ...seated('engineer', 758, 501, LS), ...seated('navigator', 783, 511, LS), ...seated('wireless', 811, 511, LS),
    ...seated('midgunner', 1036, 484, LS), ...seated('reargunner', 1218, 504, LS, -1),
    ['x', 'ammo', box(1088, 505, 24, 13)], ['x', 'ammo', line([1112, 511], [1200, 511], [1200, 514], [1112, 514], [1112, 511])],
    ['x', 'toilet', [[1136, 526, 1], [1137, 514, 1], [1146, 514, 1], [1147, 526, 1], [1136, 526, 1]]],
  ],
  at: { bombs: [968, 543], nose: [652, 528], noseturret: [668, 494], cockpit: [746, 482], astro: [808, 474], midturret: [1024, 465], rearturret: [1229, 503], tail: [1163, 472], wing: [872, 496], engine: [815, 520], radiator: [786, 537], exhaust: [784, 511], propeller: [741, 474], radar: [1044, 559], body: [975, 508], gear: [860, 546],
    aimer: [682, 534], pilot: [734, 484], engineer: [758, 490], navigator: [783, 499], wireless: [811, 499], midgunner: [1036, 474], reargunner: [1218, 492], ammo: [1099, 511], spar: [891, 486], toilet: [1141, 519] }
};
const lancC = y => 787.5 + (y - 235) * .014; /* the source drawing leans by under one degree */
const lancTop = {
  f: (x, y) => [(x - lancC(y)) * 2.3625, (y + (x - 790) * .014 - 228) * 2.3625],
  box: [-1555, -16, 3110, 2130],
  shapes: [
    ['p', 'aerial', line([790, 408], [1005, 966]), true],
    ['o', 'wing', [[822, 463, 1], [975, 460, 1], [1408, 508, 1], [1430, 518], [1445, 535], [1450, 552], [1444, 580], [1430, 597], [1405, 608, 1], [975, 658, 1], [824, 661, 1]], true],
    ['p', 'wing', line([822, 490], [975, 487], [1345, 522]), true],
    ['p', 'wing', line([826, 588], [1346, 579]), true],
    ['p', 'wing', line([975, 460], [977, 658]), true],
    ['p', 'wing', line([1345, 502], [1347, 615]), true],
    ['p', 'flap', line([828, 644], [976, 641], [1134, 620]), true],
    ['p', 'aileron', line([1135, 640], [1134, 615], [1346, 590]), true],
    ['p', 'aileron', line([1345, 590], [1347, 615]), true],
    ['p', 'dinghy', [[832, 596, 1], [838, 592], [868, 591], [874, 597], [875, 627], [869, 632], [840, 633], [833, 627], [832, 596, 1]]],
    ['o', 'engine', [[921, 373, 1], [919, 420], [919, 472, 1], [960, 471, 1], [960, 420], [955, 372, 1], [921, 373, 1]], true],
    ['o', 'engine', [[1101, 395, 1], [1099, 440], [1099, 488, 1], [1140, 488, 1], [1139, 440], [1135, 395, 1], [1101, 395, 1]], true],
    ...[[919, 392], [960, 392], [1099, 413], [1140, 413]].flatMap(([x, y]) => [0, 1, 2, 3, 4, 5].map(i => ['p', 'exhaust', line([x - 2.5, y + i * 6], [x + 2.5, y + i * 6 + 3]), true])),
    ['o', 'propeller', blade(938, 366, 90, 8, 71, 4), true], ['o', 'propeller', blade(938, 366, -90, 8, 71, 4), true],
    ['o', 'propeller', blade(1118, 389, 90, 8, 71, 4), true], ['o', 'propeller', blade(1118, 389, -90, 8, 71, 4), true],
    ['o', 'propeller', [[921, 373, 1], [926, 358], [938, 346], [950, 358], [955, 372, 1], [921, 373, 1]], true],
    ['o', 'propeller', [[1101, 395, 1], [1106, 379], [1118, 368], [1130, 379], [1135, 395, 1], [1101, 395, 1]], true],
    ['o', 'tailplane', [[826, 959, 1], [1003, 963, 1], [1005, 1020], [1000, 1034], [985, 1039, 1], [824, 1058, 1]], true],
    ['p', 'tailplane', line([826, 1011], [989, 1008], [989, 1038]), true],
    ['o', 'tail', oval(1009, 998, 4, 37), true],
    ['o', 'body', [[787.5, 229], [797, 231], [804, 240], [809, 254], [816, 278], [820, 300], [822, 330], [825, 400], [825, 463], [822, 490], [823, 560], [828, 660], [830, 730], [830, 800], [829, 900], [827, 960], [825, 1010], [824, 1062, 1], [799.1, 1062, 1]], true],
    ['p', 'body', line([787.9, 297], [820, 297]), true], ['p', 'body', line([794.4, 729], [830, 729]), true], ['p', 'body', line([796.8, 899], [829, 899]), true],
    ['g', 'nose', [[787.5, 229], [797, 231], [804, 240], [807, 247, 1], [787.7, 247, 1]], true],
    ['g', 'noseturret', [[787.7, 249], [796, 251], [805, 262], [808, 275], [806, 291, 1], [788.3, 292, 1]], true],
    ['d', 'noseturret', line([794, 222], [795, 222], [795, 266], [794, 266], [794, 222]), true],
    ['g', 'cockpit', [[788.6, 316], [800, 321], [811, 332], [814, 345], [815, 380], [814, 400], [811, 420], [804, 445], [796, 461, 1], [790.6, 461, 1]], true],
    ...[343, 363, 395, 418, 442].map(y => ['p', 'cockpit', line([lancC(y), y], [y < 400 ? 814 : y < 430 ? 811 : 804, y]), true]),
    ['p', 'cockpit', line([800, 321], [801, 418], [794, 460]), true],
    ['g', 'astro', oval(790.8, 470, 9, 9)],
    ['p', 'hatch', box(781, 528, 21, 21)], ['p', 'hatch', box(784, 705, 21, 21)],
    ['p', 'midturret', oval(795.4, 803, 24, 49)],
    ['g', 'midturret', oval(795.3, 795, 19, 19)],
    ['d', 'midturret', line([799, 803], [800, 803], [800, 834], [799, 834], [799, 803]), true],
    ['g', 'rearturret', [[799.1, 1062, 1], [822, 1062, 1], [820, 1080], [815, 1098], [808, 1103], [799.7, 1103]], true],
    ...[811, 815].map(x => ['d', 'rearturret', line([x, 1078], [x + 1, 1078], [x + 1, 1121], [x, 1121], [x, 1078]), true]),
    /* inside */
    ['x', 'bombs', line([757, 322], [820.5, 322], [826, 736], [763, 736], [757, 322])],
    ['x', 'fuel', line([836, 495], [912, 493], [912, 583], [836, 585], [836, 495]), true],
    ['x', 'fuel', line([968, 493], [1090, 504], [1090, 580], [968, 583], [968, 493]), true],
    ['x', 'fuel', line([1150, 512], [1230, 519], [1230, 577], [1150, 579], [1150, 512]), true],
    ['x', 'engine', box(926, 378, 24, 74), true], ['x', 'engine', box(1106, 400, 24, 74), true],
    ['x', 'spar', line([791, 487], [975, 485], [1345, 520], [1345, 523], [975, 489], [791, 491]), true], ['x', 'spar', line([792, 586], [1346, 577], [1346, 580], [792, 590]), true],
    ['x', 'aimer', oval(788, 254, 4.5, 5)], ['x', 'aimer', [[780, 262, 1], [779, 285], [783, 318, 1], [794, 318, 1], [798, 285], [797, 262, 1], [780, 262, 1]]],
    ...fromAbove('pilot', 778, 356, 2.3625), ...fromAbove('engineer', 801, 366, 2.3625), ...fromAbove('navigator', 780, 427, 2.3625), ...fromAbove('wireless', 780, 468, 2.3625),
    ...fromAbove('midgunner', 795.3, 798, 2.3625), ...fromAbove('reargunner', 799.2, 1068, 2.3625),
    ['x', 'ammo', box(817, 874, 9, 36), true], ['x', 'ammo', line([821, 910], [823, 910], [818, 1052], [816, 1052], [821, 910]), true],
    ['x', 'toilet', oval(806, 960, 6, 6)],
  ],
  at: { bombs: [812, 640], wing: [-1290 / 2.3625 + 790, 545], flap: [-430 / 2.3625 + 790, 650], aileron: [1250, 607], dinghy: [854, 612], engine: [1120, 440], propeller: [890, 366], tail: [1009, 1000], tailplane: [900, 985], body: [812, 870], nose: [788, 236], noseturret: [800, 282], cockpit: [806, 380], astro: [791, 470], hatch: [791, 538], midturret: [796, 780], rearturret: [806, 1094],
    fuel: [1030, 540], spar: [1300, 517], aimer: [788, 280], pilot: [778, 356], engineer: [801, 366], navigator: [780, 427], wireless: [780, 468], midgunner: [795, 798], reargunner: [799, 1068], ammo: [821, 890], toilet: [806, 960] }
};
const lancEngine = (x, y) => [
  ['o', 'engine', [[x - 14, y - 18, 1], [x, y - 21], [x + 14, y - 18, 1], [x + 14.5, y + 22], [x + 10, y + 31], [x, y + 32.5], [x - 10, y + 31], [x - 14.5, y + 22], [x - 14, y - 18, 1]], true],
  ['o', 'radiator', [[x - 11.5, y + 11, 1], [x, y + 16], [x + 11.5, y + 11, 1], [x + 11.5, y + 23], [x + 7, y + 29], [x, y + 29.5], [x - 7, y + 29], [x - 11.5, y + 23], [x - 11.5, y + 11, 1]], true],
  ...[0, 120, 240].map(a => ['o', 'propeller', blade(x, y, a, 9, 56, 3.4), true]),
  ['o', 'propeller', oval(x, y, 10.5, 10.5), true]];
const lancFront = {
  f: (x, y) => [(x - 636.5) * LS, (y - 87) * LS],
  box: [-1555, -278, 3110, 645],
  shapes: [
    ['o', 'tail', [[776, 8, 1], [773.6, 22], [773, 80], [774, 108], [776, 115], [778, 108], [779, 80], [778.4, 22], [776, 8, 1]], true],
    ['o', 'radar', [[636.5, 140], [648, 138], [655, 131], [657, 118, 1]], true],
    ['o', 'wing', [[655, 77, 1], [762, 76, 1], [1014, 57.5, 1], [1072, 53.2], [1083.5, 54], [1072, 57], [1014, 67, 1], [762, 101, 1], [655, 101.5, 1]], true],
    ['p', 'wing', line([660, 80], [723, 80]), true], ['p', 'wing', line([660, 94], [723, 94]), true],
    ['p', 'wing', line([762, 80], [1014, 61]), true], ['p', 'wing', line([1014, 57.5], [1014, 67]), true],
    ['g', 'midturret', [[636.5, 35], [643, 36.5], [647, 41], [648, 48, 1]], true],
    ['o', 'body', [[636.5, 41], [647, 43], [651, 50], [655, 66], [658.5, 80], [660, 98], [659, 110], [653, 119], [645, 123.5], [636.5, 125]], true],
    ['g', 'cockpit', [[636.5, 41], [647, 43], [651, 50], [652.5, 59, 1], [645, 60], [636.5, 60]], true],
    ['p', 'cockpit', line([636.5, 48], [650, 48]), true], ['p', 'cockpit', line([645, 48], [646, 60]), true], ['p', 'cockpit', line([636.5, 41], [636.5, 60])],
    ['g', 'noseturret', [[636.5, 63], [643, 64.5], [647.5, 71], [648.5, 85, 1], [636.5, 85, 1]], true],
    ['d', 'noseturret', oval(640.5, 76, 1.1, 1.1), true],
    ['g', 'nose', oval(636.5, 102, 14.5, 15)], ['p', 'nose', oval(636.5, 110, 7, 7)],
    ['o', 'gear', line([726, 126], [729, 126], [729, 176], [726, 176], [726, 126]), true], ['o', 'gear', line([746, 126], [749, 126], [749, 176], [746, 176], [746, 126]), true],
    ['d', 'gear', [[730, 160], [733, 153], [737.5, 151], [742, 153], [745, 160], [745, 184], [742, 190], [737.5, 192], [733, 190], [730, 184], [730, 160]], true],
    ...lancEngine(737.5, 96), ...lancEngine(860, 87.5),
    ['x', 'bombs', line([616, 103], [657, 103], [657, 123], [616, 123], [616, 103])],
    ['x', 'engine', box(728, 82, 19, 30), true], ['x', 'engine', box(850.5, 73.5, 19, 30), true],
    ['x', 'pilot', oval(642.5, 52, 3.2, 3.7)], ['x', 'pilot', [[635.5 + 3, 72, 1], [638, 60], [642.5, 56], [648, 60], [649, 72, 1], [638.5, 72, 1]]],
    ['x', 'engineer', oval(630, 53, 3.2, 3.7)], ['x', 'engineer', [[624, 72, 1], [625, 61], [630, 57], [635, 61], [636, 72, 1], [624, 72, 1]]],
  ],
  at: { wing: [950, 72], engine: [848, 78], radiator: [737.5, 121], propeller: [890, 104], tail: [-776 + 1273, 40], cockpit: [630, 52], noseturret: [630, 74], nose: [628, 100], midturret: [640, 38], radar: [645, 134], body: [656, 90], gear: [737.5, 172], bombs: [646, 117], pilot: [642.5, 62], engineer: [630, 63] }
};

/* ---------------- de Havilland Mosquito B XVI ---------------- */
const MS = 1.933;
const mossSide = {
  f: (x, y) => [(x - 60) * MS, (y - 301) * MS],
  box: [0, -257, 1236, 440],
  shapes: [
    ['p', 'aerial', line([305, 230], [579, 229])],
    ['o', 'aerial', [[302, 262, 1], [304, 219, 1], [306, 219, 1], [307, 262, 1]]],
    ['c', 'tailwheel', oval(632, 335, 12, 12)], ['c', 'tailwheel', line([615, 318], [631, 334])],
    ['o', 'bombs', [[150, 338, 1], [170, 351], [220, 356], [300, 356], [345, 351], [385, 342, 1]]],
    ['o', 'wood', [[74, 305], [79, 291], [95, 281], [140, 270, 1], [160, 278, 1], [200, 277], [235, 270], [258, 261, 1], [310, 261], [440, 269], [560, 278], [612, 282], [655, 284], [680, 290], [699, 296, 1], [699, 299, 1], [680, 305], [650, 311], [630, 312], [612, 318, 1], [480, 333], [345, 346], [300, 349], [200, 347], [130, 338], [95, 328], [80, 318], [74, 305]]],
    ['g', 'nose', [[74, 305], [79, 291], [96, 281, 1], [96, 328, 1], [80, 318], [74, 305]]],
    ['p', 'wood', line([311, 261], [311, 349])], ['p', 'wood', line([317, 262], [317, 348])],
    ['p', 'wood', line([318, 304], [600, 300])],
    ['g', 'cockpit', [[140, 270, 1], [152, 257], [165, 250], [185, 248], [200, 249], [228, 255], [258, 261, 1], [235, 270], [200, 277], [160, 278, 1], [140, 270, 1]]],
    ['p', 'cockpit', line([165, 250], [158, 277])], ['p', 'cockpit', line([200, 249], [200, 277])], ['p', 'cockpit', line([148, 261], [200, 257], [244, 262])],
    ['g', 'cockpit', [[170, 249, 1], [174, 242], [183, 239], [192, 242], [196, 249, 1], [170, 249, 1]]],
    ['o', 'tail', [[562, 278, 1], [575, 245], [590, 205], [604, 181], [616, 171], [626, 169], [637, 175], [645, 195], [650, 230], [653, 284, 1], [612, 282, 1], [562, 278, 1]]],
    ['p', 'tail', line([612, 282], [614, 190], [598, 190])], ['p', 'tail', line([614, 190], [626, 170])],
    ...[182, 190, 197, 210, 223, 237, 250, 263].map((y, i) => ['p', 'tail', line([618, y], [[638, 641, 643, 646, 648, 649, 650, 651][i], y])]),
    ['o', 'tailplane', [[603, 294, 1], [615, 289], [650, 291], [688, 295, 1], [650, 299], [615, 298], [603, 294, 1]]],
    ['o', 'wing', [[184, 292, 1], [190, 283], [198, 278], [215, 277], [240, 281], [300, 296], [345, 306, 1], [360, 309, 1], [280, 306], [220, 303], [184, 292, 1]]],
    ['p', 'wing', line([240, 281], [308, 303])],
    ['o', 'engine', [[92, 281, 1], [130, 278], [188, 279, 1], [184, 292, 1], [205, 301], [240, 303], [300, 305], [360, 308, 1], [361, 315], [352, 330], [335, 344], [315, 351], [290, 353], [200, 353], [150, 350], [120, 341], [100, 333], [92, 326, 1], [92, 281, 1]]],
    ['p', 'engine', line([93, 293], [184, 292])], ['p', 'engine', line([93, 318], [140, 330], [196, 337])], ['p', 'engine', line([197, 301], [197, 353])],
    ['p', 'gear', line([200, 353], [200, 345], [290, 342], [300, 352])],
    ['o', 'exhaust', box(104, 298, 52, 7)], ...[1, 2, 3, 4, 5].map(i => ['p', 'exhaust', line([104 + i * 8.7, 298], [104 + i * 8.7, 305])]),
    ['o', 'propeller', blade(86, 301, 0, 16, 93, 5)], ['o', 'propeller', blade(86, 301, 180, 16, 93, 5)],
    ['o', 'propeller', [[92, 281, 1], [78, 285], [66, 293], [60, 302], [66, 311], [78, 320], [92, 326, 1], [92, 281, 1]]],
    /* inside */
    ['x', 'bombs', line([172, 313], [345, 313], [345, 351], [172, 351], [172, 313])],
    ['x', 'fuel', box(216, 283, 88, 26)],
    ['x', 'engine', [[98, 288, 1], [176, 286, 1], [180, 322, 1], [120, 326, 1], [98, 316, 1], [98, 288, 1]]],
    ['x', 'gear', oval(262, 330, 24, 22)],
    ...seated('pilot', 189, 293, MS), ...seated('navigator', 209, 297, MS),
  ],
  at: { bombs: [325, 351], nose: [94, 283], cockpit: [178, 262], wing: [255, 292], engine: [170, 320], exhaust: [128, 301], propeller: [86, 225], tail: [602, 230], tailplane: [660, 295], wood: [440, 300], gear: [240, 348], tailwheel: [632, 335], aerial: [304, 225],
    fuel: [285, 296], pilot: [188, 268], navigator: [208, 276] }
};
mossSide.shapes.push(['x', 'wood', line([352, 268], [600, 285], [600, 316], [352, 341], [352, 268])]);
const mossTop = {
  f: (x, y) => [(x - 948.5) * MS, (y - 307) * MS],
  box: [-826, 0, 1652, 1240],
  shapes: [
    ['o', 'wing', [[980, 414, 1], [1054, 414, 1], [1054, 437, 1], [1110, 437, 1], [1350, 445, 1], [1363, 449], [1372, 461], [1375.6, 474], [1368, 488], [1348, 503, 1], [978, 622, 1]], true],
    ['p', 'wing', line([983, 480], [1350, 475]), true], ['p', 'wing', line([1350, 445], [1350, 502]), true],
    ['o', 'radiator', line([981, 414], [1054, 414], [1054, 461], [981, 461]), true], ['p', 'radiator', line([983, 427], [1054, 427]), true],
    ['p', 'flap', line([983, 579], [1160, 536], [1166, 562]), true],
    ['p', 'aileron', line([1166, 562], [1162, 541], [1350, 489]), true],
    ['o', 'engine', [[1059, 543, 1], [1098, 536, 1], [1098, 584, 1], [1088, 602], [1078, 614], [1068, 602], [1059, 592, 1], [1059, 543, 1]], true],
    ['o', 'engine', [[1060, 345, 1], [1056, 380], [1054, 437, 1], [1062, 446], [1070, 478], [1079, 502], [1089, 478], [1097, 450], [1109, 437, 1], [1107, 390], [1104, 345, 1], [1060, 345, 1]], true],
    ['p', 'engine', line([1056, 400], [1107, 400]), true],
    ...[1057, 1107].flatMap(x => [0, 1, 2, 3, 4, 5].map(i => ['p', 'exhaust', line([x - 4, 366 + i * 8], [x + 4, 361 + i * 8]), true])),
    ['o', 'propeller', blade(1082, 332, 90, 16, 92, 5), true], ['o', 'propeller', blade(1082, 332, -90, 16, 92, 5), true],
    ['o', 'propeller', [[1060, 345, 1], [1065, 324], [1074, 311], [1082, 307], [1090, 311], [1099, 324], [1104, 345, 1], [1060, 345, 1]], true],
    ['o', 'tailplane', [[962, 854, 1], [1000, 857], [1050, 868], [1090, 883], [1108, 895], [1112, 905], [1106, 917], [1085, 926], [1040, 931], [956, 937, 1]], true],
    ['p', 'tailplane', line([961, 906], [1095, 906]), true],
    ['o', 'wood', [[948.5, 322], [957, 325], [966, 336], [975, 356], [981, 380], [983, 410], [983, 470], [982.5, 580], [980, 622], [975, 700], [968, 800], [964, 860], [959, 920], [953, 942], [948.5, 948]], true],
    ['g', 'nose', [[948.5, 322], [957, 325], [966, 336], [970, 345, 1], [948.5, 341, 1]], true],
    ['p', 'nose', line([948.5, 322], [948.5, 341])],
    ['g', 'cockpit', [[948.5, 390, 1], [962, 397], [974, 407], [977, 425], [976, 450], [970, 475], [960, 494], [948.5, 500]], true],
    ['p', 'cockpit', line([948.5, 404], [966, 412], [974, 407]), true], ['p', 'cockpit', line([948.5, 451], [976, 451]), true], ['p', 'cockpit', line([948.5, 478], [969, 478]), true], ['p', 'cockpit', line([948.5, 390], [948.5, 500])],
    ['p', 'dinghy', box(939, 508, 19, 33)],
    ['p', 'wood', line([948.5, 562], [983, 562]), true], ['p', 'wood', line([948.5, 568], [983, 568]), true], ['p', 'wood', line([948.5, 568], [948.5, 815])],
    ['o', 'tail', oval(948.5, 868, 5, 56)],
    /* inside */
    ['x', 'wood', [[948.5, 612, 1], [974, 612, 1], [969, 700], [962, 800, 1], [948.5, 800, 1]], true],
    ['x', 'bombs', line([922.5, 419], [974.5, 419], [974.5, 592], [922.5, 592], [922.5, 419])],
    ['x', 'fuel', line([991, 470], [1052, 470], [1052, 555], [991, 570], [991, 470]), true],
    ['x', 'fuel', line([1112, 482], [1235, 480], [1235, 510], [1112, 542], [1112, 482]), true],
    ['x', 'spar', line([948.5, 463], [1350, 460], [1350, 465], [948.5, 468]), true], ['x', 'spar', line([948.5, 574], [1080, 548], [1340, 480], [1340, 484], [1080, 553], [948.5, 579]), true],
    ['x', 'engine', box(1067, 348, 30, 78), true],
    ['x', 'gear', box(1070, 505, 16, 60), true],
    ...fromAbove('pilot', 936, 434, MS), ...fromAbove('navigator', 962, 444, MS),
  ],
  at: { bombs: [966, 580], wing: [620, 480], flap: [780, 575], aileron: [1270, 525], radiator: [1018, 446], engine: [1082, 385], propeller: [1030, 332], tail: [948.5, 850], tailplane: [1040, 890], wood: [960, 700], nose: [952, 332], cockpit: [962, 440], dinghy: [948.5, 525], exhaust: [789, 382],
    fuel: [1170, 505], spar: [1310, 463], gear: [1078, 540], pilot: [936, 434], navigator: [962, 444] }
};
const mossFront = {
  f: (x, y) => [(x - 452.5) * 1.949, (y - 767) * 1.949],
  box: [-826, -274, 1652, 513],
  shapes: [
    ['o', 'tail', [[452.5, 627], [454.5, 634], [456.5, 660], [459, 720, 1]], true],
    ['o', 'wing', [[482, 746, 1], [560, 748], [700, 744], [850, 742.5], [869, 742], [876, 744.5], [866, 748.5], [700, 760], [610, 767], [482, 778, 1]], true],
    ['o', 'radiator', line([486, 751], [553, 749], [553, 769], [486, 776], [486, 751]), true],
    ...[757, 761, 765].map(y => ['p', 'radiator', line([486, y + 2], [553, y - 1]), true]),
    ['o', 'bombs', [[452.5, 820], [467, 816], [478, 802, 1]], true],
    ['o', 'wood', [[452.5, 715], [465, 716], [474, 722], [481, 742], [484.5, 760], [484, 785], [477, 800], [466, 808], [452.5, 811]], true],
    ['g', 'cockpit', [[452.5, 716], [466, 717], [474, 723], [480, 740, 1], [466, 739], [452.5, 738]], true],
    ['p', 'cockpit', line([452.5, 724], [474, 724]), true], ['p', 'cockpit', line([471, 724], [473, 739]), true], ['p', 'cockpit', line([452.5, 716], [452.5, 738])],
    ['g', 'nose', oval(452.5, 780, 19.5, 17.5)], ['p', 'nose', oval(452.5, 787, 8, 9)],
    ['o', 'gear', line([563, 806], [566, 806], [566, 862], [563, 862], [563, 806]), true], ['o', 'gear', line([594, 806], [597, 806], [597, 862], [594, 862], [594, 806]), true],
    ['d', 'gear', [[570, 846], [573, 836], [580, 831], [587, 836], [590, 846], [590, 875], [587, 885], [580, 889], [573, 885], [570, 875], [570, 846]], true],
    ['o', 'engine', [[556, 754], [566, 745.5], [580, 743], [594, 745.5], [604, 754], [609, 771], [606, 795], [596, 810], [580, 815], [564, 810], [554, 795], [551, 771], [556, 754]], true],
    ['p', 'engine', oval(580, 806, 10, 5), true],
    ...[0, 120, 240].map(a => ['o', 'propeller', blade(580, 767, a, 18, 92, 5.5), true]),
    ['o', 'propeller', oval(580, 767, 22, 22), true],
    ['x', 'bombs', box(427, 775, 51, 41)], ['x', 'engine', box(565, 748, 30, 48), true],
    ['x', 'pilot', oval(464, 731, 6, 7)], ['x', 'pilot', [[454, 766, 1], [455, 747], [464, 739], [474, 747], [476, 766, 1], [454, 766, 1]]],
    ['x', 'navigator', oval(441, 733, 6, 7)], ['x', 'navigator', [[429, 768, 1], [431, 749], [441, 741], [450, 749], [451, 768, 1], [429, 768, 1]]],
  ],
  at: { wing: [740, 752], radiator: [520, 763], engine: [590, 798], propeller: [580, 695], tail: [452.5, 660], cockpit: [440, 730], nose: [446, 775], gear: [580, 860], wood: [480, 790], bombs: [440, 815], pilot: [464, 750], navigator: [441, 752] }
};

/* Bombs: length and width in centimetres. Containers are simplified. */
const BOMBS = {
  cookie: [279, 76], lb1000: [183, 45], lb500: [145, 33], box: [150, 45], tallboy: [640, 97], slam: [777, 117], upkeep: [127, 152]
};
const three = (kind, x) => [-48, 0, 48].map(y => [kind, x, y]);

Object.assign(PLANES, {
  lancaster: {
    name: 'Avro Lancaster', short: 'Lancaster', family: 'bomber', mark: 'B Mk I, 1942 to 1945',
    line: 'The RAF’s main heavy bomber. Four engines, seven crew, and a bomb bay 33 feet long with nothing in the way, so it could carry bombs no other bomber in Europe could lift.',
    dims: { span: ['102 ft 0 in', '31.09 m', 3109], length: ['69 ft 4 in', '21.13 m', 2113] },
    views: { side: lancSide, top: lancTop, front: lancFront },
    stats: { speed: 282, climb: 720, ceiling: 21400, range: 2530, bombs: 14000, crew: 7, engines: 4, power: 1280, loaded: 68000, area: 1297, guns: 8 },
    more: [['Fuel', '2,145 gallons'], ['Ammunition', '14,000 rounds'], ['Built', '7,377']],
    good: [['Carrying weight', '14,000 lb of bombs was normal. Specially changed aircraft carried the 22,000 lb Grand Slam, the heaviest ordinary bomb of the war.'], ['Odd-shaped loads', 'The long clear bay could be adapted for the bouncing bomb, Tallboy and Grand Slam.'], ['Range', 'About 2,500 miles, enough to reach Berlin and beyond and come home.']],
    bad: [['Getting out', 'The front escape hatch was small and the wing spars blocked the way. Only about 15 in 100 crew from Lancasters that were shot down managed to bail out.'], ['Attack from below', 'Most had no gun underneath, and German night fighters learned to fire upwards from there.'], ['Losses', '3,249 were lost in action, nearly half of all those built.']],
    crewTitle: 'The seven crew', crew: [['Pilot', 'Sat on the left on a raised floor. There was no second pilot.'], ['Flight engineer', 'Sat beside the pilot on a folding seat and watched the engines and fuel.'], ['Navigator', 'Worked at a chart table behind a curtain, so the light could not be seen outside.'], ['Bomb aimer', 'Lay in the glass nose to aim, and stood up to use the nose guns.'], ['Wireless operator', 'Ran the radios, just in front of the wing spar.'], ['Mid-upper gunner', 'Sat on a canvas sling under the top turret for the whole flight.'], ['Rear gunner', 'Sat alone in the tail, far from the others and very cold.']],
    bay: { x: 223, y: 49, w: 978, h: 87, wide: 150, doors: true, note: 'The bay is 33 ft long and runs under the floor of the front half of the aircraft.' },
    loads: [
      { name: 'Cookie and fire bombs', text: 'One 4,000 lb “Cookie” to blow roofs open and 12 containers holding 2,832 small fire bombs. Crews called it the “Usual”. It was used against cities, and killed many civilians.', items: [...three('box', 8), ...three('box', 178), ['cookie', 350, 0], ...three('box', 650), ...three('box', 820)] },
      { name: 'Fourteen 1,000 lb bombs', text: '14,000 lb in all, for factories, railway yards and docks.', items: [0, 1, 2, 3, 4].flatMap(i => three('lb1000', 18 + i * 190)).filter(([, x, y]) => !(x === 18 + 4 * 190 && y === 0)) },
      { name: 'Bouncing bomb', text: 'One 9,250 lb “Upkeep”, a drum set across the aircraft and spun backwards before it was dropped. 617 Squadron used it on the German dams in May 1943. The bay doors were taken off.', open: true, items: [['upkeep', 425, 0]] },
      { name: 'Tallboy', text: 'One 12,000 lb bomb, 21 ft long, that buried itself before exploding. Tallboys sank the battleship Tirpitz in November 1944. The doors were bulged to fit it.', open: true, items: [['tallboy', 170, 0]] },
      { name: 'Grand Slam', text: 'One 22,000 lb bomb, 25 ft 6 in long. The doors came off and some guns were removed to save weight. First used on the Bielefeld viaduct in March 1945.', open: true, items: [['slam', 100, 0]] }],
    parts: {
      bombs: ['Bomb bay', '33 ft long with nothing across it. That was the Lancaster’s great strength. Turn on X-ray to see the bombs, and pick a different load further down the page.'],
      nose: ['Bomb aimer’s nose', 'A clear dome. The bomb aimer lay here with the bombsight, and the main emergency hatch was in the floor.'],
      noseturret: ['Nose turret', 'Two .303 machine guns with 1,000 rounds each, fired by the bomb aimer standing up.'],
      cockpit: ['Cockpit', 'A big glass canopy high on the nose, with the pilot on the left and the flight engineer on the right.'],
      astro: ['Astrodome', 'A small clear bubble for taking star sightings, used to work out the aircraft’s position at night.'],
      midturret: ['Mid-upper turret', 'Two .303 machine guns that could turn all the way round. The rail around it stopped the gunner shooting his own tail.'],
      rearturret: ['Rear turret', 'Four .303 machine guns, the main defence. Each had about 2,500 rounds, fed along tracks from boxes further forward.'],
      tail: ['Twin tail fins', 'Two fins instead of one. They kept the aircraft steady and gave the top gunner a clear view behind.'],
      tailplane: ['Tailplane', 'Keeps the nose level. The hinged part at the back makes the aircraft climb or dive.'],
      wing: ['Wing', '102 ft from tip to tip. The bomb bay runs underneath it.'],
      flap: ['Flaps', 'Fold down for more lift at take-off and landing.'],
      aileron: ['Ailerons', 'Hinged panels that roll the aircraft left or right.'],
      engine: ['Merlin engines', 'Four Rolls-Royce Merlin XX engines of about 1,280 hp each, the same family as the Spitfire’s.'],
      radiator: ['Radiators', 'Cool the engines. Each engine has its own, under the nose of its housing.'],
      exhaust: ['Exhausts', 'Night bombers often had covers here to hide the glow.'],
      propeller: ['Propellers', 'Three blades, 13 ft across.'],
      radar: ['H2S radar', 'A dome added to many Lancasters from 1943. It drew a rough map of the ground through cloud and darkness.'],
      body: ['Fuselage', 'The long metal body. The crew door is at the back on the other side, so most of the crew climbed over the wing spars to reach their seats.'],
      gear: ['Main wheels', 'Taller than most people’s shoulders. They fold back into the inner engine housings, behind long doors.'],
      dinghy: ['Life raft', 'An inflatable dinghy packed in the right wing, for coming down in the sea.'],
      hatch: ['Roof hatches', 'Extra ways out, mainly for after a crash landing or a ditching at sea.'],
      tailwheel: ['Tailwheel', 'Stays down in flight.'], aerial: ['Radio aerials', 'Wires from the cockpit to the fins.'],
      aimer: ['Bomb aimer', 'Lay face down to guide the pilot and release the bombs. He also manned the nose guns.'],
      pilot: ['Pilot', 'Sat on the left on a raised floor. There was no second pilot, so the flight engineer helped.'],
      engineer: ['Flight engineer', 'Watched the engines and fuel from a folding seat beside the pilot. In the side view he is drawn slightly behind so you can see both.'],
      navigator: ['Navigator', 'Faced the left side at a chart table, behind a curtain that hid his lamp.'],
      wireless: ['Wireless operator', 'Handled the radios just in front of the wing spar.'],
      midgunner: ['Mid-upper gunner', 'Sat on a strip of canvas hung below the turret for the whole flight.'],
      reargunner: ['Rear gunner', 'Faced backwards, alone, in the coldest place on the aircraft. Many removed a clear panel to see better.'],
      ammo: ['Rear gun ammo', 'Boxes in the fuselage with tracks running back to the turret. They fed the four rear guns with 10,000 rounds.'],
      spar: ['Wing spars', 'Two strong beams that carry the wing. They cross the cabin above the bomb bay, and the crew had to climb over them.'],
      fuel: ['Fuel tanks', 'Six tanks in the wings, 2,145 gallons in all.'],
      toilet: ['Toilet', 'A chemical toilet called an Elsan, near the tail. Trips lasted many hours.']
    }
  },
  mosquito: {
    name: 'de Havilland Mosquito', short: 'Mosquito', family: 'bomber', mark: 'B Mk XVI bomber, 1944',
    line: 'A bomber with no guns at all. It was built mostly of wood, carried two people, and relied on being too fast to catch.',
    dims: { span: ['54 ft 2 in', '16.51 m', 1651], length: ['40 ft 6 in', '12.34 m', 1234] },
    views: { side: mossSide, top: mossTop, front: mossFront },
    stats: { speed: 415, climb: 2850, ceiling: 37000, range: 1300, bombs: 4000, crew: 2, engines: 2, power: 1710, loaded: 25000, area: 454, guns: 0 },
    more: [['Built, all kinds', '7,781']],
    good: [['Speed', 'About 415 mph at 28,000 ft, over 60 mph faster than a 1940 Spitfire.'], ['Staying alive', 'By the end of the war it had the lowest losses of any aircraft in Bomber Command.'], ['Punch for its size', 'Two people could take a 4,000 lb Cookie to Berlin, the same big bomb a Lancaster often carried.'], ['Doing other jobs', 'Other versions were fighters, night fighters, ship hunters and photo aircraft.']],
    bad: [['No defence', 'The bomber had no guns. If a fighter did catch it, all it could do was run.'], ['Smaller load', 'Less than a third of a Lancaster’s normal maximum.'], ['Hot, wet places', 'Some wooden wings failed in the Far East. Investigators blamed poor gluing and damp.']],
    crewTitle: 'The two crew', crew: [['Pilot', 'Sat on the left.'], ['Navigator and bomb aimer', 'Sat on the right, slightly behind, and moved into the clear nose to aim the bombs.']],
    bay: { x: 216, y: 23, w: 334, h: 74, wide: 100, doors: true, note: 'The bay sits under the wing, below the fuselage fuel tanks. Its exact length here is estimated.' },
    loads: [
      { name: 'One Cookie', text: 'A single 4,000 lb bomb. The doors were bulged outwards to fit it, which is the swelling under the belly in the drawing.', items: [['cookie', 28, 0]] },
      { name: 'Four 500 lb bombs', text: '2,000 lb in all, in two pairs. The original plan was for 250 lb bombs, until shorter tail fins let 500 lb ones fit.', items: [['lb500', 16, -21], ['lb500', 16, 21], ['lb500', 172, -21], ['lb500', 172, 21]] }],
    parts: {
      bombs: ['Bomb bay', 'Small, but with bulged doors it held one 4,000 lb Cookie. Turn on X-ray to see the bombs, and pick a different load further down the page.'],
      nose: ['Clear nose', 'The navigator crawled forward to here to aim the bombs. Fighter versions had guns here instead.'],
      cockpit: ['Cockpit', 'Two seats side by side, sealed and pressurised on this version for flying high.'],
      wing: ['Wing', 'One piece from tip to tip, made of spruce and birch plywood and covered in fabric.'],
      flap: ['Flaps', 'Fold down for more lift at take-off and landing.'],
      aileron: ['Ailerons', 'Hinged panels that roll the aircraft left or right.'],
      radiator: ['Radiators', 'Hidden in the front edge of the wing, beside the body, which caused less drag than hanging them outside.'],
      engine: ['Merlin engines', 'Two Rolls-Royce Merlins of about 1,710 hp each, with two-stage superchargers for power in thin air.'],
      exhaust: ['Exhausts', 'Short pipes on both sides of each engine.'],
      propeller: ['Propellers', 'Three blades, about 12 ft across.'],
      tail: ['Tail fin', 'One tall fin with the rudder behind it.'],
      tailplane: ['Tailplane', 'Keeps the nose level. The hinged part at the back makes the aircraft climb or dive.'],
      wood: ['Wooden shell', 'Thin birch plywood on both sides of light balsa wood. It was made in left and right halves, like a model kit, then glued together. Furniture makers built many of the parts.'],
      gear: ['Main wheels', 'Fold back into the engine housings.'],
      tailwheel: ['Tailwheel', 'Shown down with dashes. It folded away in flight.'], aerial: ['Radio aerial', 'A mast behind the cockpit.'],
      dinghy: ['Life raft', 'An inflatable dinghy packed behind the cockpit, for coming down in the sea.'],
      pilot: ['Pilot', 'Sat on the left.'],
      navigator: ['Navigator and bomb aimer', 'One person did both jobs, from a seat on the right set slightly behind the pilot’s.'],
      spar: ['Wing spars', 'Two long wooden beams running unbroken from wingtip to wingtip.'],
      fuel: ['Fuel tanks', 'In the wings and above the bomb bay.']
    }
  }
});
