# Changelog

## 2.1.0
Audit + documentation pass.
- NEW `references/09_ANIMATION_CRAFT.md`: the 12 principles mapped to this kit, timing vs spacing, the industry
  workflow (script → storyboard → animatic → blocking → animation → light → sound → QC), a per-shot performance
  checklist, failure modes with fixes, and open-source repos to learn from (OpenToonz, Pencil2D, Ruffle, Lottie,
  Theatre.js, react-three-fiber, Remotion). Linked from `SKILL.md`.
- `SKILL.md`: added the new reference to the contents table and a "Why the animation reads as good" section.
- Fixed dead references: `src/meter/camera.ts` → `code/src/engine/camera/camera.ts`, `src/meter_shape` /
  `src/meter_face` → `code/src/engine/chars`, and removed links to review images and a Linux path that are not
  shipped with the kit.
- `library/characters/CHARACTERS.md`: documented `mary` (21 rig ids; 20 main cast).
- `library/environments/ENVIRONMENTS.md`: documented the 1902 streetcar kit.
- Kit size: removed `node_modules`, `.tmp`, `__pycache__`, logs, the duplicate `_template` video, the `out/archive`
  of old versions and superseded stills/previews. 3.66 GB → 358 MB without losing any source or final preview.

## 2.0.0
- Premium light with two tiers (Lite / Full), `08_PREMIUM_LIGHT.md`, Full HD render scripts.

## 1.0.0
- First kit: characters, sets, camera takes, checkers, story formula.
