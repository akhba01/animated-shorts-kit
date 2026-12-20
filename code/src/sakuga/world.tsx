// Multi-plane parallax station world: sky, city, station canopy, tracks + train, platform, rain.
import React from 'react';
import {clamp, rand} from './anim';

export type Cam = {x: number; y: number; z: number};

export const Layer: React.FC<{p: number; cam: Cam; children: React.ReactNode}> = ({p, cam, children}) => {
  const z = 1 + (cam.z - 1) * p;
  const cx = 540 + (cam.x - 540) * p;
  const cy = 960 + (cam.y - 960) * p;
  return <g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
};

const INK = '#14111c';
const WARM = '#ffb45e';

export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#0e1430" /><stop offset="0.45" stopColor="#332f52" /><stop offset="0.72" stopColor="#6b4656" /><stop offset="0.86" stopColor="#a35f4c" /><stop offset="1" stopColor="#c9805a" />
    </linearGradient>
    <radialGradient id="horizon"><stop offset="0" stopColor="#ffb46a" stopOpacity="0.85" /><stop offset="0.5" stopColor="#e07a5a" stopOpacity="0.35" /><stop offset="1" stopColor="#e07a5a" stopOpacity="0" /></radialGradient>
    <radialGradient id="lampGlow"><stop offset="0" stopColor="#ffe0a8" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffb45e" stopOpacity="0.45" /><stop offset="1" stopColor="#ffb45e" stopOpacity="0" /></radialGradient>
    <radialGradient id="moonGlow"><stop offset="0" stopColor="#e8ecff" stopOpacity="0.7" /><stop offset="1" stopColor="#8ea0e8" stopOpacity="0" /></radialGradient>
    <radialGradient id="watchGlow"><stop offset="0" stopColor="#ffe9a8" stopOpacity="0.9" /><stop offset="0.5" stopColor="#ffc24e" stopOpacity="0.35" /><stop offset="1" stopColor="#ffc24e" stopOpacity="0" /></radialGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#bfe6e2" stopOpacity="0.28" /><stop offset="0.5" stopColor="#7fb8c2" stopOpacity="0.12" /><stop offset="1" stopColor="#bfe6e2" stopOpacity="0.3" />
    </linearGradient>
    <linearGradient id="trainSide" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2c3a4a" /><stop offset="0.5" stopColor="#1f2b38" /><stop offset="1" stopColor="#141a24" />
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#3a3344" /><stop offset="1" stopColor="#191624" />
    </linearGradient>
    <linearGradient id="vignette" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#05040a" stopOpacity="0.55" /><stop offset="0.25" stopColor="#05040a" stopOpacity="0" /><stop offset="0.78" stopColor="#05040a" stopOpacity="0" /><stop offset="1" stopColor="#05040a" stopOpacity="0.7" />
    </linearGradient>
  </defs>
);

export const Sky: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-900} y={-600} width={2880} height={3000} fill="url(#sky)" />
    <ellipse cx={300} cy={1080} rx={900} ry={420} fill="url(#horizon)" />
    <circle cx={820} cy={330} r={150} fill="url(#moonGlow)" />
    <circle cx={820} cy={330} r={46} fill="#e6e8f5" opacity={0.85} />
    {Array.from({length: 16}).map((_, i) => <circle key={i} cx={rand(i, 2) * 1300 - 110} cy={rand(i, 3) * 520 + 40} r={rand(i, 4) * 1.8 + 0.6} fill="#dfe4ff" opacity={0.35 + rand(i, 5) * 0.4} />)}
    {Array.from({length: 6}).map((_, i) => {
      const x = ((rand(i, 9) * 1600 + f * (0.15 + rand(i, 10) * 0.2)) % 1700) - 300;
      const y = 240 + rand(i, 11) * 420;
      return <path key={i} d={`M ${x} ${y} q 14 -8 28 0 q -14 6 -28 0`} fill="#1a1a2c" opacity={0.55} />;
    })}
  </g>
);

