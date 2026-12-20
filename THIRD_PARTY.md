# Third-party components

The kit bundles or depends on the following. Each keeps its own license; this file is a summary, not legal advice.
Check the upstream license before you publish commercially.

## Runtime dependencies (`code/package.json`)
| Package | License | Note |
|---|---|---|
| `remotion`, `@remotion/cli`, `@remotion/three` | Remotion License | **Special license.** Free for individuals and small teams; a company license is required in some cases. Read https://remotion.dev/license before commercial use. |
| `three` | MIT | |
| `@react-three/fiber` | MIT | |
| `@react-three/postprocessing`, `postprocessing` | MIT / Zlib | Check the `postprocessing` package license. |
| `react`, `react-dom` | MIT | |
| `@fontsource/archivo-black` | OFL-1.1 | Rendering text with this font into video frames is normal use and allowed. The OFL only restricts selling the font files themselves or renaming derivative fonts. |

## Python tools (optional, for regenerating assets)
| Package | Version used in this kit | License | Note |
|---|---|---|---|
| `numpy` | — | BSD-3-Clause | required by `make_audio.py`, `transcribe.py`; also required by `kokoro` and `soundfile` |
| `soundfile` | — | BSD-3-Clause | used by `make_voice.py`, `transcribe.py` |
| `kokoro` | pinned in `make_voice.py` | **Apache-2.0** | neural TTS used by `make_voice.py`. Also needs `torch`, `transformers`, `loguru`, `misaki[en]>=0.9.4`. Apache-2.0 allows commercial use. |
| `faster-whisper` | — | MIT | used by `transcribe.py` to generate word timings from the voice recording |
| Windows SAPI voice (Zira) | built into Windows | Microsoft EULA | used by `make_voice_sakuga.ps1`. Not used in the main code path. |

## Audio in `code/public/`
The music, ambience and SFX are generated procedurally by `make_audio.py` (sine/triangle/noise synthesis), so they
carry this kit's content license (CC BY 4.0). The narration is TTS output: check the voice's terms as above.

## Inspiration and references
The documents cite published work (Johnston & Thomas, Richard Williams) and open-source projects (OpenToonz,
Pencil2D, Ruffle, Lottie, Theatre.js, react-three-fiber, Remotion) by name and link. No code or frames from those
projects are copied into this kit; the style rules were measured from public reference videos for study only.
