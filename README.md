# KabsPause

A dusk virtual companion that lives on websites you approve.

Kabs walks along the bottom of the page, sits, sleeps, finds treats, asks for food or a short walk, and reacts when you pet them. No shop, coins, account, or dashboard.

## Load unpacked

```bash
# chrome://extensions → Developer mode → Load unpacked → this folder
node ../scripts/prepare-local-dev.js --only kabspause
```

## Tests

```bash
node scripts/shared.test.js
node scripts/sounds.test.js
node scripts/brand.test.js
```

## Companion assets

Pose frames live in `assets/dog/` and `assets/cat/` (transparent PNGs). Icons: `node scripts/generate-icons.js`. Mark: aubergine tile + peach cat head + tangerine pause bars.

## Privacy

Local preferences only. Does not read page content or send browsing data.
