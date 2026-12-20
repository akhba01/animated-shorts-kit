# Render instructions

From `code/`:

```powershell
npm install

# preview in Remotion Studio (composition "Sakuga", 60 fps, 1080x1920)
npx remotion studio src/index.ts

# self-checks
npx tsx src/sakuga/check.ts

# final render (60 fps master)
npx remotion render src/index.ts Sakuga out\final_animation.mp4 --codec=h264 --audio-codec=aac --crf=16

# loudness finish (two-pass, -16 LUFS / -1.5 dBTP)
ffmpeg -i out\final_animation.mp4 -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null NUL
ffmpeg -i out\final_animation.mp4 -c:v copy -af "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=<...>:measured_TP=<...>:measured_LRA=<...>:measured_thresh=<...>:offset=<...>:linear=true" -ar 48000 -c:a aac -b:a 192k out\final_master.mp4

# 30 fps copy
ffmpeg -i out\final_animation.mp4 -r 30 -c:v libx264 -crf 18 -c:a aac -b:a 192k -ar 48000 out\final_animation_30fps.mp4

# contact sheet (2 fps) and character sheet
ffmpeg -i out\final_animation.mp4 -vf "fps=2,scale=270:-1,tile=8x10:padding=4:margin=4" -frames:v 1 out\preview_contact_sheet.jpg
npx remotion still src/index.ts ModelSheet out\model_sheet.png --frame=0
```

Audio assets (`public/05_last_minute/`) are committed. Regenerate the bed and SFX with `python make_audio.py`;
regenerate the narration with `make_voice_sakuga.ps1` (Windows SAPI), then rebuild `src/sakuga/words.ts`.

Deliverables: `out/final_animation.mp4`, `out/final_animation_30fps.mp4`, `out/model_sheet.png`,
`out/preview_contact_sheet.jpg`, `production/STORYBOARD.md`, `production/CHARACTERS.md`, `production/QC_REPORT.md`.
