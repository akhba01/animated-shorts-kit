// Articulated 2D figure rig: two-bone IK limbs, ground-locked feet, breathing, blinks,
// reactive face, scarf follow-through, squash & stretch and sakuga smear ghosts.
import React from 'react';
import {clamp, rand} from './anim';

export type Expr = 'neutral' | 'sad' | 'shock' | 'determined' | 'smile' | 'empty' | 'warm' | 'gasp' | 'strain';
export type Palette = {
  coat: string; coatDark: string; scarf: string; skin: string; hair: string;
  trouser: string; shoe: string; ink: string; accent: string; iris?: string; blush?: string;
};
export const MIRA: Palette = {
  coat: '#e8a13a', coatDark: '#b96f24', scarf: '#3f8f8a', skin: '#f2c9a0', hair: '#3a2a26',
  trouser: '#2f3a4a', shoe: '#241f26', ink: '#1a1620', accent: '#e6c36a', iris: '#5a7a4a', blush: '#e07a6a',
};
export const BOY: Palette = {
  coat: '#6fa0c9', coatDark: '#3f6e96', scarf: '#c96f5a', skin: '#eec39a', hair: '#2c2420',
  trouser: '#3a3448', shoe: '#241f26', ink: '#1a1620', accent: '#d9d2c0', iris: '#4a5a6a', blush: '#d98a72',
};
export const GIRL: Palette = {
  coat: '#c96f5a', coatDark: '#94463a', scarf: '#e6c36a', skin: '#f2c9a0', hair: '#4a2f24',
  trouser: '#3d3a52', shoe: '#241f26', ink: '#1a1620', accent: '#f0e2c0', iris: '#6a4a3a', blush: '#e0867a',
};
export const FATHER: Palette = {
  coat: '#4c5568', coatDark: '#2f3646', scarf: '#8a8f9c', skin: '#d9ae86', hair: '#2c2420',
  trouser: '#2f3440', shoe: '#1e1c22', ink: '#14121a', accent: '#c9c2b0', iris: '#3a4250', blush: '#b07a62',
};

export type Pose = {
  x: number; y: number; scale?: number;
  sx?: number; sy?: number; rot?: number;
  headRot?: number; headDY?: number;
  expr?: Expr; blink?: number; gaze?: [number, number]; mouthOpen?: number;
  handL?: [number, number]; handR?: [number, number];
  footL?: [number, number]; footR?: [number, number];
  scarf?: number; wind?: number; breathe?: number; smear?: number;
  detail?: 'full' | 'simple'; palette?: Palette; cap?: boolean;
  watch?: 'none' | 'closed' | 'open' | 'glow'; photoFade?: number; watchScale?: number;
  light?: number; // 0..1 warm rim light strength
  hairStyle?: 'bob' | 'short' | 'pony';
};

// ---------------- vector helpers ----------------
type P = [number, number];
const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const mul = (a: P, k: number): P => [a[0] * k, a[1] * k];
const unit = (a: P): P => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; };
const perp = (a: P): P => [-a[1], a[0]];

const ik = (ax: number, ay: number, bx: number, by: number, l1: number, l2: number, bend = 1) => {
  let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy);
  d = clamp(d, Math.abs(l1 - l2) + 0.01, l1 + l2 - 0.01);
  const base = Math.atan2(dy, dx);
  const ang = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const kx = ax + l1 * Math.cos(base + bend * ang), ky = ay + l1 * Math.sin(base + bend * ang);
  return {kx, ky, fx: ax + d * Math.cos(base), fy: ay + d * Math.sin(base)};
};

