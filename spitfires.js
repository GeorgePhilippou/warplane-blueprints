/* Spitfire Vb and IX. Both reuse the Mk I drawing in planes.js and change what really changed. */
const swapParts = (view, drop, add, at) => ({ ...view, shapes: [...view.shapes.filter(s => !drop(s)), ...add], at });
const mk1At = (view, less, more) => { const at = { ...view.at, ...more }; less.forEach(k => delete at[k]); return at; };
/* put shapes in front of the wing, so it hides their back ends */
const behindWing = (view, add) => { const i = view.shapes.findIndex(s => s[0] === 'o' && s[1] === 'wing'); return { ...view, shapes: [...view.shapes.slice(0, i), ...add, ...view.shapes.slice(i)] }; };
const cannonSide = ['o', 'guns', [[229, 414, 1], [345, 412, 1], [350, 409, 1], [470, 408, 1], [470, 428, 1], [350, 426, 1], [345, 422, 1], [229, 420, 1], [229, 414, 1]]];
const mirrorGlass = ['o', 'mirror', line([816, 164], [812, 149], [826, 147], [828, 160])];

/* ---------------- Spitfire Mk Vb ---------------- */
const vbSide = swapParts(behindWing(spitSide, [cannonSide]), s => s[1] === 'oil' || s[1] === 'guns' && s[0] !== 'o', [mirrorGlass,
  ['o', 'oil', [[468, 468, 1], [452, 480, 1], [452, 505, 1], [510, 511], [580, 502], [636, 483, 1]]]],
  mk1At(spitSide, [], { guns: [300, 417], mirror: [820, 154], oil: [540, 498] }));
const vbTop = swapParts(behindWing(spitTop, [['o', 'guns', [[201, 276, 1], [201, 228, 1], [203, 224, 1], [203, 165, 1], [207, 165, 1], [207, 224, 1], [209, 228, 1], [209, 276, 1]], 1]]),
  s => s[1] === 'guns' && s[0] !== 'o' || s[1] === 'ammo', [
    ['p', 'guns', box(195, 342, 20, 78), 1], ...[290, 382].map(l => ['p', 'guns', box(l - 9, 342, 18, 62), 1]),
    ...[[290, 280], [382, 291]].map(([l, y]) => ['d', 'guns', oval(l, y, 4, 4), 1]),
    ['p', 'ammo', oval(244, 374, 17, 24), 1],
    ['x', 'guns', box(200, 290, 10, 112), 1], ...[290, 382].map(l => ['x', 'guns', box(l - 4, 318, 8, 66), 1]),
    ['x', 'ammo', oval(238, 374, 15, 15), 1], ['x', 'ammo', box(310, 344, 60, 34), 1], ['x', 'ammo', box(320, 384, 50, 34), 1]],
  mk1At(spitTop, [], { guns: [205, 200], ammo: [-244, 372] }));
const vbFront = swapParts(spitFront, s => s[1] === 'guns' || s[1] === 'ammo' || s[1] === 'oil', [
  ['o', 'guns', oval(205, 63, 7, 7), 1], ['d', 'guns', oval(205, 63, 3.2, 3.2), 1], ...[[290, 53], [382, 43.5]].map(([x, y]) => ['d', 'guns', oval(x, y, 4, 4), 1]),
  ['o', 'oil', [[176, 76, 1], [175, 98], [152, 110], [130, 101], [127, 82, 1], [176, 76, 1]]], ['d', 'oil', oval(151, 92, 14, 12)],
  ['x', 'ammo', oval(240, 57, 15, 9), 1], ['x', 'ammo', box(310, 43, 60, 13), 1]],
  mk1At(spitFront, [], { guns: [205, 63], ammo: [-240, 57], oil: [151, 92] }));

/* ---------------- Spitfire F Mk IX ---------------- */
/* Everything ahead of the bulkhead (x = 560) is stretched, which moves the nose 35 cm forward. */
const nose = x => x < 560 ? 560 - (560 - x) * 1.22 : x, stretch = pts => pts.map(([x, y, c]) => [nose(x), y, c]);
const NINE = 35;
const nineSide = { ...spitSide, f: (x, y) => [(x - 47) * .48 + NINE, (y - 292) * .5], box: [-6, -166, 959, 332],
  shapes: behindWing({ shapes: spitSide.shapes.filter(s => !['propeller', 'exhaust', 'oil', 'radiator', 'guns'].includes(s[1])).map(s => ['engine', 'body', 'oiltank'].includes(s[1]) ? [s[0], s[1], stretch(s[2])] : s) }, [cannonSide]).shapes };
