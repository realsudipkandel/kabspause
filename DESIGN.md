# Design — KabsPause

Dusk virtual companion overlay. New product identity — not Bark Break and not Paw Pause.

## Brand
- Name: **KabsPause**
- Default companion: **Kabs**
- Mark: aubergine tile, peach cat head, tangerine pause bars
- Surfaces: warm paper + plum + tangerine (`#3B1D4A` / `#FB7C3A` / `#FFF3EC`)
- Store promo / screenshots: regenerate with `node scripts/capture-store-screenshots.js`

## Surfaces
- Onboarding: meet Kabs, sound/size/attention, where to appear
- Page overlay: walking companion + speech bubbles + care menu + walk discoveries
- Toolbar popup: brand header, finds, looks, presence, pause

## Motion
Bottom of the viewport by default. Mostly walks, finds treats with unique story lines, looks, sits/sleeps lightly. Driven by `requestAnimationFrame`, GPU `translate3d`, and crossfaded walk frames with a light bob. Drag to move. Flee typing, password fields, fullscreen.

## Assets
Transparent PNG pose frames in `assets/dog/` and `assets/cat/`.
Companion looks are selected in onboarding/popup. Cat looks (ginger, black, black & white) share the cat frames with CSS filters and a larger on-page height scale.