/** tapered limb: a smooth polygon whose half-width varies joint by joint */
const taper = (pts: P[], radii: number[]) => {
  const left: P[] = [], right: P[] = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], prev = pts[i - 1] ?? p, next = pts[i + 1] ?? p;
    const n1 = perp(unit(sub(p, prev))), n2 = perp(unit(sub(next, p)));
    let n = unit(add(n1, n2));
    if (!isFinite(n[0]) || (n[0] === 0 && n[1] === 0)) n = n1;
    const cos = Math.max(0.4, Math.abs(n[0] * n1[0] + n[1] * n1[1]));
    const r = radii[i] / cos;
    left.push(add(p, mul(n, r)));
    right.push(sub(p, mul(n, r)));
  }
  const f = (q: P) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
  const d = `M ${f(left[0])} ${left.slice(1).map((q) => `L ${f(q)}`).join(' ')} ${right.slice().reverse().map((q) => `L ${f(q)}`).join(' ')} Z`;
  return {d, caps: pts.map((p, i) => ({x: p[0], y: p[1], r: radii[i]}))};
};

/** Catmull-Rom through points -> smooth cubic path */
const crPath = (pts: P[]) => {
  if (pts.length < 2) return '';
  const d = [`M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    d.push(`C ${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`);
  }
  return d.join(' ');
};

const MOUTH: Record<Expr, string> = {
  neutral: 'M -10 8 Q 0 11 10 8', sad: 'M -10 11 Q 0 4 10 11', shock: 'M -6 8 Q 0 17 6 8',
  determined: 'M -10 9 L 10 9', smile: 'M -11 6 Q 0 15 11 6', empty: 'M -10 10 L 10 10',
  warm: 'M -11 5 Q 0 16 11 5', gasp: 'M -7 7 Q 0 18 7 7', strain: 'M -9 10 Q 0 5 9 10',
};
const BROW: Record<Expr, [number, number, number]> = { // [lift, tilt-left, tilt-right]
  neutral: [0, 0, 0], sad: [-3, -6, -3], shock: [-9, -2, -9], determined: [4, 8, 4],
  smile: [2, 2, 2], empty: [-1, -1, -1], warm: [1, 3, 1], gasp: [-8, -4, -8], strain: [5, 10, 5],
};

/** one limb: ink silhouette, tapered colour fill, joint caps and a rim highlight */
const Limb: React.FC<{a: P; k: P; b: P; w: number; col: string; ink: string; shade?: boolean; hi?: string}> = ({a, k, b, w, col, ink, shade, hi}) => {
  const radii = [w * 0.56, w * 0.47, w * 0.42];
  const inkT = taper([a, k, b], radii.map((r) => r + 3.4));
  const colT = taper([a, k, b], radii);
  return (
    <g>
      <path d={inkT.d} fill={ink} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
      {inkT.caps.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r={c.r} fill={ink} />)}
      <path d={colT.d} fill={shade ? ink : col} fillOpacity={shade ? 0.32 : 1} />
      {colT.caps.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r={c.r} fill={shade ? ink : col} opacity={shade ? 0.32 : 1} />)}
      {hi && !shade && <path d={`M ${a[0]} ${a[1]} L ${k[0]} ${k[1]} L ${b[0]} ${b[1]}`} fill="none" stroke={hi} strokeWidth={w * 0.22} strokeLinecap="round" opacity={0.3} transform="translate(-2.5 -2.5)" />}
    </g>
  );
};

/** hand with a thumb and finger creases, oriented along the forearm */
const Hand: React.FC<{x: number; y: number; ang: number; col: string; ink: string; fingers?: boolean}> = ({x, y, ang, col, ink, fingers = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`}>
    <path d="M -9 -9 Q 4 -13 11 -4 Q 17 4 6 9 Q -6 13 -11 4 Q -13 -4 -9 -9 Z" fill={col} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
    <path d="M -8 2 Q -16 0 -15 -7" fill="none" stroke={ink} strokeWidth={2.6} strokeLinecap="round" />
    {fingers && <>
      <path d="M -2 -5 Q 5 -6 8 -1" fill="none" stroke={ink} strokeWidth={1.3} opacity={0.45} strokeLinecap="round" />
      <path d="M 0 3 Q 6 2 8 6" fill="none" stroke={ink} strokeWidth={1.3} opacity={0.4} strokeLinecap="round" />
    </>}
    <path d="M -6 -5 Q 0 -8 5 -5" fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.22} strokeLinecap="round" />
  </g>
);

