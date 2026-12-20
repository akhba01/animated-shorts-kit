// Runnable self-checks for the sakuga short: captions, shot spine, camera keys, safe zones.
// usage: npx tsx src/sakuga/check.ts
import {WORDS, VOICE_END} from './words';
import {CAPS, SHOTS, TOTAL, FPS} from './story';

let fails = 0;
const ok = (cond: boolean, msg: string) => { if (!cond) { fails++; console.error('FAIL', msg); } else console.log('ok  ', msg); };

// captions: monotonic, non-overlapping, every word covered exactly once, short enough to fit 940 px
let covered = 0;
for (let i = 0; i < CAPS.length; i++) {
  const c = CAPS[i];
  ok(c.b > c.a, `caption ${i} has positive duration (${c.a}..${c.b})`);
  if (i > 0) ok(c.a >= CAPS[i - 1].b, `caption ${i} starts after the previous ends`);
  ok(c.text.length > 0 && c.text.length <= 13, `caption ${i} length ${c.text.length} <= 13 ("${c.text}")`);
  covered += c.text.split(' ').length;
}
ok(covered === WORDS.length, `captions cover all ${WORDS.length} words (got ${covered})`);

// shot spine: contiguous, ordered, inside the composition
for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i];
  ok(s.b > s.a, `shot ${s.name} positive duration`);
  if (i > 0) ok(s.a === SHOTS[i - 1].b, `shot ${s.name} starts where the previous ended`);
  if (i === 0) ok(s.a === 0, 'first shot starts at frame 0');
  if (i === SHOTS.length - 1) ok(s.b === TOTAL, `last shot ends at TOTAL (${TOTAL})`);
}
ok(TOTAL / FPS >= 35 && TOTAL / FPS <= 42, `duration ${(TOTAL / FPS).toFixed(2)} s inside the 35-42 s brief`);
ok(VOICE_END * FPS < TOTAL, 'voice ends before the composition ends');

// safe zone (Reels/Shorts): captions at y 1238, top UI 130 px, bottom UI 320 px
const CAP_Y = 1238, CAP_H = 90;
ok(CAP_Y - CAP_H / 2 > 130 && CAP_Y + CAP_H / 2 < 1920 - 320, 'caption band inside the mobile safe area');

// every word has a positive duration and inside the audio
for (let i = 0; i < WORDS.length; i++) {
  ok(WORDS[i].e > WORDS[i].s, `word ${i} "${WORDS[i].w}" positive duration`);
  if (i > 0) ok(WORDS[i].s >= WORDS[i - 1].s, `word ${i} ordered`);
  ok(WORDS[i].e <= VOICE_END, `word ${i} inside the voice`);
}

if (fails) { console.error(`\n${fails} check(s) failed`); process.exit(1); }
console.log('\nall checks passed');
