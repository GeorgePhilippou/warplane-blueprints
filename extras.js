/* The other two Top Gun: Maverick aircraft: a real P-51D Mustang and the
   fictional Darkstar. Same drawing format as planes.js. */

/* ---------------- P-51D Mustang ---------------- */
const stangSide = {
  f: (x, y) => [(x - 106) * 1.197, (y - 280) * 1.197],
  box: [-8, -182, 1000, 330],
  shapes: [
    ['p', 'body', line([520, 205], [833, 147])],
    ['o', 'body', line([660, 236], [663, 191], [665, 191], [668, 236])],
    ['o', 'scoop', [[458, 335, 1], [458, 346], [437, 349, 1], [434, 358], [442, 368], [462, 372], [505, 372], [560, 364], [620, 346], [650, 330], [672, 321], [704, 318, 1]]],
    ['o', 'tailwheel', line([755, 312], [759, 328], [764, 328], [766, 310])],
    ['d', 'tailwheel', oval(763, 332, 12, 12)],
    ['o', 'body', [[165, 248, 1], [200, 242], [280, 236], [383, 230, 1], [425, 251], [500, 246], [580, 229, 1], [650, 232], [710, 233], [750, 229], [790, 225], [805, 217], [818, 190], [833, 148], [842, 137], [862, 133], [900, 135, 1], [915, 200], [925, 250], [927, 264], [921, 278], [904, 286], [875, 292], [785, 310], [700, 320], [600, 330], [460, 341], [320, 343], [240, 336], [190, 328], [172, 318, 1], [168, 306], [164, 305, 1], [165, 248, 1]]],
    ['o', 'propeller', [[164, 248, 1], [140, 253], [118, 264], [106, 279], [118, 292], [140, 303], [164, 307, 1]]],
    ['o', 'propeller', [[145, 258, 1], [144, 235], [143, 190], [145, 167], [149, 161], [154, 167], [156, 190], [154, 235], [154, 258, 1]]],
    ['o', 'propeller', [[145, 302, 1], [144, 325], [143, 370], [145, 394], [149, 400], [154, 394], [156, 370], [154, 325], [154, 302, 1]]],
    ['p', 'body', line([172, 285], [370, 288])],
    ['p', 'body', line([200, 242], [200, 330])],
    ['p', 'body', line([300, 235], [300, 342])],
    ['p', 'body', line([372, 231], [372, 290])],
    ['p', 'body', line([580, 230], [580, 332])],
    ['p', 'body', line([690, 233], [690, 320])],
    ['p', 'body', line([760, 228], [760, 314])],
    ['o', 'exhaust', [[196, 266, 1], [275, 263, 1], [277, 272, 1], [198, 276, 1], [196, 266, 1]]],
    ...[210, 223, 236, 249, 262].map(x => ['p', 'exhaust', line([x, 266], [x + 1, 275])]),
    ['g', 'cockpit', [[383, 230, 1], [420, 207, 1], [425, 251, 1], [408, 252], [391, 243], [383, 230, 1]]],
    ['g', 'cockpit', [[420, 207, 1], [440, 203], [470, 202], [512, 206], [580, 229, 1], [540, 238], [480, 247], [425, 251, 1], [420, 207, 1]]],
    ['p', 'cockpit', line([426, 242], [500, 238], [566, 227])],
    ['p', 'tail', line([875, 134], [875, 292])],
    ['p', 'tail', line([896, 158], [907, 208], [916, 208])],
    ['p', 'tail', line([806, 220], [875, 230])],
    ['o', 'tail', [[768, 251, 1], [774, 247], [800, 246], [840, 249], [866, 254, 1], [835, 258], [795, 258], [773, 255], [768, 251, 1]]],
    ['o', 'wing', [[318, 341, 1], [319, 333], [352, 308], [390, 280], [405, 274], [425, 271], [450, 273], [482, 284], [552, 333, 1], [500, 338], [400, 342], [318, 341, 1]]],
    ['p', 'flap', line([463, 288], [478, 308], [500, 338])],
    ['p', 'flap', line([478, 309], [517, 308])],
    ['p', 'guns', [[361, 303, 1], [368, 305], [378, 297], [379, 288, 1]]],
    ['x', 'engine', [[182, 252, 1], [330, 246, 1], [352, 252, 1], [352, 300, 1], [320, 316, 1], [215, 312, 1], [182, 290, 1], [182, 252, 1]]],
    ...[0, 1, 2, 3, 4, 5].map(i => ['x', 'engine', box(198 + i * 21, 256, 15, 24)]),
    ['x', 'pilot', oval(470, 221, 9, 11)],
    ['x', 'pilot', [[466, 232, 1], [456, 248], [458, 284, 1], [432, 288], [408, 308, 1], [416, 314, 1], [440, 300], [476, 301, 1], [482, 256], [475, 232, 1]]],
    ['x', 'pilot', line([482, 216], [488, 216], [494, 304], [486, 304], [482, 216])],
    ['x', 'fuel', [[508, 252, 1], [566, 242, 1], [568, 300, 1], [508, 306, 1], [508, 252, 1]]],
    ['x', 'fuel', line([402, 316], [470, 316], [478, 334], [396, 336], [402, 316])],
    ['x', 'radiator', line([558, 330], [600, 322], [604, 346], [566, 358], [558, 330])],
    ['x', 'gear', oval(368, 322, 19, 15)]
  ],
  at: { propeller: [149, 190], exhaust: [236, 269], cockpit: [470, 215], wing: [430, 300], guns: [370, 300], flap: [495, 318], scoop: [470, 362], body: [630, 280], tail: [850, 190], tailwheel: [763, 332], engine: [260, 290], pilot: [468, 265], fuel: [538, 280], radiator: [582, 340], gear: [368, 322] }
};

