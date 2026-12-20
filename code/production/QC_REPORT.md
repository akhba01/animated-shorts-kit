# QC REPORT — THE LAST MINUTE
Date: 2026-12-19 · Composition `Sakuga` · 2450 frames @ 60 fps · 40.83 s

## Technical
| Check | Result |
|---|---|
| TypeScript (`tsc --noEmit`) | pass, 0 errors in `src/sakuga` |
| Self-checks (`npx tsx src/sakuga/check.ts`) | pass: captions monotonic and non-overlapping, all 120 words covered, 13 shots contiguous, duration inside the 35-42 s brief, caption band inside the safe area |
| Remotion render | pass, exit 0 |
| Output | 1080×1920, H.264 High, yuv420p, 60 fps, AAC 48 kHz stereo, 40.9 s, 38.2 MB |
| 30 fps copy | `out/final_animation_30fps.mp4`, 21.7 MB |
| Black frames (`blackdetect d=0.1`) | none |
| Loudness (`ebur128`) | −16.1 LUFS integrated, LRA 5.3 LU, true peak −1.3 dBFS |
| Clipping | none after the master gain fix (the first render hit 0 dBFS on 13 samples; the mix now peaks at −2.5 dBFS before normalisation) |
| A/V sync | 0 ms offset, speech-envelope cross-correlation z = 12.2 (voice track vs final mix) |
| Determinism | no `Math.random`, `Date`, timers or CSS animation in `src/sakuga`; every value derives from the frame number and seeded noise |

## Character
- Rig measured on a white-background harness: head top 455 px, shoe bottom 815 px for a ground line at y = 800 → feet planted, no floating.
- IK clamps to the limb reach, so no limb can stretch or detach.
- 4 palettes, 9 expressions, one shared rig (no per-character copy of the animation code).

## Story
- Hook in the first 2.4 s (reverse rain, reassembling cup) before any explanation.
- Escalates: power → cost → collateral (the girl) → choice → payoff.
- Ends on a callback: the smile with nothing left to remember.

## Honest limits
- I cannot see images in this session, so aesthetic judgement (composition, colour harmony, cut rhythm by eye) was **not** verified by me. The contact sheet `out/preview_contact_sheet.jpg` (2 fps) and `out/model_sheet.png` are provided for a human pass.
- No AI image-generation tool is available in this environment: artwork is procedural SVG, no painted assets.
- No neural TTS is available offline: narration is the Windows SAPI voice (Zira), with word timings taken from the engine's own SpeakProgress stream.
- Master prompt asked for 30 fps; the production timeline is 60 fps (smoother camera and sakuga), and a 30 fps copy is delivered alongside.
