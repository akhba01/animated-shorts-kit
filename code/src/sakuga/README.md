# The Last Minute (sakuga short, 9:16, 60 fps)

120-word story about Mira, a brass watch that rewinds one minute of regret, and the memories it costs.
Duration 40.8 s. Composition id `Sakuga` (1080x1920@60) / `SakugaPreview` (540x960@60).

## Rebuild
```powershell
npm install
python make_audio.py                     # music, rain, SFX  -> public/05_last_minute/
npx remotion studio src/index.ts         # preview "Sakuga"
npx remotion render src/index.ts Sakuga out\05_last_minute.mp4 --codec=h264 --audio-codec=aac
```
Voice + word timings are already committed (`public/05_last_minute/voice.wav`, `words.json`).
`make_voice_sakuga.ps1` regenerates them with the Windows SAPI narrator (needs a machine with a speech voice).

## Files
| file | what |
|---|---|
| `story.ts` | shot boundaries, captions and total length, all derived from the word timings |
| `words.ts` | GENERATED: 120 words with start/end seconds and story line index |
| `char.tsx` | articulated figure: two-bone IK, ground-locked feet, expression set, scarf, palettes |
| `world.tsx` | five parallax layers: sky, far city, mid city, station canopy, tracks/train, platform, rain |
| `insert.tsx` | circular picture-in-picture bubble, watch mechanism close-up, photo locket |
| `anim.ts` | deterministic helpers: keyframe tracks, easings, damped spring, blink, shake, seeded noise |
| `Sakuga.tsx` | camera keys per shot, staging per shot, sakuga impact overlays, captions, audio cues |

## Notes
- Everything is a pure function of the frame: no random(), no Date, no state. Re-renders are identical.
- Feet are placed by the walk phase of the travelled distance, so the character never slides or floats.
- Music and rain are ducked by the voice envelope measured from the word timings.
- SFX cues are listed in `CUES` (Sakuga.tsx) and fire 2-3 frames before their visual hit.