const stangTop = {
  f: (l, x) => [l * 1.187, (x - 822) * 1.187],
  box: [-568, -8, 1136, 1000],
  shapes: [
    ['o', 'tail', [[14, 1484, 1], [23, 1492], [40, 1497], [155, 1518], [166, 1523], [170, 1534], [168, 1552], [163, 1580], [155, 1586], [6, 1602, 1]], 1],
    ['p', 'tail', line([10, 1560], [168, 1560]), 1],
    ['o', 'wing', [[36, 1036, 1], [45, 1042], [60, 1049], [114, 1058], [250, 1067], [445, 1079], [460, 1083], [471, 1094], [475, 1110], [472, 1140], [459, 1189, 1], [280, 1222], [90, 1258], [52, 1267], [38, 1278], [30, 1296, 1]], 1],
    ['p', 'wing', line([412, 1077], [412, 1178]), 1],
    ['p', 'wing', line([42, 1135], [452, 1118]), 1],
    ['p', 'flap', line([43, 1222], [281, 1192], [285, 1221]), 1],
    ['p', 'aileron', line([283, 1196], [455, 1172], [459, 1189]), 1],
    ['p', 'aileron', line([300, 1207], [377, 1199], [379, 1205]), 1],
    ...[174, 190, 205].map(l => ['d', 'guns', box(l - 1.5, 1052, 3, 12), 1]),
    ['p', 'guns', box(168, 1100, 82, 24), 1],
    ['o', 'exhaust', line([32, 922], [44, 928], [44, 996], [36, 1000]), 1],
    ['o', 'propeller', [[18, 866, 1], [22, 858], [60, 855], [108, 857], [123, 862], [108, 868], [60, 869], [18, 867, 1]], 1],
    ['o', 'body', [[0, 878, 1], [30, 878, 1], [34, 920], [39, 1000], [41, 1050], [41, 1100], [39, 1200], [34, 1300], [27, 1400], [18, 1490], [11, 1560], [8, 1600], [0, 1650, 1]], 1],
    ['o', 'propeller', [[0, 822], [9, 826], [18, 840], [25, 856], [30, 878, 1], [0, 878, 1]], 1],
    ['p', 'body', line([0, 1100], [41, 1100]), 1],
    ['p', 'body', line([0, 1400], [27, 1400]), 1],
    ['g', 'cockpit', [[0, 1109, 1], [20, 1109, 1], [31, 1116], [33, 1140, 1], [0, 1138, 1]], 1],
    ['g', 'cockpit', [[0, 1140, 1], [32, 1142, 1], [33, 1180], [28, 1240], [15, 1286], [0, 1312, 1]], 1],
    ['o', 'tail', [[0, 1520, 1], [4, 1545], [5, 1590], [0, 1650, 1]], 1],
    ['x', 'engine', [[0, 892, 1], [22, 896, 1], [24, 1040, 1], [0, 1050, 1]], 1],
    ...[0, 1, 2, 3, 4, 5].map(i => ['x', 'engine', box(6, 902 + i * 21, 13, 15), 1]),
    ['x', 'fuel', line([46, 1080], [150, 1086], [150, 1128], [46, 1134], [46, 1080]), 1],
    ['x', 'fuel', line([0, 1232], [24, 1232], [21, 1290], [0, 1290]), 1],
    ['x', 'pilot', oval(0, 1190, 8, 9)],
    ['x', 'pilot', [[0, 1180, 1], [16, 1184], [19, 1196], [0, 1200, 1]], 1],
    ['x', 'radiator', line([0, 1325], [20, 1325], [18, 1372], [0, 1372]), 1],
    ['x', 'gear', oval(27, 1086, 21, 23), 1]
  ],
  at: { propeller: [70, 862], exhaust: [-40, 965], cockpit: [0, 1200], wing: [-330, 1130], guns: [190, 1060], aileron: [380, 1185], flap: [-170, 1220], tail: [110, 1540], body: [0, 1440], engine: [0, 960], fuel: [110, 1105], pilot: [0, 1190], radiator: [0, 1350], gear: [-27, 1086] }
};

