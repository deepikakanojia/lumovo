# Formula Inventors Lab

Open `index.html`. Modules: perimeter, area, volume, circumference, units, challenges.

## Publish on GitHub Pages (free)
1. Create a public repository on github.com and upload **everything inside this folder** (keep `index.html` at the top level).
2. Repository **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
3. After a minute your site is at `https://<username>.github.io/<repository>/`.

## Add a new topic later
1. Copy `volume.html` to e.g. `fractions.html` and change the content and `data-module="fractions"`.
2. Add one line for it in `MODS` in `scripts/common.js`. The home page card and progress tracking appear automatically.

## Practice pages (new)
`practice-semicircle.html` is the first practice skill: one Example, then Beginner, Normal and Hard questions.
Content is in `data/semicircle.js` and the engine is in `scripts/practice.js`. To add a skill, copy the data file,
write new questions in the same format, and copy the HTML page, changing the two script tags.

## New labs
`quadrilaterals.html` (parallelogram, trapezium, rhombus), `sectors.html` (sectors, arcs, quarter circles) and `solids.html` (prisms, cylinders, pyramids). They appear on the home page automatically through `MODS` in `scripts/common.js`.

## Audience and navigation
The site is written for ages 8 to 14 (no age bands). Every page has a pagination bar (previous / numbered / next) driven by `ORDER` in `scripts/common.js`, and multi-section pages also have previous / next section buttons.

## Starter lab (prerequisite)
`shape-scientist-lab.html` comes before every topic. Missions 1 to 7 (about 15 minutes) open the topics; 5 more are a bonus.
The number 7 is `CORE` in `scripts/common.js` and in the lab page: change both together. Children who already have topic stars stay unlocked, and parents or teachers can open everything from the home page.