nineSide.shapes.unshift(['o', 'radiator', [[642, 474, 1], [642, 530, 1], [720, 537], [815, 529], [866, 514, 1], [888, 478, 1]]], ['o', 'intake', [[470, 466, 1], [464, 500, 1], [530, 505], [600, 497], [660, 480, 1]]]);
nineSide.shapes.push(
  ...[1, -1].map(s => ['o', 'propeller', [[-12, 60, 1], [-14, 120], [-15, 200], [-8, 300], [0, 328], [8, 300], [16, 200], [17, 120], [20, 50, 1]].map(([x, r, c]) => [56 + x, 292 - s * r, c])]),
  ['o', 'propeller', [[89, 230, 1], [45, 240], [5, 262], [-26, 292, 1], [5, 324], [45, 345], [89, 356, 1], [89, 230, 1]]],
  ...[0, 1, 2, 3, 4, 5].map(i => ['o', 'exhaust', [[152 + i * 43, 266, 1], [154 + i * 43, 281], [190 + i * 43, 288, 1], [190 + i * 43, 266, 1], [152 + i * 43, 266, 1]]]),
  mirrorGlass, ['x', 'engine', oval(545, 345, 13, 30)]);
nineSide.at = mk1At(spitSide, ['oil'], { propeller: [56, 80], engine: [400, 340], exhaust: [260, 276], guns: [300, 417], mirror: [820, 154], radiator: [760, 518], intake: [540, 492] });

const noseY = y => y < 330 ? 330 - (330 - y) * 1.143 : y;
const nineTop = { ...spitTop, f: (l, y) => [l, (y - 74) * .958 + NINE], box: [-562, -6, 1124, 959],
  shapes: vbTop.shapes.filter(s => !['propeller', 'exhaust', 'radiatorin', 'oilin', 'ammo'].includes(s[1]) && !(s[1] === 'guns' && s[0] !== 'o')).map(s => ['engine', 'body'].includes(s[1]) ? [s[0], s[1], s[2].map(([l, y, c]) => [l, y > 74 && y < 137.1 && s[1] === 'body' && l === 32 ? 95 : noseY(y), c]), s[3]] : s) };
nineTop.shapes.push(
  ['o', 'propeller', [[0, 37.5], [12, 48], [24, 70], [32, 95, 1], [0, 95, 1]], 1], ['o', 'propeller', [[27, 74, 1], [80, 68], [130, 71], [164, 79], [130, 86], [80, 87], [29, 84, 1]], 1],
  ...[0, 1, 2, 3, 4, 5].map(i => ['o', 'exhaust', [[37 + i, 128 + i * 21, 1], [48 + i, 131 + i * 21], [52 + i, 147 + i * 21, 1], [39 + i, 146 + i * 21, 1]], 1]),
  ['o', 'guns', [[232, 276, 1], [232, 260, 1], [238, 260, 1], [238, 276, 1]], 1],
  ['p', 'guns', box(195, 342, 50, 78), 1], ['p', 'ammo', [[222, 336], [236, 350], [237, 385], [224, 412], [211, 385], [211, 350], [222, 336]], 1],
  ...[318, 382].map(l => ['p', 'guns', box(l - 9, 342, 18, 62), 1]), ...[[318, 283], [382, 291]].map(([l, y]) => ['d', 'guns', oval(l, y, 4, 4), 1]),
  ['x', 'guns', box(200, 290, 10, 112), 1], ...[318, 382].map(l => ['x', 'guns', box(l - 4, 318, 8, 66), 1]),
  ['x', 'ammo', box(248, 346, 48, 40), 1], ['x', 'ammo', box(328, 344, 46, 34), 1], ['x', 'ammo', box(392, 344, 40, 34), 1],
  ['x', 'radiatorin', box(112, 418, 78, 74), 1]);
nineTop.at = mk1At(spitTop, ['oilin'], { propeller: [110, 78], engine: [20, 190], exhaust: [50, 198], guns: [205, 200], ammo: [-224, 372], radiatorin: [150, 455] });