const stangFront = {
  f: (l, y) => [l * 1.19, (y - 986) * 1.19],
  box: [-568, -182, 1136, 378],
  shapes: [
    ['c', 'propeller', oval(0, 986, 138, 138)],
    ['o', 'tail', line([-5, 912], [-3, 842], [0, 837], [3, 842], [5, 912])],
    ['o', 'tail', [[34, 950, 1], [100, 951], [160, 953], [165, 956], [160, 960], [34, 963, 1]], 1],
    ['o', 'gear', line([148, 1034], [149, 1084], [153, 1084], [153, 1033]), 1],
    ['d', 'gear', [[141, 1095], [146, 1084], [157, 1084], [162, 1095], [162, 1136], [157, 1146], [146, 1146], [141, 1136], [141, 1095]], 1],
    ['o', 'wing', [[34, 1012, 1], [60, 1011, 1], [465, 983, 1], [473, 985], [474, 990], [468, 995, 1], [60, 1043, 1], [30, 1050, 1]], 1],
    ...[174, 190, 205].map(l => ['d', 'guns', oval(l, 1013, 4, 4), 1]),
    ['o', 'scoop', [[36, 1046, 1], [33, 1062], [22, 1075], [0, 1079, 1]], 1],
    ['d', 'scoop', [[0, 1058, 1], [18, 1059], [23, 1064], [17, 1070], [0, 1071, 1]], 1],
    ['o', 'body', [[0, 940], [24, 944], [36, 966], [39, 990], [38, 1020], [30, 1044], [0, 1052, 1]], 1],
    ['g', 'cockpit', [[0, 912], [13, 916], [23, 930], [28, 946, 1], [0, 954, 1]], 1],
    ['p', 'cockpit', line([0, 922], [10, 923], [16, 940], [0, 942]), 1],
    ['o', 'propeller', [[24, 974, 1], [88, 912], [102, 895], [97, 887], [82, 893], [42, 932], [12, 960, 1]], 1],
    ['o', 'propeller', [[24, 998, 1], [88, 1060], [102, 1077], [97, 1085], [82, 1079], [42, 1040], [12, 1012, 1]], 1],
    ['o', 'propeller', oval(0, 986, 30, 30)],
    ['x', 'fuel', line([50, 1018], [148, 1011], [148, 1026], [50, 1038], [50, 1018]), 1]
  ],
  at: { propeller: [-85, 905], cockpit: [6, 922], tail: [140, 956], wing: [-330, 1004], guns: [190, 1013], scoop: [0, 1064], gear: [-152, 1115], fuel: [100, 1024], body: [36, 1030] }
};

