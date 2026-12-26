# Warplane blueprints

Live at https://georgephilippou.github.io/warplane-blueprints/

Interactive blueprints: three flat views and a 3D model of each aircraft. RAF: Spitfire Mk I, Hurricane Mk I, Lancaster B I, Mosquito B XVI. Later Spitfires: Vb, IX. German rivals: Bf 109 E-3, Fw 190 A-3. Top Gun: F/A-18E Super Hornet, F-14A Tomcat, P-51D Mustang and the fictional Darkstar. Open `index.html`; there is no build step.

- `planes.js`, `jets.js`, `extras.js`, `bombers.js`, `german.js`, `spitfires.js`: drawings (points per view, converted to centimetres) and all facts
- `detail.js`: panels, rivets and fittings for the Spitfire; must load before `spitfires.js`, which builds the Mk V and IX from it
- `app.js`: zoom, curves, labels, X-ray, firing demo, bomb bay, compare
- `style.css`, `index.html`

- `ink.js`: line work traced from scale drawings, in tenths of a centimetre (`INK[plane][view]`); generated, do not edit by hand
- `traced.js`: joins that line work to the hand drawings, which stay underneath as tap areas and X-ray parts, and moves labels to suit; must load after `ink.js`
- `jetdetail.js`: extra panel lines for the Super Hornet and Tomcat tops and fronts, and Darkstar
- `three.js`: Three.js r160 (MIT), wrapped as a plain script; loaded only when 3D is first pressed
- `solid.js`: 3D viewer (`SOLID`): builds solids from the flat outlines, lays the line work over them, draws edges, X-ray and markers
- `models.js`: one entry per aircraft saying which outline becomes which solid. World axes in cm: x nose to tail, y up, z the aircraft's own left. The jets and Darkstar have hand-given body sections, because their outlines include wings and intakes
- `paint.js`: typical paint for each aircraft (colours, pattern, where the lower colour starts). In flat views the painted model is drawn square-on and trimmed to the drawing by `fillIn` in `app.js`

Traced: every view of the Hurricane, Lancaster, Mosquito, Bf 109, Fw 190 and Mustang; side views of the Spitfires, Tomcat and Super Hornet. The rest are drawn by hand.
## Updating

`app-update.js` and `sw.js` come from the app update kit. They keep installed copies on the newest version and save the site for offline use. After adding or renaming a file, run `python3 ~/Developer/app-update-kit/install.py . --precache style.css manifest.webmanifest *.js icons/*.png`, leaving out `sw.js` and `app-update.js`.

## Credits and licences

See [CREDITS.md](CREDITS.md). Several drawings are share-alike, so keep the credits in the page footers.