/** shoe with sole, toe cap and lace; sole sits exactly on the foot target */
const Shoe: React.FC<{x: number; y: number; ang: number; col: string; ink: string}> = ({x, y, ang, col, ink}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang * 0.22})`}>
    <path d="M -14 -4 Q -15 -13 0 -13 Q 12 -13 19 -7 Q 25 -3 24 0 L 22 0 Q 20 3 12 3 L -10 3 Q -15 1 -14 -4 Z" fill={col} stroke={ink} strokeWidth={3.2} strokeLinejoin="round" />
    <path d="M -13 1 L 23 1 L 22 3 Q 20 4 12 4 L -10 4 Q -13 3 -13 1 Z" fill={ink} opacity={0.85} />
    <path d="M -3 -11 Q 8 -11 15 -5" stroke="#fff" strokeWidth={1.6} opacity={0.2} fill="none" />
    <path d="M 0 -8 L 2 -4 M 5 -8 L 7 -4" stroke={ink} strokeWidth={1.3} opacity={0.5} />
  </g>
);

/** scarf: knot plus two ribbons with fringed ends, driven by wind and follow-through */
const Scarf: React.FC<{f: number; lift: number; wind: number; col: string; ink: string}> = ({f, lift, wind, col, ink}) => {
  const ribbon = (len: number, phase: number, thick: number) => {
    const N = 6, pts: P[] = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const x = -2 - t * len - Math.sin(f * 0.09 + i * 0.7 + phase) * 9 * t;
      const y = -254 + t * (16 - lift * 50 + phase * 4) + Math.cos(f * 0.11 + i * 0.9 + phase) * (4 + 9 * t) * (0.35 + wind) - t * t * 15;
      pts.push([x, y]);
    }
    const top = pts.map((p, i) => [p[0], p[1] - thick * (1 - (i / N) * 0.7)] as P);
    const bot = pts.map((p, i) => [p[0], p[1] + thick * (1 - (i / N) * 0.7)] as P).reverse();
    return {d: crPath([...top, ...bot]) + ' Z', end: pts[N]};
  };
  const a = ribbon(98, 0, 12), b = ribbon(64, 1.9, 8.5);
  return (
    <g>
      <path d={b.d} fill={col} stroke={ink} strokeWidth={3.6} strokeLinejoin="round" opacity={0.92} />
      <path d={a.d} fill={col} stroke={ink} strokeWidth={4} strokeLinejoin="round" />
      <path d={crPath([[0, -258], [-10, -252], [-2, -244], [10, -250], [2, -258]])} fill={col} stroke={ink} strokeWidth={3.2} strokeLinejoin="round" />
      {/* fringe */}
      {[-1, 0, 1].map((k) => <path key={k} d={`M ${a.end[0]} ${a.end[1] + k * 3} l -8 ${k * 3 - 1}`} stroke={ink} strokeWidth={2.2} strokeLinecap="round" />)}
    </g>
  );
};

const Watch: React.FC<{state: 'none' | 'closed' | 'open' | 'glow'; f: number; photoFade: number; ink: string; accent: string}> = ({state, f, photoFade, ink, accent}) => {
  if (state === 'none') return null;
  const glow = state === 'glow' ? 0.55 + 0.25 * Math.sin(f * 0.35) : 0;
  return (
    <g>
      {glow > 0 && <circle r={44} fill="url(#watchGlow)" opacity={glow} />}
      <path d="M -6 -14 L -6 -26 M 6 -14 L 6 -26" stroke={ink} strokeWidth={2.4} />
      <rect x={-13} y={-27} width={26} height={4} rx={2} fill={accent} stroke={ink} strokeWidth={1.6} />
      <circle r={14} fill={accent} stroke={ink} strokeWidth={3.5} />
      <circle r={10.5} fill="none" stroke="#fff" strokeWidth={1.2} opacity={0.35} />
      <circle r={5.5} fill="#5a4420" />
      <path d="M 0 -5 L 0 -10.5 M 0 0 L 5 2" stroke="#5a4420" strokeWidth={1.2} opacity={0.7} />
      {state === 'open' && <g transform="translate(14 -6) rotate(28)">
        <ellipse rx={15} ry={17} fill={accent} stroke={ink} strokeWidth={3.5} />
        <ellipse rx={10} ry={12} fill="#f4e6c4" />
        <circle cx={0} cy={-1} r={6} fill="#7a6a58" opacity={1 - photoFade * 0.95} />
        <path d="M -5 5 Q 0 2 5 5" stroke="#7a6a58" strokeWidth={2} opacity={1 - photoFade * 0.95} fill="none" />
      </g>}
      <path d="M -9 11 Q -21 24 -11 36" stroke={ink} strokeWidth={2.4} fill="none" opacity={0.55} strokeLinecap="round" />
      <path d="M -4 12 Q -16 25 -6 37" stroke="#ffd9a0" strokeWidth={1.4} fill="none" opacity={0.4} strokeLinecap="round" />
    </g>
  );
};

/** designed head: jawed face, layered hair, anime eyes, shaped brows and mouth */
const Head: React.FC<{
  f: number; expr: Expr; blink: number; gaze: [number, number]; mouthOpen: number; rot: number;
  pal: Palette; detail: 'full' | 'simple'; cap?: boolean; light: number; hairStyle: 'bob' | 'short' | 'pony';
}> = ({f, expr, blink, gaze, mouthOpen, rot, pal, detail, cap, light, hairStyle}) => {
  const ink = pal.ink;
  const brow = BROW[expr];
  const open = 1 - blink * 0.96;
  const iris = pal.iris ?? '#5a7a4a';
  const swoosh = Math.sin(f * 0.06) * 2.5;
  const eye = (side: 1 | -1) => {
    const cx = side * 12.5;
    return (
      <g key={side} transform={`translate(${cx} 2)`}>
        <g transform={`scale(1 ${Math.max(0.05, open)})`}>
          <path d="M -9.5 0.5 Q -6 -8.5 4 -7 Q 10 -5 9.5 1 Q 8 8 -1 8 Q -8 7 -9.5 0.5 Z" fill="#fff" stroke={ink} strokeWidth={2.1} strokeLinejoin="round" />
          <ellipse cx={gaze[0] * 2.2} cy={gaze[1] * 2} rx={4.3} ry={5.6} fill={iris} />
          <ellipse cx={gaze[0] * 2.2} cy={0.8 + gaze[1] * 2} rx={2.5} ry={3.4} fill={ink} />
          <ellipse cx={gaze[0] * 2.2} cy={-2.2 + gaze[1] * 2} rx={1.5} ry={1.7} fill="#fff" />
          <circle cx={gaze[0] * 2.2 + 2.2} cy={2.6 + gaze[1] * 2} r={0.9} fill="#fff" opacity={0.8} />
          <path d="M -9.5 0.5 Q -6 -8.5 4 -7 Q 10 -5 9.5 1" fill="none" stroke={ink} strokeWidth={3} strokeLinecap="round" />
          {detail === 'full' && <path d={`M ${side * 8} -2 l ${side * 5} -3`} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />}
        </g>
        {open < 0.2 && <path d="M -9 1 Q 0 6 9 1" fill="none" stroke={ink} strokeWidth={2.6} strokeLinecap="round" />}
        {/* shaped brow: a filled tapered wedge */}
        <path
          d={`M ${-9} ${-11 - brow[0] * 0.4} Q 0 ${-14.5 - brow[0] * 0.55} ${9} ${-11 - brow[0] * 0.4 + (side > 0 ? brow[2] : brow[1]) * 0.28} Q 0 ${-11.5 - brow[0] * 0.5} ${-9} ${-8 - brow[0] * 0.4} Z`}
          fill={ink} opacity={0.92} />
      </g>
    );
  };
  return (
    <g transform={`rotate(${rot})`}>
      {/* back hair */}
      {hairStyle !== 'short' && <path d={`M -34 -8 C -38 -36 -20 -48 0 -48 C 22 -48 38 -34 34 -6 C 32 12 30 24 24 30 C 18 20 18 6 16 -2 L -16 -2 C -18 8 -20 22 -26 30 C -32 22 -32 10 -34 -8 Z`} fill={pal.hair} stroke={ink} strokeWidth={3.4} strokeLinejoin="round" />}
      {hairStyle === 'pony' && <path d={`M 26 -18 Q 46 -14 ${44 + swoosh} 8 Q 42 24 36 30 Q 40 12 34 0 Q 30 -10 22 -6 Z`} fill={pal.hair} stroke={ink} strokeWidth={3} strokeLinejoin="round" />}
      {/* ears */}
      <ellipse cx={-31} cy={6} rx={6} ry={7.5} fill={pal.skin} stroke={ink} strokeWidth={3} transform="rotate(-12 -31 6)" />
      {detail === 'full' && <ellipse cx={31} cy={6} rx={6} ry={7.5} fill={pal.skin} stroke={ink} strokeWidth={3} transform="rotate(12 31 6)" />}
      {/* face */}
      <path d="M -31 -4 C -31 -30 -18 -38 0 -38 C 18 -38 31 -30 31 -4 C 31 10 25 22 13 28 C 6.5 31 -6.5 31 -13 28 C -25 22 -31 10 -31 -4 Z" fill={pal.skin} stroke={ink} strokeWidth={4.4} strokeLinejoin="round" />
      {/* cheek / jaw shading + rim */}
      <path d="M -30 0 C -29 14 -20 25 -9 29 L -15 30 C -26 25 -32 14 -32 0 Z" fill="#c98a62" opacity={0.18} />
      <path d="M 29 -6 C 30 12 20 27 5 31" fill="none" stroke="#ffe0b8" strokeWidth={3} opacity={0.35 * light} strokeLinecap="round" />
      {/* front hair */}
      <path d={`M -32 -2 C -34 -32 -16 -44 3 -43 C 25 -42 33 -26 31 -4 C 27 -17 19 -22 11 -20 C 4 -18 0 -12 -3 -6 C -7 -14 -13 -18 -19 -15 C -24 -12 -27 -6 -32 -2 Z`} fill={pal.hair} stroke={ink} strokeWidth={3.2} strokeLinejoin="round" />
      <path d={`M -18 -27 C -8 -37 8 -39 20 -31`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.14} strokeLinecap="round" />
      {/* ahoge */
      }
      <path d={`M 2 -43 Q ${6 + swoosh} -54 ${14 + swoosh} -50 Q ${7 + swoosh} -50 5 -41`} fill={pal.hair} stroke={ink} strokeWidth={2.2} strokeLinejoin="round" />
      {cap && <>
        <path d="M -33 -14 Q -34 -42 2 -43 Q 34 -43 33 -14 Q 10 -24 -33 -14 Z" fill={pal.coatDark} stroke={ink} strokeWidth={4} strokeLinejoin="round" />
        <path d="M -33 -14 Q -52 -12 -57 -4 Q -30 -9 -20 -11" fill={pal.coatDark} stroke={ink} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={0} cy={-40} r={3.4} fill={pal.accent} stroke={ink} strokeWidth={1.6} />
      </>}
      {eye(-1)}
      {eye(1)}
      {/* nose + mouth */}
      <path d="M 1 12 Q 4.5 16 0 17" stroke={ink} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d={MOUTH[expr]} stroke={ink} strokeWidth={3} fill={mouthOpen > 0.5 ? '#4a1f26' : 'none'} strokeLinecap="round" strokeLinejoin="round" />
      {mouthOpen > 0.5 && <path d={MOUTH[expr]} stroke={ink} strokeWidth={1.4} fill="none" opacity={0.5} transform="translate(0 -1.4)" />}
      {detail === 'full' && <>
        <ellipse cx={-20} cy={15} rx={5.5} ry={2.8} fill={pal.blush ?? '#e07a6a'} opacity={0.28} />
        <ellipse cx={20} cy={15} rx={5.5} ry={2.8} fill={pal.blush ?? '#e07a6a'} opacity={0.28} />
      </>}
    </g>
  );
};

export const Figure: React.FC<Pose & {f: number}> = (p) => {
  const f = p.f;
  const pal = p.palette ?? MIRA;
  const sc = p.scale ?? 1;
  const sx = p.sx ?? 1, sy = p.sy ?? 1;
  const breathe = p.breathe ?? Math.sin(f * 0.055) * 1.6;
  const blinkV = p.blink ?? 0;
  const expr = p.expr ?? 'neutral';
  const gaze = p.gaze ?? [0, 0];
  const detail = p.detail ?? 'full';
  const smear = p.smear ?? 0;
  const light = p.light ?? 0.35;
  const hipY = -142 + breathe * 0.3;
  const shY = -248 + breathe;
  const headY = -298 + (p.headDY ?? 0) + breathe * 0.6;
  const [hLX, hLY] = p.handL ?? [-26, -160];
  const [hRX, hRY] = p.handR ?? [26, -160];
  const [fLX, fLY] = p.footL ?? [-18, 0];
  const [fRX, fRY] = p.footR ?? [18, 0];
  const legL = ik(0, hipY, fLX, fLY, 72, 74, 1);
  const legR = ik(0, hipY, fRX, fRY, 72, 74, -1);
  const armL = ik(-20, shY, hLX, hLY, 54, 52, 1);
  const armR = ik(20, shY, hRX, hRY, 54, 52, -1);
  const ink = pal.ink;
  const angFrom = (k: P, b: P) => (Math.atan2(b[1] - k[1], b[0] - k[0]) * 180) / Math.PI;
  const shadowW = 56 * (1 - clamp(-p.y / 400, 0, 0.2));
  const hem = hipY + 46;

  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${p.rot ?? 0}) scale(${sc * sx} ${sc * sy})`}>
      <ellipse cx={0} cy={3} rx={shadowW} ry={8} fill="#000" opacity={0.22} />
      <ellipse cx={-8} cy={2} rx={shadowW * 0.5} ry={4.5} fill="#000" opacity={0.14} />
      {/* back arm + back leg */}
      <Limb a={[-20, shY]} k={[armL.kx, armL.ky]} b={[armL.fx, armL.fy]} w={15} col={pal.coatDark} ink={ink} shade />
      <Limb a={[0, hipY]} k={[legL.kx, legL.ky]} b={[legL.fx, legL.fy]} w={17} col={pal.trouser} ink={ink} />
      <Shoe x={legL.fx} y={legL.fy} ang={angFrom([legL.kx, legL.ky], [legL.fx, legL.fy])} col={pal.shoe} ink={ink} />
      <Scarf f={f} lift={p.scarf ?? 0} wind={p.wind ?? 0} col={pal.scarf} ink={ink} />
      {/* coat */}
      <path
        d={`M -24 ${shY - 2} C -15 ${shY - 17} 14 ${shY - 17} 24 ${shY - 2} C 28 ${hipY + 6} 27 ${hipY + 30} 31 ${hem} C 18 ${hem + 14} -16 ${hem + 14} -31 ${hem} C -27 ${hipY + 30} -28 ${hipY + 6} -24 ${shY - 2} Z`}
        fill={pal.coat} stroke={ink} strokeWidth={4.6} strokeLinejoin="round" />
      {/* cel shadow */}
      <path d={`M -24 ${shY - 2} C -17 ${shY - 13} -9 ${shY - 16} -5 ${shY - 16} L -8 ${hem - 2} C -16 ${hem + 2} -24 ${hem + 1} -31 ${hem} C -27 ${hipY + 30} -28 ${hipY + 6} -24 ${shY - 2} Z`} fill={pal.coatDark} opacity={0.42} />
      {/* warm rim */}
      <path d={`M 23 ${shY} C 26 ${hipY} 28 ${hipY + 26} 30 ${hem - 2}`} fill="none" stroke="#ffd9a0" strokeWidth={3} opacity={0.34 * light} strokeLinecap="round" />
      {/* collar + lapel */}
      <path d={`M -19 ${shY - 7} L -6 ${shY + 8} L 0 ${shY - 9} L 6 ${shY + 8} L 19 ${shY - 7}`} fill={pal.coatDark} stroke={ink} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M -19 ${shY - 7} L -6 ${shY + 8} L -2 ${shY - 4} Z`} fill={pal.coat} opacity={0.6} />
      {/* belt */}
      <path d={`M -28 ${hipY + 18} C -14 ${hipY + 24} 14 ${hipY + 24} 28 ${hipY + 18} L 28.5 ${hipY + 27} C 14 ${hipY + 33} -14 ${hipY + 33} -28.5 ${hipY + 27} Z`} fill={pal.coatDark} stroke={ink} strokeWidth={2.6} strokeLinejoin="round" />
      <rect x={-6} y={hipY + 19} width={12} height={11} rx={2} fill={pal.accent} stroke={ink} strokeWidth={2} />
      {/* pocket + folds */}
      <path d={`M 6 ${hipY + 34} q 10 6 0 12`} fill="none" stroke={ink} strokeWidth={1.6} opacity={0.35} />
      <path d={`M -12 ${hem - 10} q 4 8 0 14 M 10 ${hem - 8} q -4 8 0 13`} fill="none" stroke={pal.coatDark} strokeWidth={2.4} opacity={0.7} strokeLinecap="round" />
      {/* buttons */}
      {[4, 12].map((dy) => <circle key={dy} cx={-1} cy={hipY + dy + 2} r={2.6} fill={ink} opacity={0.55} />)}
      {/* neck */}
      <path d={`M -8 ${shY - 14} Q 0 ${shY - 20} 8 ${shY - 14} L 8 ${shY + 5} Q 0 ${shY + 10} -8 ${shY + 5} Z`} fill={pal.skin} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M -7 ${shY - 6} Q 0 ${shY - 1} 7 ${shY - 6}`} fill="none" stroke="#c98a62" strokeWidth={2} opacity={0.35} />
      {/* front leg */}
      <Limb a={[0, hipY]} k={[legR.kx, legR.ky]} b={[legR.fx, legR.fy]} w={17} col={pal.trouser} ink={ink} hi="#9aa8c0" />
      <Shoe x={legR.fx} y={legR.fy} ang={angFrom([legR.kx, legR.ky], [legR.fx, legR.fy])} col={pal.shoe} ink={ink} />
      {/* head */}
      <g transform={`translate(0 ${headY})`}>
        <Head f={f} expr={expr} blink={blinkV} gaze={gaze} mouthOpen={p.mouthOpen ?? 0} rot={p.headRot ?? 0} pal={pal} detail={detail} cap={p.cap} light={light} hairStyle={p.hairStyle ?? 'bob'} />
      </g>
      {/* front arm + held watch */}
      <Limb a={[20, shY]} k={[armR.kx, armR.ky]} b={[armR.fx, armR.fy]} w={15} col={pal.coat} ink={ink} hi="#ffe0b0" />
      <Hand x={armR.fx} y={armR.fy} ang={angFrom([armR.kx, armR.ky], [armR.fx, armR.fy])} col={pal.skin} ink={ink} fingers={detail === 'full'} />
      <g transform={`translate(${armR.fx + 4} ${armR.fy - 4}) scale(${p.watchScale ?? 1})`}>
        <Watch state={p.watch ?? 'none'} f={f} photoFade={p.photoFade ?? 0} ink={ink} accent={pal.accent} />
      </g>
      {/* sakuga smear ghost */}
      {smear > 0.05 && <>
        <path d={`M -20 ${shY} L ${armL.fx - 20 * smear} ${armL.fy - 26 * smear} L ${armL.fx + 34 * smear} ${armL.fy + 20 * smear} Z`} fill={pal.coat} opacity={0.22 * smear} />
        <path d={`M 20 ${shY} L ${armR.fx + 26 * smear} ${armR.fy - 22 * smear} L ${armR.fx - 18 * smear} ${armR.fy + 30 * smear} Z`} fill={pal.coat} opacity={0.24 * smear} />
        {Array.from({length: 5}).map((_, i) => {
          const t = rand(i + 3, Math.round(f / 2));
          return <path key={i} d={`M ${-60 - t * 90} ${-60 - rand(i, 5) * 200} L ${-130 - t * 120} ${-60 - rand(i, 6) * 200}`} stroke={pal.accent} strokeWidth={2.5} opacity={0.5 * smear} strokeLinecap="round" />;
        })}
      </>}
    </g>
  );
};
