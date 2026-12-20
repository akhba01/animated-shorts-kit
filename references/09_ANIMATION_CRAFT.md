# Animation craft: the principles that make motion GOOD, not just correct

The checkers in [06_CHECKS.md](06_CHECKS.md) prove a frame is *legal* (nobody walks through a wall, no head is cut).
They cannot prove a frame is *alive*. These rules cover the gap. They come from the standard animation literature and
each one is mapped to something in this kit, so you can act on it instead of just nodding at it.

Sources (read them yourself, they are the real thing):
- Ollie Johnston & Frank Thomas, *The Illusion of Life* (1981): the 12 principles. Summary: [Wikipedia: Twelve basic principles of animation](https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation).
- Richard Williams, *The Animator's Survival Kit* (2002): timing, spacing, walks, weight. [Wikipedia: Richard Williams](https://en.wikipedia.org/wiki/Richard_Williams_(animator)).
- Disney's story department: the animatic (moving storyboard) before real animation. [Wikipedia: Storyboard](https://en.wikipedia.org/wiki/Storyboard).
- The exposure sheet (X-sheet): one line per frame, sound and camera on the same sheet. [Wikipedia: Exposure sheet](https://en.wikipedia.org/wiki/Exposure_sheet).
- Open-source animation code to learn from: see section 8.

## 0. The one rule above all: story first
The story department existed because "audiences would not watch a film unless its story gave them a reason to care
about the characters" (Disney, via the storyboard article). A perfect rig with a weak story is a tech demo.
So the order is always: hook → script → shot list → animation → light. Never start with the light.

## 1. The 12 principles, each mapped to this kit

| Principle | What it means | Where it lives here |
|---|---|---|
| **Squash & stretch** | weight and flexibility; volume stays constant | `rig.tsx` (squash on the root), landing frames in `takes.ts` |
| **Anticipation** | wind up before the action | action cross-fades (`from`/`k` in `PersonP`), camera pull-back before a push |
| **Staging** | one clear idea, unmistakable, nothing competing | `stage.ts` positions, `03_CAMERA_GRAMMAR.md` framing, captions under the face |
| **Straight ahead vs pose to pose** | fluid vs composed | timeline words are the poses; the rig fills the in-between |
| **Follow through & overlapping** | parts keep moving after the body stops | hat, hair, coat and hands lag the torso in `rig.tsx` |
| **Slow in / slow out** | ease at both ends | `camera.ts` easing (velocity peak at ~40 %, soft start, longer settle) |
| **Arcs** | natural motion curves | limb IK paths, camera arcs in `takes.ts` |
| **Secondary action** | a small action supporting the main one | blink, gesture, prop wobble while walking |
| **Timing** | frames per action = speed, weight, mood | word timings in `timeline.ts` (voice is the clock) |
| **Exaggeration** | push past reality, but stay believable | expression set `EXPR` (16 faces), pose overshoot |
| **Solid drawing** | volume, weight, 3D form; no flat "twins" | `04_SHAPE_GUIDE.md` asymmetry budget, ink weight |
| **Appeal** | charisma, a face you want to watch | `LOOKS`/`SHAPES` per character, gaze and resting 3/4 turn |

## 2. Timing and spacing (Williams): the part that reads as "good animation"
- **Timing** = how many frames an action takes. **Spacing** = the distance between drawings. Same timing, different
  spacing gives a completely different feel: even spacing looks robotic, tight at the ends looks snappy.
- Rule of thumb: fast action = few frames with wide spacing; heavy action = more frames with tight spacing near the end.
- In this kit: never set a move by eye. Change the key in `takes.ts`, then measure (move length, peak speed,
  hold length) and compare with the reference numbers in `03_CAMERA_GRAMMAR.md`.
- **Weight test**: a coin, a cart and a person must not move with the same timing. If they do, the scene feels like stickers.

## 3. Workflow that prevents wasted work (industry order)
1. **Script** (45-65 s, hook in the first sentence).
2. **Storyboard / shot list**: who is in frame, size, what the camera does on which word.
3. **Animatic**: the storyboard cut to the real voice, at real timing, rough. If the animatic is boring, the final
   animation will be boring. Fix it HERE, it costs minutes instead of hours.
4. **Blocking**: key poses only, no in-betweens. Check the staging and the silhouette.
5. **Animation**: in-betweens, overlaps, secondary motion.
6. **Light / colour / premium pass** (see `08_PREMIUM_LIGHT.md`).
7. **Sound**: voice, SFX, bed (-14 LUFS per `02_STORY_FORMULA.md`).
8. **QC** against everything, then the judge round.

In this kit step 3 is cheap: render a low-res preview (`npm run preview`) at the real word timings before polishing anything.

## 4. Character performance checklist (per shot)
- **Silhouette test**: fill the character black. Is the pose still readable? If not, change the pose, not the detail.
- **Line of action**: one curve from head to foot. A straight body is a boring body.
- **Anticipation before every big action**, and a settle after it. No instant starts or stops.
- **Eyes lead the head, the head leads the body**. Change the gaze first, then the head, then the torso.
- **Moving hold**: a character that is "still" must still breathe or drift. Dead holds read as a frozen frame.
- **No "twins"**: avoid perfectly mirrored left/right (Johnston & Thomas warn about it explicitly). The asymmetry
  budget in `04_SHAPE_GUIDE.md` (max 3 cues) exists for this.
- **Off-screen eye lines**: a character looking at nothing is uncomfortable. Give the gaze a target (the `gaze` field
  already supports a world point, `'cam'`, or an automatic nearest partner).

## 5. Camera as an animator (not just a viewer)
The camera in a good short is not a documentary camera, it is a performer:
- It moves **on the word**, not on a fixed grid (push-in lands on the noun or the verb).
- It **travels instead of cutting** whenever the staging allows it.
- It **eases**: no linear moves, no hard stops (already measured and required in `03_CAMERA_GRAMMAR.md`).
- It **holds with a creep** during a quiet line, never freezes.
- A whip or a fast blur hides a staging change; use it only when you must.

## 6. Common failure modes and their fix
| Symptom | Likely cause | Fix |
|---|---|---|
| "Looks cheap" | flat light, no shadow, uniform outline | `08_PREMIUM_LIGHT.md`, ink weight variation |
| "Stiff" | linear motion, no anticipation, no settle | easing, overlap, add an anticipation frame |
| "Floaty" | spacing too even, no weight | tight spacing before the impact, wide after |
| "Confusing" | two things competing, camera too close too early | staging: one idea per shot, wider start |
| "Boring" | everything at the same speed | vary the rhythm: long take, then a snappy one |
| "Uncanny" | perfectly symmetric face, dead-front gaze | asymmetry budget, resting 3/4 turn |
| "Long" | no reason to keep watching | cut the setup, start at the contradiction (hook) |

## 7. How to judge a version (numbers first, taste second)
Score each version 1-10 on: story, characters, motion, staging, light, sound. Keep the archive of versions
(`01_WORKFLOW.md`). Compare with numbers where you can (camera speed, ASL, brightness, shadow area, LUFS) and by eye
where you cannot. A judge agent gives a first pass, but the human is the final judge: reject complaints that are just
cartoon magic (a chair becoming a cart is allowed).

## 8. Open-source code to learn from (GitHub)
Read the code that already solved a problem before writing your own. All of these are on GitHub and free to read;
each line says what to look for.

| Repo | What it is | What to look for |
|---|---|---|
| [opentoonz/opentoonz](https://github.com/opentoonz/opentoonz) | 2D animation software, from the Toonz Studio Ghibli version | the real 2D production workflow: levels, X-sheets, ink & paint, compositing |
| [pencil2d/pencil](https://github.com/pencil2d/pencil) | traditional hand-drawn animation, bitmap and vector | simple onion-skin and frame-by-frame timing, the lightest possible animator |
| [ruffle-rs/ruffle](https://github.com/ruffle-rs/ruffle) | Flash Player emulator in Rust | how a timeline, symbols and tweening are interpreted frame by frame |
| [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | plays After Effects animations exported as JSON | keyframes, easing curves and the JSON shape of an animation |
| [theatre-js/theatre](https://github.com/theatre-js/theatre) | motion design for the web, visual keyframing | sequencing and editing animation curves as data |
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | React renderer for Three.js (this kit already uses it) | declarative scene structure, `useFrame` for per-frame animation |
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | the video engine this kit renders with | frame-based determinism: every frame is a pure function of its number |

Rule: the strong sources are the books (Williams, Johnston & Thomas) and Ghibli-lineage production code (OpenToonz).
GitHub is best for the *how* of the pipeline, not for taste. When a repo and a book disagree, trust the book.

How to study a repo in 30 minutes:
1. Read the README and the licence first.
2. Find where a single frame is computed (search for `frame`, `timeline`, `keyframe`).
3. Trace one animation from data to pixels.
4. Write down one idea you can copy into this kit, and add it to the shared engine (not to one video's copy).