/* ---------------- Darkstar (fictional) ---------------- */
const starSide = {
  f: (x, y) => [(x - 52) * 1.6315, (y - 410) * 1.6315],
  box: [-8, -150, 2150, 300],
  shapes: [
    ['o', 'tail', line([1010, 388], [1185, 338], [1282, 338], [1324, 434], [1130, 430])],
    ['p', 'tail', line([1040, 392], [1200, 346], [1256, 346], [1275, 390], [1262, 428])],
    ['o', 'intake', [[622, 405, 1], [752, 455, 1], [850, 471], [1000, 485], [1150, 494], [1285, 498, 1], [1300, 478, 1], [1342, 452, 1], [1100, 415, 1], [622, 405, 1]]],
    ['p', 'intake', line([830, 440], [890, 445], [886, 465], [830, 459], [830, 440])],
    ['p', 'intake', line([1038, 460], [1036, 487])],
    ['d', 'intake', line([682, 412], [776, 436], [752, 453], [764, 437], [682, 412])],
    ['o', 'body', [[52, 365, 1], [200, 343], [300, 331], [350, 325], [405, 322], [480, 325], [590, 333], [700, 345], [800, 357], [880, 366], [1000, 379], [1120, 400], [1200, 420, 1], [900, 422], [640, 407], [400, 397], [200, 381], [52, 365, 1]]],
    ['p', 'body', [[52, 365, 1], [250, 372], [480, 383], [655, 397, 1]]],
    ['p', 'body', line([404, 322], [488, 383], [655, 397], [730, 380], [850, 385])],
    ['p', 'body', line([480, 326], [482, 337], [584, 343], [584, 333])],
    ['o', 'engine', [[780, 398, 1], [840, 387], [900, 383], [1000, 385], [1060, 391], [1105, 408], [1130, 432, 1], [900, 422, 1], [780, 398, 1]]],
    ['o', 'wing', [[845, 412, 1], [960, 422], [1080, 428, 1], [1290, 435, 1], [1360, 456, 1], [1250, 473, 1], [1060, 460, 1], [845, 412, 1]]],
    ['p', 'wing', line([905, 424], [1068, 453], [1245, 465], [1330, 452])],
    ['g', 'cockpit', line([297, 342], [312, 336], [360, 334], [358, 341], [342, 346], [312, 348], [297, 342])],
    ['x', 'pilot', oval(352, 339, 6, 7)],
    ['x', 'pilot', [[348, 346, 1], [342, 356], [343, 376, 1], [325, 376], [306, 386, 1], [312, 389, 1], [330, 383], [354, 384, 1], [359, 362], [355, 346, 1]]],
    ['x', 'pilot', line([360, 336], [365, 336], [370, 387], [364, 387], [360, 336])],
    ['x', 'fuel', [[430, 332, 1], [600, 342, 1], [780, 364, 1], [780, 388, 1], [600, 398, 1], [430, 388, 1], [430, 332, 1]]],
    ['x', 'turbo', [[845, 393, 1], [950, 392], [1090, 402, 1], [1100, 430, 1], [950, 428], [845, 412, 1], [845, 393, 1]]],
    ...[870, 890, 910].map(x => ['x', 'turbo', line([x, 393], [x, 420])]),
    ['x', 'scram', [[690, 416, 1], [860, 440, 1], [1040, 446, 1], [1285, 476, 1], [1282, 492, 1], [1040, 480, 1], [860, 466, 1], [760, 450, 1], [690, 416, 1]]],
    ['x', 'gear', oval(486, 392, 9, 9)],
    ['x', 'gear', oval(905, 462, 14, 14)]
  ],
  at: { cockpit: [330, 341], body: [640, 365], intake: [752, 440], engine: [960, 403], wing: [1160, 455], tail: [1210, 385], pilot: [350, 366], fuel: [600, 370], turbo: [980, 412], scram: [1100, 470], gear: [905, 462] }
};

