// "The Last Minute" - 9:16 sakuga short: 2.5D parallax station, articulated rig, word-synced VO/captions.
import '@fontsource/archivo-black/400.css';
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender} from 'remotion';
import {WORDS, VOICE_END} from './words';
import {TOTAL, shotAt, capAt, S, FPS, type ShotName} from './story';
import {Figure, MIRA, BOY, GIRL, FATHER, type Pose} from './char';
import {Layer, Defs, Sky, FarCity, MidCity, Station, Tracks, Train, Platform, GlassFront, Rain, Vignette, Grain, ClockPost, type Cam} from './world';
import {Bubble, WatchGears, PhotoLocket} from './insert';
import {clamp, lerp, track, smoothstep, springy, blink, rand, shake, easeOut, easeInOut, easeSnap, easeOutBack} from './anim';

// ---------------- camera ----------------
// keys are [local frame, focus x, focus y, zoom]
const CAM: Record<ShotName, [number, number, number, number][]> = {
  open: [[0, 540, 1260, 1.0], [64, 552, 1240, 1.05], [142, 560, 1230, 1.12]],
  watch: [[0, 594, 1316, 2.1], [144, 594, 1316, 2.95]],
  run: [[0, 240, 1360, 1.3], [110, 920, 1360, 1.35], [122, 1000, 1420, 1.62], [194, 1010, 1450, 1.6]],
  rewind1: [[0, 1000, 1450, 1.6], [40, 340, 1320, 2.45], [110, 500, 1320, 2.2], [170, 950, 1370, 1.65], [258, 950, 1370, 1.65]],
  photo: [[0, 540, 1230, 1.0], [149, 548, 1250, 1.06]],
  cost: [[0, 560, 1160, 2.3], [176, 560, 1170, 1.9]],
  clock7: [[0, 980, 760, 2.0], [124, 980, 760, 2.1], [210, 800, 1400, 1.3], [312, 790, 1430, 1.25]],
  father: [[0, 1180, 1360, 2.0], [196, 1180, 1370, 2.15]],
  decision: [[0, 560, 1170, 2.5], [101, 560, 1300, 2.9], [170, 575, 1320, 3.2], [290, 560, 1230, 2.2]],
  turn: [[0, 560, 1280, 2.0], [10, 560, 1280, 2.05], [30, 560, 1300, 1.55], [78, 560, 1300, 1.5]],
  hug: [[0, 1100, 1360, 1.6], [146, 1160, 1400, 1.5], [206, 1120, 1380, 1.4]],
  empty: [[0, 560, 1170, 2.4], [162, 560, 1180, 1.9]],
  close: [[0, 560, 1240, 1.3], [150, 540, 1250, 0.9]],
};
const IMPACTS = [78, 408, 420, 480, 1055, 1866, 2080];
const camAt = (f: number): Cam => {
  const sh = shotAt(f);
  const keys = CAM[sh.name];
  const xs = keys.map((k) => [k[0], k[1]] as [number, number]);
  const ys = keys.map((k) => [k[0], k[2]] as [number, number]);
  const zs = keys.map((k) => [k[0], k[3]] as [number, number]);
  const sx = IMPACTS.reduce((s, at) => s + shake(f, at, 15, 7), 0);
  const sy = IMPACTS.reduce((s, at) => s + shake(f, at + 1, 10, 6), 0);
  return {x: track(sh.lf, xs, easeInOut) + sx, y: track(sh.lf, ys, easeInOut) + sy, z: track(sh.lf, zs, easeInOut)};
};