export const FarCity: React.FC = () => (
  <g>
    {Array.from({length: 22}).map((_, i) => {
      const x = -500 + i * 110 + rand(i, 12) * 30;
      const h = 120 + rand(i, 13) * 260;
      const w = 70 + rand(i, 14) * 50;
      return <rect key={i} x={x} y={1120 - h} width={w} height={h + 40} fill="#1b1d33" opacity={0.9} />;
    })}
    {/* distant clock tower silhouette */}
    <g transform="translate(1240 0)">
      <rect x={-46} y={600} width={92} height={540} fill="#171a2d" />
      <path d="M -46 600 L 0 500 L 46 600 Z" fill="#171a2d" />
      <circle cx={0} cy={720} r={34} fill="#2a2c44" stroke="#3d3f5c" strokeWidth={3} />
    </g>
    {Array.from({length: 40}).map((_, i) => <rect key={'w' + i} x={-460 + rand(i, 20) * 1400} y={880 + rand(i, 21) * 220} width={5} height={7} fill={WARM} opacity={0.25 + rand(i, 22) * 0.4} />)}
  </g>
);

export const MidCity: React.FC<{f: number}> = ({f}) => (
  <g>
    {[-400, -120, 160, 460, 760, 1080, 1400].map((x, i) => {
      const h = 260 + rand(i, 30) * 180, w = 250 + rand(i, 31) * 90;
      return <g key={i}>
        <rect x={x} y={1200 - h} width={w} height={h + 60} fill="#20223a" />
        <rect x={x} y={1200 - h} width={w} height={12} fill="#2c2f4c" />
        {Array.from({length: 4}).map((_, r) => Array.from({length: 3}).map((_, c) => {
          const lit = rand(i * 20 + r * 3 + c, 32) > 0.45;
          return <rect key={`${r}-${c}`} x={x + 30 + c * 70} y={1200 - h + 40 + r * 60} width={26} height={34} fill={lit ? WARM : '#2a2c44'} opacity={lit ? 0.55 + 0.2 * Math.sin(f * 0.04 + r + c) : 0.7} />;
        }))}
      </g>;
    })}
  </g>
);

export const Station: React.FC<{f: number; clockAngle: number; clockGlow: number}> = ({f, clockAngle, clockGlow}) => (
  <g>
    {/* canopy */}
    <path d="M -700 300 L 1800 300 L 1800 210 Q 1800 190 1780 190 L -680 190 Q -700 190 -700 210 Z" fill="#232433" stroke={INK} strokeWidth={5} />
    <path d="M -700 300 L 1800 300 L 1800 330 L -700 330 Z" fill="#2e2f44" opacity={0.9} />
    {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${-700 + i * 210} 330 L ${-640 + i * 210} 300`} stroke="#3a3b52" strokeWidth={5} />)}
    {/* pillars */}
    {[-120, 300, 720, 1140, 1560].map((x, i) => (
      <g key={i}>
        <rect x={x - 22} y={330} width={44} height={1190} fill="#2a2b3c" stroke={INK} strokeWidth={4} />
        <rect x={x - 34} y={330} width={68} height={22} fill="#383a52" stroke={INK} strokeWidth={4} />
        <rect x={x - 34} y={1490} width={68} height={24} fill="#383a52" stroke={INK} strokeWidth={4} />
        <path d={`M ${x - 8} 352 L ${x - 8} 1480`} stroke="#3e405c" strokeWidth={5} opacity={0.7} />
      </g>
    ))}
    {/* hanging lamps */}
    {[100, 520, 940, 1360].map((x, i) => (
      <g key={i}>
        <path d={`M ${x} 330 L ${x} 400`} stroke={INK} strokeWidth={4} />
        <path d={`M ${x - 26} 400 L ${x + 26} 400 L ${x + 18} 430 L ${x - 18} 430 Z`} fill="#3a3a4a" stroke={INK} strokeWidth={4} />
        <ellipse cx={x} cy={432} rx={17} ry={5} fill="#ffe0a8" />
        <circle cx={x} cy={470} r={120} fill="url(#lampGlow)" opacity={0.5 + 0.08 * Math.sin(f * 0.07 + i)} />
      </g>
    ))}
    {/* small clock face on the canopy (background dressing) */}
    <g transform="translate(940 470)" opacity={0.55}>
      <circle r={62} fill="#20212f" stroke={INK} strokeWidth={5} />
      <circle r={52} fill="#cfc6ae" stroke="#3a3a4a" strokeWidth={4} />
      {Array.from({length: 12}).map((_, i) => <rect key={i} x={-2} y={-46} width={4} height={9} fill={INK} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-30} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${(-clockAngle * 180 / Math.PI) % 360})`} />
      <line x1={0} y1={0} x2={0} y2={-42} stroke={INK} strokeWidth={4} strokeLinecap="round" transform={`rotate(${(-clockAngle * 12) % 360})`} />
      <circle r={5} fill={INK} />
      {clockGlow > 0 && <circle r={80} fill="url(#watchGlow)" opacity={clockGlow * 0.6} />}
    </g>
    {/* waiting room glass wall */}
    <g>
      <rect x={1020} y={1080} width={340} height={440} fill="#262838" stroke={INK} strokeWidth={5} />
      <rect x={1036} y={1096} width={308} height={408} fill="url(#glass)" stroke="#8fb8bc" strokeWidth={3} opacity={0.9} />
      <path d="M 1036 1300 H 1344 M 1190 1096 V 1504" stroke="#8fb8bc" strokeWidth={6} opacity={0.7} />
      <text x={1190} y={1060} textAnchor="middle" fill="#c9c2b0" fontFamily="Georgia, serif" fontSize={26} letterSpacing={4}>WAITING ROOM</text>
    </g>
    {/* sign */}
    <g transform="translate(320 560)">
      <rect x={-120} y={-34} width={240} height={68} rx={6} fill="#1d1e2c" stroke={INK} strokeWidth={4} />
      <text x={0} y={10} textAnchor="middle" fill="#e9e0c8" fontFamily="Georgia, serif" fontSize={30} letterSpacing={6}>STATION 9</text>
    </g>
  </g>
);

