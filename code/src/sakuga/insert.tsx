// Circular picture-in-picture "insert" bubble with a pointer line, plus the watch-mechanism close-up.
import React from 'react';
import {clamp, rand, springy} from './anim';

export const Bubble: React.FC<{
  f: number; start: number; dur: number; x: number; y: number; r: number; target: [number, number];
  children: React.ReactNode; ring?: string;
}> = ({f, start, dur, x, y, r, target, children, ring = '#e6c36a'}) => {
  const t = f - start;
  if (t < -2 || t > dur + 10) return null;
  const pop = springy(f, start, 18, 7, 1.6);
  const out = clamp((t - (dur - 8)) / 10);
  const s = clamp(pop) * (1 - out * 0.15);
  const op = clamp(pop * 2) * (1 - out);
  const ang = Math.atan2(target[1] - y, target[0] - x);
  const ex = x + Math.cos(ang) * (r + 12), ey = y + Math.sin(ang) * (r + 12);
  return (
    <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1={Math.cos(ang) * (r + 14)} y1={Math.sin(ang) * (r + 14)} x2={Math.cos(ang) * (r + 64)} y2={Math.sin(ang) * (r + 64)} stroke="#1a1620" strokeWidth={7} strokeLinecap="round" />
      <line x1={Math.cos(ang) * (r + 14)} y1={Math.sin(ang) * (r + 14)} x2={Math.cos(ang) * (r + 64)} y2={Math.sin(ang) * (r + 64)} stroke="#f0e2c0" strokeWidth={3} strokeLinecap="round" strokeDasharray="10 8" />
      <circle cx={Math.cos(ang) * (r + 66)} cy={Math.sin(ang) * (r + 66)} r={7} fill="#f0e2c0" stroke="#1a1620" strokeWidth={3} />
      <circle r={r + 10} fill="#0d0b14" opacity={0.55} />
      <clipPath id={`bubclip${Math.round(start)}`}><circle r={r} /></clipPath>
      <g clipPath={`url(#bubclip${Math.round(start)})`}>
        <circle r={r} fill="#211a22" />
        <g transform={`translate(${-r * 0.1} ${-r * 0.1}) scale(${r / 120})`}>{children}</g>
      </g>
      <circle r={r} fill="none" stroke="#1a1620" strokeWidth={12} />
      <circle r={r} fill="none" stroke={ring} strokeWidth={6} />
      <circle r={r + 10} fill="none" stroke="#1a1620" strokeWidth={4} opacity={0.8} />
      {Array.from({length: 6}).map((_, i) => (
        <circle key={i} cx={Math.cos(i * 1.1 + start) * (r + 4)} cy={Math.sin(i * 1.1 + start) * (r + 4)} r={2.5} fill="#f0e2c0" opacity={0.55} />
      ))}
    </g>
  );
};

const Gear: React.FC<{x: number; y: number; r: number; teeth: number; rot: number; col: string; spokes?: number}> = ({x, y, r, teeth, rot, col, spokes = 5}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={r} fill={col} stroke="#1a1620" strokeWidth={2.5} />
    {Array.from({length: teeth}).map((_, i) => (
      <rect key={i} x={-r * 0.09} y={-r - 4} width={r * 0.18} height={6} rx={1.5} fill={col} stroke="#1a1620" strokeWidth={1.4} transform={`rotate(${(i * 360) / teeth})`} />
    ))}
    <circle r={r * 0.28} fill="#2a2228" stroke="#1a1620" strokeWidth={2} />
    {Array.from({length: spokes}).map((_, i) => <rect key={i} x={-1.6} y={-r + 4} width={3.2} height={r - 6} fill="#2a2228" transform={`rotate(${(i * 360) / spokes})`} />)}
    <circle r={r * 0.5} fill="none" stroke="#2a2228" strokeWidth={2} opacity={0.8} />
  </g>
);