// ---------------- environment state ----------------
const minutesAt = (f: number) => {
  const t = f / FPS;
  let m = 402 + t; // starts 6:42, strikes seven around 17.6 s
  const back = (a: number, b: number, k: number) => {
    if (t <= a) return 0;
    if (t >= b) return k * (b - a);
    return k * (t - a);
  };
  m -= back(7.86, 10.0, 4.5);   // first rewind
  m -= back(31.05, 32.18, 9);   // second rewind
  if (t > 35.6) m += (t - 35.6) * 2; // time moves on
  return m;
};
const trainAt = (f: number): number => {
  const sh = shotAt(f), t = sh.lf;
  switch (sh.name) {
    case 'open': case 'watch': return -1100;
    case 'run': return track(t, [[0, 1500], [194, 720]], easeOut);
    case 'rewind1': return track(t, [[0, 720], [128, 980], [258, 980]]);
    case 'photo': case 'cost': case 'clock7': case 'father': case 'decision': return 980;
    case 'turn': return track(t, [[0, 980], [78, 1320]]);
    case 'hug': return 420;
    case 'empty': return track(t, [[0, 420], [162, -500]]);
    default: return -1100;
  }
};
const rainState = (f: number) => {
  const sh = shotAt(f);
  let reverse = 0, frozen = false, intensity = 1;
  if (sh.name === 'open') { frozen = f < 78; reverse = f >= 78 && f < 102 ? 1 : 0; }
  if (sh.name === 'rewind1') reverse = f < 600 ? 1 : 0;
  if (sh.name === 'turn') reverse = 1;
  if (sh.name === 'hug') intensity = 0.55;
  if (sh.name === 'empty' || sh.name === 'close') intensity = 0.9;
  return {reverse, frozen, intensity};
};

// ---------------- pose helpers ----------------
const foot = (q: number, stride: number, lift: number, stance = 0.58): [number, number] => {
  q = ((q % 1) + 1) % 1;
  const a = stride * stance / 2;
  if (q < stance) return [a * (1 - 2 * (q / stance)), 0];
  const k = (q - stance) / (1 - stance);
  return [-a + 2 * a * k, -Math.sin(Math.PI * k) * lift];
};
const walkFeet = (phase: number, stride = 110, lift = 20, stance = 0.58) => ({footL: foot(phase, stride, lift, stance), footR: foot(phase + 0.5, stride, lift, stance)});
const pose = (f: number, over: Partial<Pose> = {}): Pose => ({
  x: 560, y: 1520, expr: 'neutral', blink: blink(f), gaze: [0, 0], scarf: 0.15, wind: 0.2,
  handL: [-30, -165], handR: [30, -170], footL: [-22, 0], footR: [22, 0],
  watch: 'none', detail: 'full', palette: MIRA, breathe: Math.sin(f * 0.055) * 1.6, ...over,
});
const mira = (f: number, over: Partial<Pose> = {}) => <Figure f={f} {...pose(f, {hairStyle: 'bob', ...over})} />;
const boy = (f: number, over: Partial<Pose> = {}) => <Figure f={f} {...pose(f, {palette: BOY, detail: 'simple', scale: 0.9, hairStyle: 'short', cap: true, ...over})} />;
const girl = (f: number, over: Partial<Pose> = {}) => <Figure f={f} {...pose(f, {palette: GIRL, detail: 'simple', scale: 0.66, hairStyle: 'pony', ...over})} />;
const father = (f: number, over: Partial<Pose> = {}) => <Figure f={f} {...pose(f, {palette: FATHER, detail: 'simple', scale: 0.98, hairStyle: 'short', ...over})} />;

// ---------------- sakuga overlays ----------------
const SpeedLines: React.FC<{f: number; at: number; x?: number; y?: number; n?: number}> = ({f, at, x = 540, y = 1000, n = 26}) => {
  const d = f - at;
  if (d < 0 || d > 10) return null;
  const op = clamp(1 - d / 10);
  return <g opacity={op}>
    {Array.from({length: n}).map((_, i) => {
      const a = (i / n) * Math.PI * 2 + rand(i, 3) * 0.3;
      const r0 = 220 + rand(i, 4) * 160, r1 = r0 + 280 + rand(i, 5) * 420;
      return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke="#fff" strokeWidth={2 + rand(i, 6) * 5} opacity={0.4 + rand(i, 7) * 0.5} strokeLinecap="round" />;
    })}
  </g>;
};
const Impact: React.FC<{f: number; at: number; x?: number; y?: number}> = ({f, at, x, y}) => {
  const d = f - at;
  if (d < 0 || d > 8) return null;
  if (d < 2) return <g style={{mixBlendMode: 'difference'}}><rect width={1080} height={1920} fill="#fff" /></g>;
  return <><SpeedLines f={f} at={at} x={x} y={y} /><rect width={1080} height={1920} fill="#fff" opacity={0.25 * (1 - (d - 2) / 6)} /></>;
};