export const Tracks: React.FC = () => (
  <g>
    <rect x={-900} y={1360} width={2880} height={160} fill="#15151f" />
    {Array.from({length: 26}).map((_, i) => <rect key={i} x={-800 + i * 110} y={1382} width={80} height={16} fill="#2a2620" />)}
    <rect x={-900} y={1390} width={2880} height={8} fill="#4a4438" />
    <rect x={-900} y={1428} width={2880} height={8} fill="#3a352c" />
    <rect x={-900} y={1356} width={2880} height={20} fill="#2c2c36" />
    <rect x={-900} y={1376} width={2880} height={6} fill="#8a7a5a" opacity={0.35} />
  </g>
);

export const Train: React.FC<{x: number; f: number; warm?: number}> = ({x, f, warm = 0}) => (
  <g transform={`translate(${x} 0)`}>
    {[0, 620, 1240].map((off, i) => (
      <g key={i} transform={`translate(${off} 0)`}>
        <rect x={0} y={1000} width={600} height={360} rx={22} fill="url(#trainSide)" stroke={INK} strokeWidth={6} />
        <rect x={12} y={1014} width={576} height={34} rx={10} fill="#3a4a5a" />
        <rect x={0} y={1330} width={600} height={40} fill="#0f1218" />
        {Array.from({length: 5}).map((_, w) => (
          <g key={w}>
            <rect x={34 + w * 110} y={1070} width={78} height={92} rx={8} fill={WARM} opacity={0.34 + warm * 0.3 + 0.05 * Math.sin(f * 0.05 + w)} stroke={INK} strokeWidth={4} />
            <rect x={34 + w * 110} y={1070} width={78} height={92} rx={8} fill="url(#glass)" />
            <path d={`M ${34 + w * 110} 1170 h 78`} stroke={INK} strokeWidth={4} />
          </g>
        ))}
        <rect x={20} y={1190} width={560} height={6} fill={WARM} opacity={0.5} />
        <g transform="translate(300 1250)">
          <rect x={-56} y={0} width={112} height={120} rx={6} fill="#2a3642" stroke={INK} strokeWidth={5} />
          <path d="M -56 100 H 56" stroke={INK} strokeWidth={4} />
          <rect x={-40} y={14} width={80} height={60} rx={4} fill="#9ec3c0" opacity={0.35} />
        </g>
        <circle cx={110} cy={1370} r={30} fill="#1a1a22" stroke={INK} strokeWidth={6} />
        <circle cx={110} cy={1370} r={10} fill="#4a4438" />
        <circle cx={490} cy={1370} r={30} fill="#1a1a22" stroke={INK} strokeWidth={6} />
        <circle cx={490} cy={1370} r={10} fill="#4a4438" />
        <circle cx={40} cy={1090} r={9} fill="#ffe0a8" opacity={0.9} />
      </g>
    ))}
  </g>
);