/** watch movement close-up seen inside the bubble: gears, balance wheel, crown and a thumb. */
export const WatchGears: React.FC<{f: number; press: number; t: number}> = ({f, press, t}) => {
  const spin = f * 2.2;
  const bal = Math.sin(f * 0.55) * 26;
  return (
    <g>
      <circle r={120} fill="#1c1720" />
      <circle r={104} fill="none" stroke="#3a2f2a" strokeWidth={6} />
      <Gear x={-30} y={-18} r={40} teeth={14} rot={spin} col="#c9a24a" />
      <Gear x={34} y={-34} r={26} teeth={11} rot={-spin * 1.6} col="#b78a3a" spokes={4} />
      <Gear x={28} y={30} r={34} teeth={12} rot={spin * 1.15} col="#d8b25a" />
      <Gear x={-42} y={44} r={20} teeth={9} rot={-spin * 2.1} col="#a67c34" spokes={3} />
      <g transform={`translate(-2 -58) rotate(${bal})`}>
        <circle r={26} fill="none" stroke="#e6c36a" strokeWidth={5} />
        <path d="M 0 -26 L 0 26 M -26 0 L 26 0" stroke="#e6c36a" strokeWidth={3} />
        <circle r={5} fill="#f0e2c0" />
      </g>
      <path d="M -104 0 A 104 104 0 0 1 104 0" fill="none" stroke="#6a5a3a" strokeWidth={3} opacity={0.7} />
      {/* crown on the right */}
      <g transform="translate(104 0)">
        <rect x={0} y={-16} width={20} height={32} rx={4} fill="#d8b25a" stroke="#1a1620" strokeWidth={3} />
        {Array.from({length: 4}).map((_, i) => <path key={i} d={`M 2 ${-12 + i * 8} H 18`} stroke="#1a1620" strokeWidth={2} />)}
        <rect x={-8} y={-6} width={12} height={12} fill="#8a6a2a" stroke="#1a1620" strokeWidth={2} />
      </g>
      {/* thumb */}
      <g transform={`translate(${96 + press * 18} 40) rotate(-28)`}>
        <path d="M -8 -10 Q 34 -34 60 -6 Q 76 18 40 34 Q 6 46 -10 18 Z" fill="#f2c9a0" stroke="#1a1620" strokeWidth={4} />
        <path d="M 6 -6 Q 30 -14 44 4" fill="none" stroke="#d9a880" strokeWidth={2.5} opacity={0.7} />
        <path d="M -2 10 Q 20 6 32 20" fill="none" stroke="#d9a880" strokeWidth={2.5} opacity={0.5} />
      </g>
      {press > 0.7 && <g opacity={(press - 0.7) / 0.3}>
        {Array.from({length: 7}).map((_, i) => {
          const a = rand(i, 12) * Math.PI * 2;
          return <line key={i} x1={128 + Math.cos(a) * 14} y1={Math.sin(a) * 14} x2={128 + Math.cos(a) * (26 + rand(i, 13) * 14)} y2={Math.sin(a) * (26 + rand(i, 13) * 14)} stroke="#ffe9a8" strokeWidth={3} strokeLinecap="round" />;
        })}
      </g>}
      <text x={0} y={100} textAnchor="middle" fill="#e6c36a" fontFamily="Georgia, serif" fontSize={13} letterSpacing={3} opacity={0.7}>MEMENTO MECHANICA</text>
      <g opacity={0.5}>{Array.from({length: 5}).map((_, i) => <circle key={i} cx={-80 + rand(i, 14) * 160} cy={-80 + rand(i, 15) * 160} r={1.5} fill="#ffe9a8" />)}</g>
    </g>
  );
};

/** photo of the father inside the watch lid, fading as memories are spent */
export const PhotoLocket: React.FC<{fade: number}> = ({fade}) => (
  <g>
    <circle r={112} fill="#1c1720" />
    <circle r={96} fill="#c9a24a" stroke="#1a1620" strokeWidth={5} />
    <circle r={80} fill="#f0e2c0" />
    <g opacity={1 - fade}>
      <circle cx={0} cy={-18} r={30} fill="#8a7a68" />
      <path d="M -52 64 Q -44 8 0 6 Q 44 8 52 64 Z" fill="#8a7a68" />
      <path d="M -26 -36 Q 0 -50 26 -36" fill="none" stroke="#8a7a68" strokeWidth={7} />
    </g>
    <g opacity={fade}>
      <path d="M -60 -40 L 60 40 M 60 -40 L -60 40" stroke="#b9a98a" strokeWidth={3} opacity={0.5} />
      {Array.from({length: 5}).map((_, i) => <circle key={i} cx={Math.sin(i * 2 + fade * 9) * 50} cy={Math.cos(i * 3 + fade * 7) * 40} r={2 + rand(i, 16) * 2} fill="#e6c36a" opacity={0.4} />)}
    </g>
    <circle r={80} fill="none" stroke="#1a1620" strokeWidth={3} />
  </g>
);
