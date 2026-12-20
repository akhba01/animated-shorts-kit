// Story spine for "The Last Minute": shots, captions and word-indexed beats, all derived from the voice timings.
import {WORDS, VOICE_END} from './words';

export const FPS = 60;
export const TOTAL = Math.ceil((VOICE_END + 1.1) * FPS);
export const S = (i: number) => Math.round(WORDS[i].s * FPS);
export const E = (i: number) => Math.round(WORDS[i].e * FPS);

const NAMES = ['open', 'watch', 'run', 'rewind1', 'photo', 'cost', 'clock7', 'father', 'decision', 'turn', 'hug', 'empty', 'close'] as const;
const BOUNDS = [0, S(7), S(18), S(29), S(42), S(50), S(60), S(76), S(86), S(98), S(101), S(111), S(118), TOTAL];
export type ShotName = typeof NAMES[number];
export type Shot = {name: ShotName; a: number; b: number; lf: number; p: number};
export const SHOTS: Shot[] = NAMES.map((name, i) => ({name, a: BOUNDS[i], b: BOUNDS[i + 1], lf: 0, p: 0}));

export function shotAt(f: number): Shot {
  let i = 0;
  while (i + 1 < SHOTS.length && SHOTS[i + 1].a <= f) i++;
  const s = SHOTS[i];
  const lf = f - s.a, len = s.b - s.a;
  return {name: s.name, a: s.a, b: s.b, lf, p: Math.min(1, Math.max(0, lf / len))};
}

export type Cap = {a: number; b: number; text: string};
export const CAPS: Cap[] = (() => {
  const out: Cap[] = [];
  let i = 0;
  while (i < WORDS.length) {
    const two = i + 1 < WORDS.length && WORDS[i + 1].line === WORDS[i].line && WORDS[i].w.length + WORDS[i + 1].w.length <= 13;
    const n = two ? 2 : 1;
    const ws = WORDS.slice(i, i + n);
    const a = Math.round(ws[0].s * FPS);
    const lastEnd = Math.round(ws[ws.length - 1].e * FPS);
    const nextA = i + n < WORDS.length ? Math.round(WORDS[i + n].s * FPS) : TOTAL;
    out.push({a, b: Math.min(nextA, lastEnd + 24), text: ws.map((w) => w.w.toLowerCase()).join(' ')});
    i += n;
  }
  return out;
})();

export const capAt = (f: number): Cap | null => {
  for (const c of CAPS) if (f >= c.a && f < c.b) return c;
  return null;
};