// ---------------- captions ----------------
const Captions: React.FC<{f: number}> = ({f}) => {
  const {width} = useVideoConfig();
  const k = width / 1080;
  const c = capAt(f);
  if (!c) return null;
  const age = f - c.a;
  const pop = clamp(springy(age, 0, 9, 8, 1.3));
  const dy = (1 - pop) * 18 * k;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1238 * k, height: 300 * k, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <div style={{
        transform: `translateY(${dy}px) scale(${0.92 + pop * 0.08})`, opacity: clamp(pop * 3),
        fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 82 * k, lineHeight: 1.08, color: '#fff', letterSpacing: 0.5 * k,
        WebkitTextStroke: `${13 * k}px #0b0a12`, paintOrder: 'stroke fill', textShadow: `0 ${5 * k}px 0 rgba(0,0,0,.45)`,
        textAlign: 'center', maxWidth: 940 * k, padding: `0 ${40 * k}px`,
      }}>{c.text}</div>
    </div>
  );
};

// ---------------- audio ----------------
const voiceEnv = (t: number) => {
  let e = 0;
  for (const w of WORDS) {
    const a = smoothstep(w.s - 0.2, w.s + 0.06, t) * (1 - smoothstep(w.e + 0.02, w.e + 0.32, t));
    if (a > e) e = a;
  }
  return e;
};
const musicVol = (f: number) => lerp(0.55, 0.15, voiceEnv(f / FPS));
const rainVol = (f: number) => {
  const r = rainState(f);
  return (r.frozen ? 0.55 : 0.4) * (r.reverse ? 0.6 : 1) * (shotAt(f).name === 'hug' ? 0.7 : 1);
};
const CUES: {f: number; src: string; v?: number}[] = [
  {f: 60, src: 'step', v: 0.3}, {f: 76, src: 'tick', v: 0.8}, {f: 78, src: 'glass', v: 0.7},
  {f: 184, src: 'tick', v: 0.85}, {f: 286, src: 'whoosh', v: 0.5},
  ...[300, 316, 332, 348, 364, 380, 396].map((f) => ({f, src: 'step', v: 0.32})),
  {f: 402, src: 'whoosh', v: 0.6}, {f: 408, src: 'impact', v: 0.9},
  {f: 470, src: 'magic', v: 0.8}, {f: 474, src: 'whoosh_out', v: 0.55}, {f: 506, src: 'tick', v: 0.8},
  {f: 656, src: 'step', v: 0.4}, {f: 820, src: 'heart', v: 0.75}, {f: 960, src: 'heart', v: 0.6},
  {f: 1052, src: 'chime', v: 0.8}, {f: 1055, src: 'train', v: 0.5}, {f: 1176, src: 'paper', v: 0.5},
  {f: 1497, src: 'tick', v: 0.5}, {f: 1563, src: 'tick', v: 0.7},
  {f: 1661, src: 'heart', v: 0.7}, {f: 1702, src: 'heart', v: 0.8}, {f: 1745, src: 'tick', v: 0.9}, {f: 1788, src: 'heart', v: 0.9},
  {f: 1860, src: 'impact', v: 1.0}, {f: 1862, src: 'magic', v: 0.9}, {f: 2072, src: 'chime', v: 0.7},
  {f: 2137, src: 'whoosh_out', v: 0.5}, {f: 2296, src: 'chime', v: 0.45},
];
const MASTER = 0.7; // headroom: the raw mix peaked at 0 dBFS (13 clipped samples)
const Sound: React.FC = () => (
  <>
    <Audio src={staticFile('05_last_minute/voice.wav')} volume={MASTER} />
    <Audio src={staticFile('05_last_minute/music.wav')} volume={(f) => MASTER * musicVol(f)} />
    <Audio src={staticFile('05_last_minute/rain.wav')} volume={(f) => MASTER * rainVol(f)} />
    {CUES.map((c, i) => (
      <Sequence key={i} from={Math.max(0, c.f)}>
        <Audio src={staticFile(`05_last_minute/sfx/${c.src}.wav`)} volume={MASTER * (c.v ?? 0.7)} />
      </Sequence>
    ))}
  </>
);

