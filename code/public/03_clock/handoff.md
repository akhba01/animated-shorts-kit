# Handoff -- 03_clock_that_ran_fast (v5)

Lanjutkan proyek Animated Shorts Kit di F:\Media\animated-shorts-kit (Windows, PowerShell).
Video aktif: code/src/videos/03_clock_that_ran_fast -- "The Clock That Ran Five Minutes Fast",
portrait 1080x1920 @30fps, komposisi Preview 540x960.

Baca dulu: SKILL.md, references/01_WORKFLOW.md, code/CODE_README.md, references/06_CHECKS.md.

## Status sekarang (v5 sudah dirender)

- code/out/03_clock_lite_preview.mp4 dan 03_clock_full_preview.mp4, durasi 64.48 s.
- Arsip lengkap v1-v5 di code/out/archive/v5/ (jangan timpa arsip lama).
- Narasi Kokoro (voice am_michael) -> code/public/03_clock/voice_16k.wav, dipakai AUDIO di set.tsx.
  script.txt dan words.json ada di folder yang sama. timeline.ts DIGENERATE, jangan diedit tangan:
  `python src/engine/tools/timeline.py public/03_clock/script.txt public/03_clock/words.json public/03_clock/voice_16k.wav src/videos/03_clock_that_ran_fast/timeline.ts`
- 20 shot: hook, stairs, banker, quote, council, laughed, tailor, customer, trains, crew,
  october, platform, train, passengers, turn, see, watches, twist, check, last.
- Gates terakhir: PASS hard=0, 134 warning ringan (EDGE wajah terpotong tepi frame, dll).
- Streetcar (kereta) sudah diverifikasi masuk frame pada beat "train" (37.7-39.2 s) lewat proyeksi NDC;
  sebelumnya trem melintas OFF SCREEN sehingga tidak pernah terlihat di video.
- look.ts: TOD 'day' sampai R.turn, lalu 'golden'.
- Suara dipercepat atempo 1.366x (dari 88.07 s ke 64.48 s). make_voice.py dan transcribe.py ada di code/.

## Tugas berikutnya

1. Review visual v5 menyeluruh pakai contact sheet code/out/sheets_lite_v5 dan sheets_full_v5.
   Perlu model dengan input gambar; kalau sesi ini tidak bisa membaca gambar, minta user pindah model.
2. Hilangkan 8 warning EDGE wajah terpotong tepi frame: council1, laughed0/1, passengers0/1, crew0, customer1, twist1
   (rapatkan staging atau lebarkan fov/az di takes.ts, lalu cek ulang).
3. Buat code/public/03_clock/reel.md berisi deskripsi reel (title, caption EN/ID, hashtag, hook alternatif) kalau user minta.
4. Setiap perubahan: jalankan gates dulu, render ulang, arsipkan versi baru (v6), lalu laporkan.

## Aturan wajib

- Jangan render selama hard gate gagal. Waiver hanya dengan alasan tertulis yang disetujui user.
- User adalah penilai akhir visual; semua versi harus dipertahankan.

## Perintah (cwd: F:\Media\animated-shorts-kit\code)

- Gates:
  `npx tsx --tsconfig src/videos/03_clock_that_ran_fast/tsconfig.json src/engine/check/gates.ts`
- Render:
  `$env:VIDEO='03_clock_that_ran_fast'; $env:REMOTION_LOOK='lite'` (atau `'full'`)
  `npx remotion render src/index.ts Preview out/03_clock_lite_preview.mp4 --codec h264 --concurrency=2`
- Sheet:
  `python src/engine/tools/sheet.py out/<file>.mp4 out/sheets_<tier>_v6 0.5`
- Kunci kamera:
  `python src/videos/03_clock_that_ran_fast/check_keys.py`

## Catatan lingkungan

Kalau render gagal "Timed out ... connect to the browser", matikan proses chrome yang nyangkut
(`Get-Process chrome | Stop-Process -Force`) lalu ulangi.