export const Platform: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-900} y={1400} width={2880} height={1300} fill="url(#floor)" />
    <rect x={-900} y={1400} width={2880} height={14} fill="#d8b06a" opacity={0.75} />
    <rect x={-900} y={1414} width={2880} height={8} fill="#6a5a46" opacity={0.7} />
    {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${-700 + i * 220} 1920 L ${-380 + i * 190} 1414`} stroke="#2a2634" strokeWidth={3} opacity={0.6} />)}
    {[1480, 1600, 1740, 1900].map((y, i) => <path key={i} d={`M -900 ${y} L 1980 ${y}`} stroke="#2a2634" strokeWidth={3} opacity={0.5} />)}
    {/* puddles + reflections */}
    <ellipse cx={300} cy={1650} rx={210} ry={34} fill="#0c0c18" opacity={0.65} />
    <ellipse cx={300} cy={1650} rx={170} ry={20} fill="#ffb45e" opacity={0.12} />
    <ellipse cx={840} cy={1760} rx={260} ry={40} fill="#0c0c18" opacity={0.6} />
    <ellipse cx={840} cy={1760} rx={200} ry={22} fill="#ffb45e" opacity={0.1} />
    <ellipse cx={-140} cy={1580} rx={160} ry={26} fill="#0c0c18" opacity={0.55} />
    {/* rain shimmer on puddles */}
    {Array.from({length: 18}).map((_, i) => {
      const t = (f * 0.06 + rand(i, 40));
      const cx = [300, 840, -140][i % 3] + (rand(i, 41) - 0.5) * 240;
      const cy = [1650, 1760, 1580][i % 3] + (rand(i, 42) - 0.5) * 20;
      const r = 4 + (t % 1) * 26;
      return <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.22} fill="none" stroke="#ffd9a0" strokeWidth={1.6} opacity={0.28 * (1 - (t % 1))} />;
    })}
    {/* bench */}
    <g transform="translate(220 1500)">
      <rect x={-90} y={-46} width={180} height={18} rx={5} fill="#5a4632" stroke={INK} strokeWidth={4} />
      <rect x={-90} y={-22} width={180} height={14} rx={4} fill="#4a3a2a" stroke={INK} strokeWidth={4} />
      <rect x={-78} y={-8} width={10} height={48} fill="#2a2630" />
      <rect x={68} y={-8} width={10} height={48} fill="#2a2630" />
    </g>
    {/* luggage */}
    <g transform="translate(370 1512)">
      <rect x={-22} y={-44} width={44} height={44} rx={5} fill="#6a4a32" stroke={INK} strokeWidth={4} />
      <path d="M -10 -44 v -8 h 20 v 8" fill="none" stroke={INK} strokeWidth={4} />
    </g>
    {/* passengers silhouettes */}
    {[[-60, 0.62, 3], [760, 0.55, 7], [1300, 0.5, 5]].map(([x, s, seed], i) => (
      <g key={i} transform={`translate(${x + Math.sin(f * 0.01 + i) * 6} 1502) scale(${s})`} opacity={0.85}>
        <circle cx={0} cy={-300} r={30} fill="#12121c" />
        <path d="M -22 -268 Q 0 -290 22 -268 L 26 -120 L -26 -120 Z" fill="#12121c" />
        <rect x={-16} y={-120} width={13} height={110} fill="#12121c" />
        <rect x={4} y={-120} width={13} height={110} fill="#12121c" />
        <path d="M 20 -250 Q 34 -210 28 -170" stroke="#12121c" strokeWidth={12} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);

export const GlassFront: React.FC = () => (
  <g>
    <rect x={1036} y={1096} width={308} height={408} fill="url(#glass)" opacity={0.55} />
    <path d="M 1036 1096 L 1060 1110" stroke="#eaffff" strokeWidth={8} opacity={0.35} />
    <path d="M 1080 1490 L 1320 1150" stroke="#eaffff" strokeWidth={4} opacity={0.2} />
  </g>
);

export const Rain: React.FC<{f: number; intensity: number; reverse: number; frozen?: boolean}> = ({f, intensity, reverse, frozen}) => {
  const t = frozen ? 1.7 : (f / 60) * (1 - reverse * 2);
  return (
    <g opacity={intensity}>
      {Array.from({length: 150}).map((_, i) => {
        const speed = 520 + rand(i, 50) * 500;
        const x = ((rand(i, 51) * 1500 - 200) + t * 90) % 1500;
        const y = ((rand(i, 52) * 2400 + t * speed) % 2400) - 240;
        const len = 22 + rand(i, 53) * 34;
        return <line key={i} x1={x} y1={y} x2={x + 5} y2={y + len} stroke="#cfd8ff" strokeWidth={1.5 + rand(i, 54) * 1.4} strokeLinecap="round" opacity={0.25 + rand(i, 55) * 0.35} />;
      })}
      {Array.from({length: 22}).map((_, i) => {
        const x = rand(i, 56) * 1300 - 100;
        const ph = (t * (1.5 + rand(i, 57)) + rand(i, 58)) % 1;
        return <path key={'s' + i} d={`M ${x} 1516 q -8 -10 -14 0 M ${x + 10} 1516 q 8 -8 14 0`} fill="none" stroke="#cfd8ff" strokeWidth={2} opacity={0.35 * (1 - ph)} />;
      })}
    </g>
  );
};

export const Vignette: React.FC = () => <rect x={0} y={0} width={1080} height={1920} fill="url(#vignette)" pointerEvents="none" />;

export const Grain: React.FC<{f: number}> = ({f}) => (
  <g opacity={0.06}>
    {Array.from({length: 90}).map((_, i) => {
      const x = rand(i, Math.floor(f / 2) + 1) * 1080, y = rand(i + 90, Math.floor(f / 2) + 1) * 1920;
      return <rect key={i} x={x} y={y} width={2} height={2} fill="#fff" />;
    })}
  </g>
);

/** freestanding platform clock, on the action plane so the camera can frame it exactly */
export const ClockPost: React.FC<{f: number; minutes: number; glow?: number}> = ({f, minutes, glow = 0}) => {
  const h = ((((minutes / 60) % 12) + 12) % 12) * 30;
  const m = (((minutes % 60) + 60) % 60) * 6;
  return (
    <g transform="translate(980 0)">
      <path d="M -14 1520 L -14 900 Q -14 840 0 820 Q 14 840 14 900 L 14 1520 Z" fill="#22212c" stroke={INK} strokeWidth={5} />
      <path d="M -40 1520 L 40 1520 L 28 1480 L -28 1480 Z" fill="#2a2936" stroke={INK} strokeWidth={4} />
      <path d="M -8 980 L -8 1480" stroke="#3e3d52" strokeWidth={5} opacity={0.7} />
      <g transform="translate(0 760)">
        <circle r={96} fill="#20212f" stroke={INK} strokeWidth={7} />
        <circle r={80} fill="#e9e0c8" stroke="#4a4438" strokeWidth={5} />
        {Array.from({length: 12}).map((_, i) => <rect key={i} x={-3} y={-72} width={6} height={13} fill={INK} transform={`rotate(${i * 30})`} />)}
        {Array.from({length: 60}).map((_, i) => i % 5 !== 0 && <rect key={'m' + i} x={-1} y={-72} width={2} height={5} fill={INK} opacity={0.5} transform={`rotate(${i * 6})`} />)}
        <line x1={0} y1={0} x2={0} y2={-66} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${m})`} />
        <line x1={0} y1={0} x2={0} y2={-46} stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${h})`} />
        <circle r={8} fill={INK} />
        <circle r={80} fill="none" stroke="#8a7a5a" strokeWidth={2} opacity={0.6} />
        {glow > 0 && <circle r={120} fill="url(#watchGlow)" opacity={glow * 0.7} />}
      </g>
      <text x={0} y={900} textAnchor="middle" fill="#c9c2b0" fontFamily="Georgia, serif" fontSize={20} letterSpacing={4} opacity={0.6}>STATION 9</text>
      <path d={`M -20 700 Q 0 ${690 + Math.sin(f * 0.05) * 3} 20 700`} fill="none" stroke="#3a3a4a" strokeWidth={4} />
    </g>
  );
};

export const lampAt = (i: number) => [100, 520, 940, 1360][i];
export {INK, WARM};