// ---------------- big watch close-up (photo shot) ----------------
const BigWatch: React.FC<{f: number; fade: number; open: number}> = ({f, fade, open}) => (
  <g transform="translate(540 1250)">
    <ellipse cx={-30} cy={150} rx={250} ry={90} fill="#b96f24" opacity={0.35} />
    <path d="M -230 300 Q -150 120 40 120 Q 220 130 250 300 Z" fill="#e8a13a" stroke="#1a1620" strokeWidth={6} />
    <ellipse cx={10} cy={190} rx={150} ry={95} fill="#f2c9a0" stroke="#1a1620" strokeWidth={6} transform="rotate(-12)" />
    <ellipse cx={-40} cy={175} rx={60} ry={34} fill="#f2c9a0" stroke="#1a1620" strokeWidth={5} transform="rotate(-30)" />
    <g transform={`translate(0 -20) rotate(${-open * 30})`}>
      <circle r={168} fill="#c9a24a" stroke="#1a1620" strokeWidth={10} />
      <circle r={146} fill="#2a2128" stroke="#1a1620" strokeWidth={5} />
      <PhotoLocket fade={fade} />
      <circle r={146} fill="none" stroke="#e6c36a" strokeWidth={3} opacity={0.6} />
      <path d="M 0 -168 L 0 -196" stroke="#1a1620" strokeWidth={12} strokeLinecap="round" />
      <circle cx={0} cy={-196} r={12} fill="#c9a24a" stroke="#1a1620" strokeWidth={5} />
    </g>
    {Array.from({length: 6}).map((_, i) => {
      const t = ((f * 0.012 + i * 0.17) % 1);
      return <circle key={i} cx={Math.sin(i * 2 + f * 0.03) * 120} cy={-120 - t * 180} r={2 + rand(i, 8) * 3} fill="#ffe9a8" opacity={(1 - t) * 0.7} />;
    })}
  </g>
);

