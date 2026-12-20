// Set for 04_traffic_signal: 1930s downtown street + custom 1923 T-shaped 3-light traffic signal.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '04_traffic_signal/voice_16k.wav',
  bed: null,
};
export const useSetData = () => useMats();

const TrafficSignal: React.FC<{p: [number, number, number]; mode: 'two' | 'three'; light: 'red' | 'yellow' | 'green'}> = ({p, mode, light}) => {
  const redOn = light === 'red';
  const yelOn = light === 'yellow';
  const grnOn = light === 'green';
  return (
    <group position={p}>
      {/* Base & tall pole */}
      <mesh position={[0, 0.15, 0]} castShadow><cylinderGeometry args={[0.16, 0.2, 0.3, 12]} /><meshToonMaterial color="#2a2d34" /></mesh>
      <mesh position={[0, 1.55, 0]} castShadow><cylinderGeometry args={[0.055, 0.075, 2.8, 12]} /><meshToonMaterial color="#3a3f4a" /></mesh>
      {/* T-shaped cross-arm */}
      <mesh position={[0, 2.85, 0]} castShadow><boxGeometry args={[0.95, 0.1, 0.1]} /><meshToonMaterial color="#3a3f4a" /></mesh>
      {/* Signal housing (dark metal so Red/Yellow/Green lights pop clearly) */}
      <mesh position={[0, 2.85, 0]} castShadow><boxGeometry args={[0.32, mode === 'three' ? 0.82 : 0.56, 0.24]} /><meshToonMaterial color="#22252c" /></mesh>
      {/* Red lens (top) */}
      <mesh position={[0, mode === 'three' ? 3.1 : 2.98, 0.125]}>
        <circleGeometry args={[0.095, 16]} />
        <meshBasicMaterial color={redOn ? '#ff3322' : '#4a1814'} />
      </mesh>
      {/* Yellow/Amber lens (middle, only in 3-light mode) */}
      {mode === 'three' && (
        <mesh position={[0, 2.85, 0.125]}>
          <circleGeometry args={[0.095, 16]} />
          <meshBasicMaterial color={yelOn ? '#ffcf24' : '#4a3d10'} />
        </mesh>
      )}
      {/* Green lens (bottom) */}
      <mesh position={[0, mode === 'three' ? 2.6 : 2.72, 0.125]}>
        <circleGeometry args={[0.095, 16]} />
        <meshBasicMaterial color={grnOn ? '#22dd55' : '#123d1e'} />
      </mesh>
      {/* Hand lever on pole */}
      <mesh position={[0.08, 1.15, 0.06]} rotation={[0, 0, light === 'yellow' ? -0.5 : 0.4]}>
        <boxGeometry args={[0.24, 0.04, 0.04]} /><meshToonMaterial color="#b2391f" />
      </mesh>
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const sigMode = (st.things.sigMode as 'two' | 'three') ?? 'three';
  const sigLight = (st.things.sigLight as 'red' | 'yellow' | 'green') ?? 'green';
  return (<>
    <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
    <TrafficSignal p={[-1.9, 0, 7.35]} mode={sigMode} light={sigLight} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
