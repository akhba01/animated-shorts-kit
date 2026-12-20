# Handoff -- 04_meter_man ("The Meter Man"), v5

Animated Shorts Kit, F:\Media\animated-shorts-kit (Windows, PowerShell). Run everything from code/.

## Status (v5)

- Story folder: code/src/videos/04_meter_man. Videos 01-03 and the shared engine are untouched.
- Portrait, composition `Preview` 540x960 @30fps (the `Video` composition in Root.tsx is 1080x1920).
- Duration 61.45 s of voice (inside 45-65 s), 170 words, 12 beats.
- Voice: Kokoro am_michael, speed 1.12, 0.30 s pause per beat -> `code/make_voice_04.py` writes
  `public/04_meter_man/script.txt` and `voice.wav`; 16 kHz mono loudnorm -16 LUFS goes to `voice_16k.wav`;
  `transcribe.py` writes `words.json`. `timeline.ts` is GENERATED, never edited by hand:
  `python src/engine/tools/timeline.py public/04_meter_man/script.txt public/04_meter_man/words.json public/04_meter_man/voice_16k.wav src/videos/04_meter_man/timeline.ts`
- Renders: `out/04_meter_man_lite_preview.mp4`, `out/04_meter_man_full_preview.mp4`.
- Archive: `out/archive/04_meter_man_v5` (lite, full, sheets_lite_v5, sheets_full_v5, gate_report.txt, CHANGES.md).
  Older archives v1-v4 are kept. v4 holds the two renders from before this rewrite.

## Gates (v5)

`GATES: PASS hard=0 waived=0 warnings=31`
Remaining soft warnings: OFFC on one transition frame in `city`, SIZE on the meter-only keys of
`hook`/`worse` (a meter is a small object, so its box is small by nature).

## What was verified in this session

- Hard gates on every frame (LOGIC, FLOOR, CAMIN, CAMFACE, CROP, OCCL, FGBLOCK).
- Audio: the render's audio track is the voice file itself (cross-correlation offset 0 ms, r = 1.000).
- Beat markers: each of the 12 `[beat]` lines maps to its first spoken word.
- Camera: every take travels (distance and fov change between the first and last key),
  e.g. hook 2.7 m -> 2.0 m, twist 1.5 m at fov 62 -> 1.5 m at fov 40.
- Colour script: measured per second, R-B about +30 before the turn, +60..+81 after it.

## What could NOT be verified in this session

The model in this session accepts text only, so the contact sheets were not watched by eye.
Motion notes and colour numbers were checked instead. Open `sheets_lite_v5` / `sheets_full_v5`
(or the videos) before calling the short finished.

## Commands (cwd: F:\Media\animated-shorts-kit\code)

- Gates: `npx tsx --tsconfig src/videos/04_meter_man/tsconfig.json src/engine/check/gates.ts`
- Render: `$env:VIDEO='04_meter_man'; $env:REMOTION_LOOK='lite'` (or `'full'`)
  `npx remotion render src/index.ts Preview out/04_meter_man_lite_preview.mp4 --codec h264 --concurrency=2`
- Sheet: `python src/engine/tools/sheet.py out/04_meter_man_lite_preview.mp4 out/sheets_lite_v6 0.5`

## Environment notes

- If npx/tsx fails with `Error: remove C:\Users\...\esbuild-...`, set `$env:TEMP` to a local folder
  (e.g. `code\.tmp`) before the command.
- If a render fails with "Timed out ... connect to the browser":
  `Get-Process chrome,chrome-headless-shell | Stop-Process -Force`, then render again.