// ---------------- scene ----------------
type SceneOut = {actors?: React.ReactNode; ui?: React.ReactNode; warm?: number};
const Scene = ({f}: {f: number}): SceneOut => {
  const sh = shotAt(f), t = sh.lf;
  const out: SceneOut = {};
  switch (sh.name) {
    case 'open': {
      const x = track(t, [[0, 470], [64, 560]]);
      const moving = t < 64;
      const feet = walkFeet((x - 470) / 110, 110, 20);
      const click = 78;
      const k = clamp((t - click) / 14);
      out.warm = 0.08;
      out.actors = <>
        {mira(f, {
          x, footL: moving ? feet.footL : [-22, 0], footR: moving ? feet.footR : [22, 0],
          handL: moving ? [-8 - Math.sin((x - 470) / 110 * Math.PI * 2) * 28, -165] : [-34, -172],
          handR: moving ? [8 + Math.sin((x - 470) / 110 * Math.PI * 2) * 28, -165] : [34, -198],
          watch: t > click ? 'glow' : 'closed', expr: t < click ? 'neutral' : 'determined', gaze: [0.25, 0.65], headRot: 8,
          scarf: 0.2 + Math.min(0.5, (x - 470) / 160), blink: blink(f, 0),
        })}
        {/* cup shatters, then reassembles on the click */}
        <g transform="translate(250 1450)">
          <path d="M -26 0 L 26 0 L 20 34 L -20 34 Z" fill="#e9e0c8" stroke="#1a1620" strokeWidth={4} opacity={k} />
          <path d="M 24 6 Q 42 10 24 24" fill="none" stroke="#1a1620" strokeWidth={4} opacity={k} />
          {Array.from({length: 7}).map((_, i) => {
            const a = rand(i, 21) * Math.PI * 2, r = 40 + rand(i, 22) * 50;
            const sx = Math.cos(a) * r * (1 - k), sy = Math.sin(a) * r * 0.6 * (1 - k) + 20;
            return <path key={i} d={`M ${sx} ${sy} l ${10 + rand(i, 23) * 14} ${rand(i, 24) * 12 - 6} l ${rand(i, 25) * 8 - 4} ${10 + rand(i, 26) * 8} Z`} fill="#e9e0c8" stroke="#1a1620" strokeWidth={2.5} opacity={1 - k * 0.9} transform={`rotate(${rand(i, 27) * 360} ${sx} ${sy})`} />;
          })}
        </g>
      </>;
      out.ui = <><Impact f={f} at={78} x={560} y={1000} /></>;
      break;
    }
    case 'watch': {
      const press = smoothstep(38, 52, t);
      out.actors = <>
        {mira(f, {
          x: 560, expr: t > 44 ? 'determined' : 'neutral', gaze: [0.5, 0.8], headRot: 10, scarf: 0.3,
          handR: [48, -204], handL: [-32, -158], watch: t > 44 ? 'glow' : 'closed', watchScale: 2.3,
        })}
        {Array.from({length: 8}).map((_, i) => {
          const a = rand(i, 41) * Math.PI * 2, r = 60 + ((t * 2 + rand(i, 42) * 60) % 60);
          return <circle key={i} cx={596 + Math.cos(a) * r} cy={1316 + Math.sin(a) * r} r={1.5 + rand(i, 43) * 2.5} fill="#ffe9a8" opacity={press > 0.2 ? 0.7 : 0.2} />;
        })}
      </>;
      break;
    }
    case 'run': {
      const slip = S(28) - S(18);
      const x = track(t, [[0, 150], [slip, 920], [slip + 14, 975]]);
      const phase = (x - 150) / 95;
      const feet = walkFeet(phase, 95, 44, 0.4);
      const bob = Math.abs(Math.sin(phase * Math.PI * 2)) * 12;
      const fallen = t > slip + 8;
      const fp = clamp((t - slip - 8) / 16);
      const swing = Math.sin(phase * Math.PI * 2);
      out.actors = <>
        {boy(f, {
          x, y: 1520 - bob - Math.sin(fp * Math.PI) * 24, rot: fallen ? lerp(-12, -76, easeOut(fp)) : -14, sx: lerp(1, 1.06, fp), sy: lerp(1, 0.92, fp),
          footL: fallen ? [34, -18] : feet.footL, footR: fallen ? [-12, -44] : feet.footR,
          handL: fallen ? [-44, -120] : [-26 - swing * 46, -196 + Math.abs(swing) * 22],
          handR: fallen ? [56, -104] : [26 + swing * 46, -196 + Math.abs(swing) * 22],
          expr: fallen ? 'shock' : 'determined', mouthOpen: fallen ? 1 : 0, gaze: [0.5, 0], blink: fallen ? 0 : blink(f, 2),
          scarf: 0.9, wind: 0.9, smear: fallen || (t > slip - 6 && t < slip + 12) ? 1 : 0.3,
        })}
        {fallen && <g transform={`translate(${975 + (t - slip) * 2} ${1470 - Math.abs(Math.sin((t - slip) * 0.12)) * 30}) rotate(${(t - slip) * 4})`}>
          <ellipse rx={26} ry={8} fill="#6fa0c9" stroke="#1a1620" strokeWidth={3.5} />
        </g>}
      </>;
      out.ui = <><Impact f={f} at={420} x={900} y={1100} /></>;
      break;
    }
    case 'rewind1': {
      const rise = clamp(t / 38);
      const fallen = 1 - rise;
      const hop = smoothstep(150, 184, t);
      out.actors = <>
        {mira(f, {
          x: 300, expr: t < 80 ? 'strain' : 'determined', gaze: [0.7, 0.3], headRot: 8, scarf: 0.5, wind: 0.6,
          handR: [34, -198], handL: [-4, -188], watch: 'glow',
        })}
        {boy(f, {
          x: 950 + hop * 40, y: 1520 - hop * 40, rot: -76 * fallen, sy: 0.92 + rise * 0.08,
          footL: fallen > 0.5 ? [34, -18] : [22, 0], footR: fallen > 0.5 ? [-12, -44] : [-22, 0],
          handL: [lerp(-44, -30, rise), lerp(-120, -180, rise)], handR: [lerp(56, 40, rise), lerp(-104, -170, rise)],
          expr: rise > 0.5 ? 'shock' : 'gasp', blink: 0, gaze: [0.4, 0], scarf: 0.7, smear: t < 40 ? 0.7 : 0,
        })}
      </>;
      out.ui = <>
        <Bubble f={f} start={sh.a + 34} dur={64} x={790} y={520} r={140} target={[340, 1316]}>
          <WatchGears f={f} press={smoothstep(40, 56, t)} t={t} />
        </Bubble>
        <Impact f={f} at={480} x={540} y={1100} />
      </>;
      break;
    }
    case 'photo': {
      const fade = track(t, [[0, 0.18], [149, 0.95]], easeInOut);
      out.actors = <BigWatch f={f} fade={fade} open={0.6} />;
      out.warm = 0.15;
      break;
    }
    case 'cost': {
      out.actors = <>
        {mira(f, {
          x: 560, expr: 'sad', gaze: [0, -0.5], headRot: -5, scarf: -0.15, wind: 0.1,
          handR: [26, -168], watch: 'closed', blink: blink(f, 3, 260), breathe: Math.sin(f * 0.04) * 2,
        })}
        {Array.from({length: 12}).map((_, i) => {
          const p = ((t * 0.022 + i * 0.083) % 1);
          const sx = 560 + Math.sin(i * 1.7 + f * 0.04) * 60;
          const sy = 1180 - p * 170;
          return <circle key={i} cx={lerp(sx, 586, p)} cy={sy} r={2 + rand(i, 31) * 4} fill="#ffe9a8" opacity={Math.sin(p * Math.PI) * 0.75} />;
        })}
        {[[180, 900, 120], [900, 1000, 160], [760, 700, 90]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ffb45e" opacity={0.06} />)}
      </>;
      break;
    }
    case 'clock7': {
      const strike = clamp((t - 0) / 8);
      const paper = t > 124;
      out.actors = <>
        {girl(f, {
          x: 760, expr: paper ? 'sad' : 'shock', gaze: paper ? [0, 0.4] : [0, -0.9], headRot: paper ? -6 : -14,
          handL: [-26, -150], handR: [26, -150], footL: [-14, 0], footR: [14, 0], scarf: 0.1, blink: blink(f, 5, 180),
        })}
        {paper && <g transform="translate(760 1398) rotate(-8)">
          <path d="M -34 0 L 34 0 L 20 16 L -20 16 Z" fill="#f0e2c0" stroke="#1a1620" strokeWidth={3} />
          <path d="M 0 -20 L 22 0 L -22 0 Z" fill="#fff8e8" stroke="#1a1620" strokeWidth={3} />
        </g>}
        {mira(f, {x: 420, expr: 'sad', gaze: [0.4, 0.2], scarf: 0.15, handR: [24, -168], watch: 'none', scale: 0.92})}
        <circle cx={980} cy={760} r={150} fill="#ffe9a8" opacity={strike * 0.18} />
      </>;
      break;
    }
    case 'father': {
      const reach = smoothstep(40, 110, t);
      out.actors = <>
        {father(f, {
          x: 1190, expr: 'sad', gaze: [-0.7, 0.1], headRot: -8, handR: [56, -170 - reach * 20], handL: [-26, -160],
          footL: [-20, 0], footR: [22, 0], scarf: 0.05, blink: blink(f, 7, 240),
        })}
        {girl(f, {
          x: 1040, expr: 'sad', gaze: [0.8, -0.2], headRot: 10, handL: [-6, -196 - reach * 22], handR: [26, -150],
          footL: [-12, 0], footR: [12, 0], scarf: 0.05,
        })}
      </>;
      out.ui = <g><rect x={1036} y={1096} width={308} height={408} fill="url(#glass)" opacity={0.35} />
        <rect x={760} y={1260 + Math.sin(f * 0.08) * 10} width={220} height={26} fill="#ffb45e" opacity={0.12} /></g>;
      break;
    }
    case 'decision': {
      const press = smoothstep(140, 160, t);
      const tremble = Math.sin(f * 1.35) * (t > 100 && t < 230 ? 1.8 : 0.4);
      const closeW = smoothstep(228, 250, t);
      out.actors = <>
        {mira(f, {
          x: 560, expr: t < 100 ? 'sad' : t < 230 ? 'strain' : 'determined', gaze: [0.2, t < 100 ? -0.2 : 0.7], headRot: t < 100 ? -4 : 12,
          scarf: lerp(-0.1, 0.4, clamp((t - 200) / 60)), wind: 0.2,
          handR: [46 + tremble, -202], handL: [-30 + tremble * 0.5, -160], watch: closeW > 0.6 ? 'closed' : 'open', photoFade: 0.78, watchScale: 1.9,
          sx: 1 + Math.sin(f * 0.4) * 0.004, sy: 1 - Math.sin(f * 0.4) * 0.004,
        })}
        {[1661, 1702, 1745, 1788].map((cf, i) => {
          const p = clamp((f - cf) / 16);
          return p > 0 && p < 1 ? <circle key={i} cx={560} cy={1250} r={30 + p * 150} fill="none" stroke="#e6c36a" strokeWidth={3} opacity={(1 - p) * 0.5} /> : null;
        })}
      </>;
      out.ui = <>
        <Bubble f={f} start={sh.a + 105} dur={82} x={790} y={540} r={145} target={[596, 1330]}>
          <WatchGears f={f} press={press} t={t} />
        </Bubble>
        <Impact f={f} at={1866} x={560} y={1000} />
      </>;
      break;
    }
    case 'turn': {
      const anticip = clamp(t / 10);
      const hit = t >= 10;
      out.actors = <>
        {mira(f, {
          x: 560, expr: hit ? 'determined' : 'strain', gaze: [0.2, 0.6], headRot: 10,
          sy: hit ? 0.94 + (t - 10) * 0.004 : 1 - anticip * 0.06, sx: hit ? 1.06 : 1 + anticip * 0.03,
          handR: hit ? [40, -206] : [22 - anticip * 8, -186], handL: hit ? [-8, -196] : [-18, -176], watch: 'glow',
          scarf: hit ? 0.9 : 0.2, wind: hit ? 1 : 0.2, smear: hit && t < 24 ? 1 : 0,
        })}
      </>;
      out.ui = <><Impact f={f} at={1866} x={560} y={1000} />
        {hit && Array.from({length: 10}).map((_, i) => {
          const a = rand(i, 61) * Math.PI * 2, r = 200 + ((t - 10) * 22 + rand(i, 62) * 200) % 500;
          return <circle key={i} cx={540 + Math.cos(a) * r} cy={1050 + Math.sin(a) * r} r={2 + rand(i, 63) * 4} fill="#ffe9a8" opacity={clamp(1 - (t - 10) / 50)} />;
        })}</>;
      break;
    }
    case 'hug': {
      const runX = track(t, [[0, 980], [146, 1150]], (x) => x);
      const phase = (runX - 980) / 72;
      const feet = walkFeet(phase, 72, 22);
      const hugging = t > 146;
      const burst = clamp((t - 146) / 20);
      out.warm = 0.7;
      out.actors = <>
        {father(f, {
          x: 1190, expr: hugging ? 'warm' : 'sad', gaze: [-0.8, 0.1], headRot: hugging ? 6 : -6,
          handL: [-40, -150], handR: [40, -150], footL: [-24, 0], footR: [24, 0], scarf: 0.1, blink: blink(f, 9, 260),
        })}
        {girl(f, {
          x: hugging ? 1172 : runX, rot: hugging ? -6 : -12,
          footL: hugging ? [-10, 0] : feet.footL, footR: hugging ? [10, 0] : feet.footR,
          handL: hugging ? [-14, -190] : [-26 - Math.sin(phase * 6) * 20, -160],
          handR: hugging ? [22, -196] : [26 + Math.sin(phase * 6) * 20, -160],
          expr: hugging ? 'warm' : 'sad', gaze: [0.7, 0], scarf: 0.5, wind: 0.5, blink: blink(f, 9, 260),
        })}
        {mira(f, {x: 470, expr: 'warm', gaze: [0.7, 0.1], handR: [24, -168], watch: 'none', scarf: 0.2, scale: 0.95})}
        {hugging && <circle cx={1180} cy={1330} r={40 + burst * 220} fill="#ffd9a0" opacity={(1 - burst) * 0.3} />}
      </>;
      break;
    }
    case 'empty': {
      out.actors = <>
        {mira(f, {
          x: 560, expr: 'empty', gaze: [0, 0.1], headRot: -2, scarf: -0.25, wind: 0.05,
          handR: [24, -160], handL: [-26, -160], watch: 'closed', blink: blink(f, 4, 300), breathe: Math.sin(f * 0.04) * 1.2,
        })}
        {[[200, 820, 140], [880, 760, 180], [700, 1100, 110]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8ea0e8" opacity={0.05} />)}
      </>;
      break;
    }
    case 'close': {
      const smile = t > 60;
      const gust = smoothstep(40, 120, t);
      out.warm = 0.35;
      out.actors = <>
        {mira(f, {
          x: 560, expr: smile ? 'smile' : 'empty', gaze: smile ? [0.2, 0.2] : [0, 0], headRot: smile ? 4 : -2,
          scarf: 0.2 + gust * 0.9, wind: 0.2 + gust * 0.8,
          handR: [30, -170], handL: [-30, -165], watch: 'none', blink: smile ? 0.7 : blink(f, 6, 320),
        })}
      </>;
      out.ui = <rect width={1080} height={1920} fill="#05040a" opacity={smoothstep(TOTAL - 14, TOTAL - 1, f)} />;
      break;
    }
  }
  return out;
};

// ---------------- composition ----------------
const fontsReady = typeof document !== 'undefined' ? document.fonts.load('400 80px "Archivo Black"').then(() => document.fonts.ready) : Promise.resolve();

export const Sakuga: React.FC = () => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const [ready, setReady] = useState(false);
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => { fontsReady.then(() => { setReady(true); continueRender(h); }); }, [h]);
  if (!ready) return null;
  const cam = camAt(f);
  const sh = shotAt(f);
  const scene = Scene({f});
  const rain = rainState(f);
  const minutes = minutesAt(f);
  const clockGlow = sh.name === 'clock7' ? clamp(1 - sh.lf / 140) : 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#05040a'}}>
      <Sound />
      <svg viewBox="0 0 1080 1920" width={width} height={height} style={{position: 'absolute', inset: 0}}>
        <Defs />
        <Layer p={0.08} cam={cam}><Sky f={f} /></Layer>
        <Layer p={0.16} cam={cam}><FarCity /></Layer>
        <Layer p={0.3} cam={cam}><MidCity f={f} /></Layer>
        <Layer p={0.55} cam={cam}><Station f={f} clockAngle={(minutes % 720) / 720 * Math.PI * 2} clockGlow={clockGlow} /></Layer>
        <Layer p={0.8} cam={cam}><Tracks /><Train x={trainAt(f)} f={f} warm={scene.warm ?? 0} /></Layer>
        <Layer p={1} cam={cam}>
          <Platform f={f} />
          <ClockPost f={f} minutes={minutes} glow={clockGlow} />
          {scene.actors}
          <GlassFront />
        </Layer>
        <Layer p={1.15} cam={cam}><Rain f={f} intensity={rain.intensity} reverse={rain.reverse} frozen={rain.frozen} /></Layer>
        {scene.ui}
        <Vignette />
        <Grain f={f} />
        {scene.warm ? <rect width={1080} height={1920} fill="#ff9a4a" opacity={(scene.warm ?? 0) * 0.16} /> : null}
      </svg>
      <Captions f={f} />
    </AbsoluteFill>
  );
};
export {TOTAL, VOICE_END};
