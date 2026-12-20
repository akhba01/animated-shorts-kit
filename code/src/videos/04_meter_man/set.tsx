// The Meter Man: the 1930s downtown street, its grocery front, the row of Park-O-Meters and Pike's car.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, Meter, ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '04_meter_man/voice_16k.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
// Premium low-poly detail pass: small readable hardware accents that remain subordinate to the characters.
const PremiumDetails: React.FC<{st: Stage}> = ({st}) => (<>
  {st.meters.map((m, i) => <group key={'md' + i} position={[m.p[0], m.p[1], m.p[2] + 0.17]}>
    <mesh position={[-0.105, 1.28, 0]}><sphereGeometry args={[0.018, 8, 6]} /><meshStandardMaterial color="#d7c59a" /></mesh>
    <mesh position={[0.105, 1.28, 0]}><sphereGeometry args={[0.018, 8, 6]} /><meshStandardMaterial color="#d7c59a" /></mesh>
    <mesh position={[0, 1.10, 0.02]} scale={[0.055, 0.012, 0.008]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#b2391f" /></mesh>
  </group>)}
  {st.cars.map((c, i) => <group key={'cd' + i} position={[c.p[0], c.p[1], c.p[2] + 0.73]} rotation={[0, c.ry ?? 0, 0]}>
    <mesh position={[2.08, 0.48, 0]} scale={[0.015, 0.09, 0.34]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#e8d8ae" /></mesh>
    <mesh position={[2.13, 0.48, 0]} scale={[0.012, 0.045, 0.25]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#241726" /></mesh>
  </group>)}
</>);

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} />
  <Town tod={tod} />
  <StreetClock hours={st.clock} />
  {st.meters.map((m, i) => <Meter key={'m' + i} c={m} />)}
  {st.cars.map((c, i) => <Car key={'c' + i} c={c} />)}
  <PremiumDetails st={st} />
</>);
export const SetAfter: React.FC<P> = ({f, st, cam}) => <ThingsView t={st.things} f={f} cam={cam} />;