const nineFront = { ...spitFront, box: [-562, -166, 1124, 361],
  shapes: spitFront.shapes.filter(s => !['propeller', 'guns', 'ammo', 'oil', 'radiator'].includes(s[1])) };
nineFront.shapes.unshift(['o', 'radiator', [[112, 82, 1], [112, 116, 1], [118, 120], [184, 113], [190, 106, 1], [190, 74, 1]], 1], ['d', 'radiator', line([119, 92], [184, 85], [184, 106], [119, 113], [119, 92]), 1], ['o', 'intake', [[0, 88, 1], [16, 87, 1], [15, 108], [0, 112, 1]], 1]);
nineFront.shapes.push(
  ['o', 'guns', oval(205, 63, 7, 7), 1], ['d', 'guns', oval(205, 63, 3.2, 3.2), 1], ['p', 'guns', oval(235, 60, 4, 4), 1], ...[[318, 50.5], [382, 43.5]].map(([x, y]) => ['d', 'guns', oval(x, y, 4, 4), 1]),
  ['c', 'propeller', Array.from({ length: 17 }, (_, i) => [164 * Math.sin(i * Math.PI / 8), -164 * Math.cos(i * Math.PI / 8)])],
  ...[45, 135, 225, 315].map(a => ['o', 'propeller', blade(0, 0, a, 24, 164, 11)]), ['o', 'propeller', oval(0, 0, 32, 32)], ['p', 'propeller', oval(0, 0, 8, 8)],
  ['x', 'ammo', box(248, 50, 48, 13), 1], ['x', 'ammo', box(328, 42, 46, 12), 1]);
nineFront.at = mk1At(spitFront, ['oil'], { propeller: [-80, -80], guns: [205, 63], ammo: [-272, 56], radiator: [-150, 102], intake: [6, 102] });

