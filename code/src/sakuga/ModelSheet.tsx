// Character asset sheet: 9 expressions + 5 key poses, rendered from the production rig.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Figure, MIRA, type Expr, type Pose} from './char';

const EXPRS: Expr[] = ['neutral', 'sad', 'shock', 'determined', 'smile', 'empty', 'warm', 'gasp', 'strain'];
const POSES: {label: string; pose: Partial<Pose>}[] = [
  {label: 'walk contact', pose: {footL: [-40, 0], footR: [34, -14], handL: [-8, -170], handR: [26, -190], scarf: 0.4}},
  {label: 'run', pose: {footL: [-52, -26], footR: [46, 0], handL: [-50, -210], handR: [50, -210], scarf: 0.9, wind: 0.9}},
  {label: 'slipping', pose: {rot: -62, sx: 1.06, sy: 0.92, footL: [36, -20], footR: [-14, -46], handL: [-46, -120], handR: [58, -104], expr: 'shock', mouthOpen: 1, scarf: 0.9}},
  {label: 'decision', pose: {handR: [46, -202], handL: [-30, -160], watch: 'open', watchScale: 1.9, expr: 'strain', headRot: 10, scarf: 0.3}},
  {label: 'warm', pose: {handL: [-34, -190], handR: [34, -190], expr: 'warm', scarf: 0.5, wind: 0.5}},
];

const Cell: React.FC<{x: number; y: number; label: string; children: React.ReactNode}> = ({x, y, label, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-140} y={-260} width={280} height={330} rx={16} fill="#0d1018" stroke="#2a3040" strokeWidth={2} />
    <g transform="translate(0 34) scale(0.62)">{children}</g>
    <text x={0} y={62} textAnchor="middle" fill="#cfd6e4" fontFamily="Segoe UI, sans-serif" fontSize={17} letterSpacing={2}>{label}</text>
  </g>
);

export const ModelSheet: React.FC = () => {
  const f = 0;
  const base = {f, x: 0, y: 0, expr: 'neutral' as Expr, blink: 0, gaze: [0, 0] as [number, number], scarf: 0.25, wind: 0.3, palette: MIRA, handL: [-30, -165] as [number, number], handR: [30, -170] as [number, number], footL: [-22, 0] as [number, number], footR: [22, 0] as [number, number]};
  return (
    <AbsoluteFill style={{backgroundColor: '#070910'}}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <text x={540} y={92} textAnchor="middle" fill="#f0e2c0" fontFamily="Georgia, serif" fontSize={40} letterSpacing={10}>THE LAST MINUTE</text>
        <text x={540} y={130} textAnchor="middle" fill="#8a93a8" fontFamily="Segoe UI, sans-serif" fontSize={19} letterSpacing={5}>CHARACTER SHEET · MIRA</text>
        {/* expressions */}
        {EXPRS.map((e, i) => (
          <Cell key={e} x={180 + (i % 3) * 360} y={370 + Math.floor(i / 3) * 300} label={e.toUpperCase()}>
            <Figure {...base} expr={e} mouthOpen={e === 'shock' || e === 'gasp' ? 1 : 0} />
          </Cell>
        ))}
        {/* poses */}
        {POSES.map((p, i) => (
          <Cell key={p.label} x={180 + (i % 3) * 360} y={1300 + Math.floor(i / 3) * 300} label={p.label.toUpperCase()}>
            <Figure {...base} {...p.pose} />
          </Cell>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