const starTop = {
  f: (l, x) => [l * 1.933, (x - 180) * 1.933],
  box: [-510, -8, 1020, 2150],
  shapes: [
    ['o', 'body', line([0, 180], [127, 680], [139, 825], [262, 1000], [262, 1160], [51, 1264], [0, 1284]), 1],
    ['p', 'wing', line([147, 908], [235, 1016], [235, 1112], [147, 1150], [147, 908]), 1],
    ['p', 'wing', line([247, 1138], [219, 1156], [200, 1138], [137, 1168], [137, 1222]), 1],
    ['p', 'body', [[0, 474], [18, 490], [34, 520], [78, 545, 1], [110, 682, 1], [48, 746, 1], [48, 868, 1]], 1],
    ['p', 'body', line([90, 640], [100, 680], [60, 718], [60, 640], [90, 640]), 1],
    ['p', 'body', line([0, 536], [16, 536], [16, 624], [0, 624]), 1],
    ['p', 'body', line([0, 990], [16, 990], [51, 1144], [51, 1226], [0, 1226]), 1],
    ['o', 'engine', [[88, 772, 1], [120, 820], [142, 880], [155, 960], [156, 1060], [142, 1140], [112, 1210, 1], [60, 1210, 1], [50, 1100], [52, 980], [60, 880], [88, 772, 1]], 1],
    ['p', 'engine', line([56, 868], [139, 868]), 1],
    ['o', 'tail', line([90, 1000], [97, 1196], [88, 1222], [80, 1196], [90, 1000]), 1],
    ['g', 'cockpit', line([13, 387], [23, 396], [25, 434], [17, 440], [13, 387]), 1],
    ['c', 'intake', line([128, 672], [122, 790], [58, 772], [66, 672]), 1],
    ['x', 'pilot', oval(0, 430, 5, 6)],
    ['x', 'pilot', [[0, 424, 1], [11, 427], [13, 436], [0, 439, 1]], 1],
    ['x', 'fuel', line([0, 500], [22, 500], [38, 700], [38, 850], [0, 850]), 1],
    ['x', 'turbo', [[78, 838, 1], [126, 838, 1], [132, 940], [116, 1080, 1], [80, 1080, 1], [70, 940], [78, 838, 1]], 1],
    ...[858, 876, 896].map(y => ['x', 'turbo', line([74, y], [129, y]), 1]),
    ['x', 'scram', line([66, 1086], [128, 1086], [120, 1206], [62, 1206], [66, 1086]), 1],
    ['x', 'gear', oval(150, 890, 7, 12), 1]
  ],
  at: { cockpit: [19, 412], body: [0, 640], intake: [-96, 740], engine: [-105, 960], wing: [195, 1050], tail: [89, 1130], pilot: [0, 430], fuel: [0, 680], turbo: [-100, 960], scram: [94, 1150], gear: [150, 890] }
};

const starFront = {
  f: (l, y) => [l * .823, (y - 270) * .823],
  box: [-510, -172, 1020, 384],
  shapes: [
    ['o', 'tail', line([181, 190], [166, 66], [176, 66], [208, 190]), 1],
    ['o', 'gear', line([330, 380], [348, 470], [354, 468], [342, 376]), 1],
    ['d', 'gear', [[348, 452], [353, 444], [367, 444], [372, 452], [372, 512], [367, 520], [353, 520], [348, 512], [348, 452]], 1],
    ['o', 'gear', line([-4, 420], [-4, 490], [4, 490], [4, 420])],
    ['d', 'gear', [[7, 474], [10, 470], [18, 470], [21, 474], [21, 516], [18, 520], [10, 520], [7, 516], [7, 474]], 1],
    ['o', 'wing', [[320, 246, 1], [500, 253], [585, 261], [615, 272, 1], [520, 267], [370, 273, 1], [320, 273, 1]], 1],
    ['o', 'engine', [[110, 232, 1], [148, 204], [178, 187], [215, 181], [258, 183], [290, 200], [318, 234], [345, 247, 1], [345, 280, 1], [110, 280, 1]], 1],
    ['o', 'intake', line([380, 288], [350, 376], [183, 402], [168, 372]), 1],
    ['d', 'intake', line([336, 318], [334, 370], [192, 392], [190, 376], [336, 306]), 1],
    ['o', 'body', [[0, 157], [28, 160], [54, 176], [82, 206], [112, 230], [180, 242], [280, 262], [380, 287, 1], [180, 376], [0, 432, 1]], 1],
    ['p', 'body', line([0, 157], [0, 432])],
    ['g', 'cockpit', line([36, 222], [52, 214], [78, 242], [80, 274], [60, 268], [36, 246], [36, 222]), 1],
    ['x', 'turbo', oval(232, 238, 40, 40), 1],
    ['x', 'turbo', oval(232, 238, 12, 12), 1],
    ['x', 'scram', line([336, 318], [334, 370], [192, 392], [190, 376], [336, 318]), 1]
  ],
  at: { cockpit: [58, 242], body: [-20, 340], intake: [-270, 366], engine: [-240, 200], wing: [470, 260], tail: [180, 110], gear: [-360, 482], turbo: [232, 238], scram: [-270, 366] }
};