const V_GUNS = ['Cannon', 'Cannon', 'Machine gun', 'Machine gun', 'Machine gun', 'Machine gun'], SP = PLANES.spitfire.parts;
Object.assign(PLANES, {
  spitfire5: {
    name: 'Supermarine Spitfire', short: 'Spitfire V', family: 'marks', mark: 'Mk Vb, 1941 to 1942',
    line: 'A quick upgrade: a stronger engine and cannon in an early Spitfire body. It held its own against the Bf 109, then met the Fw 190.',
    dims: PLANES.spitfire.dims, views: { side: vbSide, top: vbTop, front: vbFront },
    guns: { n: 6, belts: [60, 60, 350, 350, 350, 350], rates: [600, 600, 1150, 1150, 1150, 1150], names: V_GUNS, lead: 'Two 20 mm cannon and four machine guns. Each cannon had a drum of only 60 shells, about six seconds.' },
    stats: { speed: 371, climb: 3250, ceiling: 36400, loaded: 6525, area: 242, fuel: 85, power: 1470, rounds: 1520, fire: 6, track: 5.7 },
    good: [['Turning', 'RAF trials found it could out-turn the Fw 190 quite easily. That was its one clear advantage.'], ['Hitting harder', 'Two cannon with explosive shells replaced four of the Mk I’s machine guns.'], ['Quick to build', 'It used the existing Spitfire body, so it could reach squadrons early in 1941.'], ['Better controls', 'Metal ailerons replaced the fabric ones, so it rolled much more easily at high speed.']],
    bad: [['Meeting an Fw 190', 'The Fw 190 was faster by 20 to 35 mph at most heights, climbed better and rolled faster.'], ['Little cannon ammunition', 'Just 60 shells for each cannon.'], ['Short range', 'It carried the same 85 gallons as the Mk I, so it could only reach the near side of occupied Europe.']],
    parts: { ...SP,
      engine: ['Merlin 45 engine', 'Up to 1,470 hp, about 440 more than the Mk I’s normal figure. A better carburettor also reduced the cut-out when the nose was pushed down.'],
      propeller: ['Propeller', 'Three blades that adjust their own angle to keep the engine at a steady speed.'],
      exhaust: ['Exhausts', 'Three on each side, flattened like a fishtail for a little more push.'],
      guns: ['Guns', 'A 20 mm Hispano cannon in each wing, with its long barrel sticking out in front, and two .303 inch machine guns further out.'],
      ammo: ['Ammunition', 'Each cannon has a 60-round drum, too fat for the thin wing, so there is a bulge over it. Each machine gun has 350 rounds.'],
      aileron: ['Ailerons', 'These roll the aircraft. Metal ones came in during 1941 and were much lighter to use at high speed than the old fabric ones.'],
      mirror: ['Mirror', 'So the pilot could see who was behind.'],
      oil: ['Oil cooler', 'Bigger and rounder than the Mk I’s, because the stronger engine ran hotter.'], oilin: ['Oil cooler below', 'Bigger and rounder than the Mk I’s, because the stronger engine ran hotter.'],
      radiator: ['Radiator', 'Still under the right wing only.'], radiatorin: ['Radiator below', 'Still under the right wing only.'],
      armour: ['Armour', 'Steel plate behind the seat and head, with bulletproof glass in front.'], tailwheel: ['Tailwheel', 'Fixed down.'], cockpit: ['Canopy', 'The bulged sliding hood, with thick armoured glass in the windscreen.'] }
  },
  spitfire9: {
    name: 'Supermarine Spitfire', short: 'Spitfire IX', family: 'marks', mark: 'F Mk IX, summer 1942',
    line: 'The answer to the Fw 190. It was meant as a stopgap, but was good enough to stay in service to the end of the war.',
    dims: { span: ['36 ft 10 in', '11.23 m', 1123], length: ['31 ft 1 in', '9.47 m', 947] }, views: { side: nineSide, top: nineTop, front: nineFront },
    guns: { n: 6, belts: [120, 120, 350, 350, 350, 350], rates: [600, 600, 1150, 1150, 1150, 1150], names: V_GUNS, lead: 'The same guns as the Mk V, but each cannon now had a belt of 120 shells, twice as many.' },
    stats: { speed: 403, climb: 3860, ceiling: 43400, range: 430, loaded: 7480, area: 242, fuel: 85, power: 1565, rounds: 1640, fire: 12, track: 5.7 },
    good: [['High up', 'A two-stage supercharger kept the engine strong in thin air. It reached its top speed at 27,400 ft, far above where the Fw 190 was at its best.'], ['Climbing', 'It reached 20,000 ft in 5.6 minutes in an RAF test.'], ['Turning', 'Still tighter than the Fw 190.'], ['Looking harmless', 'From a distance it looked like a Mk V, so German pilots could not tell which they were facing.']],
    bad: [['Rolling', 'The Fw 190 could still roll away into a dive before the Spitfire could follow.'], ['Short range', 'About 430 miles on the same 85 gallons of fuel, too little to escort bombers deep into Germany.'], ['Narrow undercarriage', 'Heavier than the Mk I, on wheels still under 6 ft apart.']],
    parts: { ...SP,
      engine: ['Merlin 61 engine', 'About 1,565 hp. Two superchargers in a row squeeze the thin air high up, with a cooler after them. It made the nose longer.'],
      propeller: ['Propeller', 'Four blades instead of three, 10 ft 9 in across, to use the extra power.'],
      exhaust: ['Exhausts', 'Six on each side, one for each cylinder. The Mk V had three, so this is a good way to tell them apart.'],
      intake: ['Air intake', 'Feeds air to the engine. Shorter and wider than on earlier marks.'],
      guns: ['Guns', 'A 20 mm Hispano cannon in each wing and two .303 inch machine guns further out. The short stub beside each cannon is an empty place for another.'],
      ammo: ['Ammunition', '120 shells for each cannon, on belts instead of drums, and 350 rounds for each machine gun. The bulge covers the belt feed.'],
      aileron: ['Ailerons', 'Metal panels that roll the aircraft. Lighter to use than the Mk I’s fabric ones, but still no match for the Fw 190.'],
      mirror: ['Mirror', 'So the pilot could see who was behind.'],
      radiator: ['Radiators', 'One under each wing now, so it no longer looks lopsided. They cool the engine, the oil and the supercharged air.'], radiatorin: ['Radiators below', 'One under each wing now. They cool the engine, the oil and the supercharged air.'],
      armour: ['Armour', 'Steel plate behind the seat and head, with bulletproof glass in front.'], tailwheel: ['Tailwheel', 'Fixed down on this version.'], cockpit: ['Canopy', 'The bulged sliding hood, with thick armoured glass inside the windscreen.'] }
  }
});
