// Small deterministic animation toolkit: keyframe tracks, easings, springs, seeded noise.
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const smoothstep = (a: number, b: number, x: number) => smooth((x - a) / (b - a || 1e-6));
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const easeIn = (t: number) => Math.pow(clamp(t), 3);
export const easeInOut = (t: number) => (t = clamp(t)) < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const easeSnap = (t: number) => { t = clamp(t); return 1 - Math.pow(1 - t, 4); }; // fast in, long settle
export const easeOutBack = (t: number, k = 1.7) => { t = clamp(t) - 1; return 1 + (k + 1) * t * t * t + k * t * t; };

type Ease = (t: number) => number;
/** keyframe track: [[frame, value], ...] with per-segment easing */
export function track(f: number, keys: [number, number][], ease: Ease = smooth): number {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, v1] = keys[i], [f0, v0] = keys[i - 1];
    if (f <= f1) return lerp(v0, v1, ease((f - f0) / Math.max(1e-6, f1 - f0)));
  }
  return keys[keys.length - 1][1];
}
/** damped spring 0 -> 1, analytic, deterministic */
export function springy(f: number, start: number, dur = 40, damp = 6.5, freq = 2.2): number {
  const t = (f - start) / dur;
  if (t <= 0) return 0;
  return 1 - Math.exp(-damp * t) * Math.cos(freq * Math.PI * 2 * t);
}
/** deterministic pseudo random in [0,1) */
export const rand = (i: number, seed = 1) => {
  const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453123;
  return x - Math.floor(x);
};
/** blink: 0 open .. 1 closed; period ~3.4 s, offset by seed */
export const blink = (f: number, seed = 0, period = 205, hold = 6) => {
  const p = ((f + seed * 47) % period + period) % period;
  if (p > hold) return 0;
  const t = p / hold;
  return Math.sin(Math.PI * t);
};
/** pulse that rises and falls over [a,b] */
export const pulse = (f: number, a: number, b: number) => (f < a || f > b ? 0 : Math.sin(Math.PI * (f - a) / (b - a)));
/** decaying shake after an impact */
export const shake = (f: number, at: number, amp = 10, decay = 8) => {
  const t = f - at;
  if (t < 0 || t > 60) return 0;
  return Math.sin(t * 2.6) * amp * Math.exp(-t / decay);
};
export const deg = (d: number) => (d * Math.PI) / 180;
export const mix = (a: string, b: string, t: number) => t <= 0 ? a : t >= 1 ? b : `color-mix(in srgb, ${b} ${Math.round(t * 100)}%, ${a})`;