Object.assign(PLANES.superhornet.stats, { mach: 1.8, long: 60.1, wide: 44.7 });
Object.assign(PLANES, {
  mustang: {
    name: 'P-51D Mustang', short: 'Mustang', family: 'prop',
    mark: 'American long-range fighter, 1944',
    line: 'The plane Maverick keeps in his hangar. It could escort bombers all the way to Berlin and back, and still fight when it got there.',
    dims: { span: ['37 ft 0 in', '11.28 m', 1128], length: ['32 ft 3 in', '9.83 m', 983] },
    guns: { each: 380, n: 6, belts: [270, 270, 380, 380, 270, 270], rate: 800, lead: 'Six heavy machine guns. The inner pair hold 380 rounds each and the other four hold 270, so watch which ones run dry first.' },
    views: { side: stangSide, top: stangTop, front: stangFront },
    stats: { speed: 440, climb: 3200, ceiling: 41900, range: 1650, loaded: 9200, area: 235, fuel: 224, power: 1490, rounds: 1840, fire: 28.5, track: 11.8 },
    good: [
      ['Range', 'About 1,650 miles with drop tanks. Most other fighters had to turn back long before Berlin.'],
      ['Speed at height', 'About 440 mph. A Rolls-Royce Merlin design, built in America by Packard, kept its power high up where the bombers flew.'],
      ['The view', 'The clear bubble canopy lets the pilot see all the way round, including behind.'],
      ['Easy landings', 'The wheels are nearly 12 ft apart, twice as wide as a Spitfire’s, so it is far steadier on the ground.']
    ],
    bad: [
      ['Easily stopped by one hit', 'The engine needs its coolant. A single bullet in the radiator or its pipes could bring it down.'],
      ['Awkward when full', 'With the tank behind the pilot full, the balance was poor and hard turns were dangerous until some fuel was used.'],
      ['Climbing', 'It was heavier than a Spitfire of the same year and did not climb as well.']
    ],
    parts: {
      propeller: ['Propeller', 'Four blades, 11 ft 2 in across. The blades change angle automatically to keep the engine at the right speed.'],
      engine: ['Packard Merlin engine', 'A V-1650-7: the Rolls-Royce Merlin built under licence in America. Twelve cylinders and about 1,490 hp. The Spitfire’s engine is its older cousin.'],
      exhaust: ['Exhausts', 'Six short pipes each side. They point backwards, so the gas gives a little extra push.'],
      cockpit: ['Bubble canopy', 'One clear piece that slides back. Earlier Mustangs had a framed hood and a high spine that blocked the view behind.'],
      pilot: ['Pilot', 'Sits with armour plate behind the seat. In the film, Maverick takes Penny flying in the space behind.'],
      wing: ['Low-drag wing', 'Shaped so the air stays smooth over more of its surface than on older wings. This helped its speed and range.'],
      guns: ['Browning .50 guns', 'Three in each wing, with 1,840 rounds in total. Each bullet is far heavier than the .303 rounds of the 1940 Spitfire.'],
      aileron: ['Ailerons', 'One goes up as the other goes down, which rolls the aircraft.'],
      flap: ['Flaps', 'Lowered for landing to give more lift at low speed.'],
      scoop: ['Belly scoop', 'Feeds cooling air to the radiator. It is the quickest way to recognise a Mustang.'],
      radiator: ['Radiator', 'Cools the engine. The heated air leaves through a narrowing gap at the back, which cancels out some of the scoop’s drag.'],
      fuel: ['Fuel tanks', 'One tank in each wing and another behind the pilot, about 224 gallons in all. Drop tanks under the wings added more.'],
      tail: ['Tail', 'The square tips match the wings. A small extra fin in front was added to many aircraft to keep them steadier.'],
      tailwheel: ['Tail wheel', 'Folds away in flight and can be steered on the ground.'],
      gear: ['Main wheels', 'Fold inwards into the wing, just in front of the pilot’s feet.'],
      body: ['Body', 'Thin aluminium skin over a light frame, built in sections that were quick to join in the factory.']
    }
  },
  darkstar: {
    name: 'Darkstar', short: 'Darkstar', family: 'star', fictional: true,
    mark: 'Made up for Top Gun: Maverick (2022). No aircraft like it is known to have flown',
    line: 'The secret test jet from the opening scene. Maverick takes it to Mach 10, cannot resist going a little faster, and it breaks apart.',
    dims: { span: ['About 33 ft', '10 m, estimated', 1013], length: ['About 70 ft', '21 m', 2134] },
    views: { side: starSide, top: starTop, front: starFront },
    stats: { mach: 10, long: 70, wide: 33, crew: 1 },
    table: [['Wingspan', 'About 33 ft, estimated'], ['Length of the film model', 'About 70 ft'], ['Top speed in the story', 'Mach 10, about 6,600 mph'], ['Crew', '1'], ['Guns', 'None'], ['Weight, range and fuel', 'Never given']],
    good: [
      ['Speed', 'At Mach 10, London to New York would take about half an hour.'],
      ['Height', 'It flies near the edge of space, where the thin air causes less drag and heating.'],
      ['Two kinds of engine', 'One pair gets it off the runway. The other takes over at speeds where normal jets stop working.']
    ],
    bad: [
      ['Heat', 'Air hitting it at Mach 10 would heat the skin beyond what ordinary metals can stand. In the film, this is what destroys it.'],
      ['The view', 'The pilot has only small side windows. There is no window at the front.'],
      ['Being useful', 'It is a test aircraft with no weapons, built to prove one number.']
    ],
    real: [
      ['Real: the model', 'A full-size model about 70 ft long was built and filmed at China Lake in California. It had a detailed cockpit but could not fly.'],
      ['Real: the designers', 'Engineers from Lockheed Martin’s Skunk Works, who made the SR-71 Blackbird, helped the film-makers. The film’s design went through 47 versions.'],
      ['Real: the engine idea', 'Scramjets exist. In 2004 a rocket carried NASA’s small X-43A, with no pilot, to about Mach 9.6, where its scramjet ran for around 10 seconds.'],
      ['Made up: the flight', 'No piloted jet has come close to Mach 10. The SR-71 managed a little over Mach 3.']
    ],
    parts: {
      cockpit: ['Side windows', 'The only view out. A windscreen at the front would be too hot and would spoil the sharp nose.'],
      pilot: ['Pilot', 'Wears a pressure suit like an astronaut’s, because the air is far too thin to breathe.'],
      body: ['Long, sharp body', 'A flat, pointed shape makes a thinner shock wave and gives lift by itself. The SR-71 had similar sharp edges.'],
      intake: ['Air intakes', 'Two slanted boxes underneath. The long nose squeezes the air before it even gets to them.'],
      engine: ['Engine humps', 'Make room for the ordinary jet engines on top.'],
      turbo: ['Turbojets', 'Normal jet engines for take-off and climbing. Their position here is a guess.'],
      scram: ['Scramjets', 'They burn fuel in air that is still moving faster than sound, and have no spinning blades. They only work once the aircraft is already very fast.'],
      wing: ['Small wings', 'Short and swept back. At this speed, bigger wings would only add drag and heat.'],
      tail: ['Tilted fins', 'Two fins that lean inwards, much like the Blackbird’s.'],
      fuel: ['Fuel', 'Probably most of the body, but this is a guess. The film never shows the inside.'],
      gear: ['Undercarriage', 'The real film model stood on these wheels and was towed around the airfield.']
    }
  }
});
