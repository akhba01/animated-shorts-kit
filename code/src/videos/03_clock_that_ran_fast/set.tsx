// The Clock That Ran Five Minutes Fast: the 1930s downtown street, its street clock, parked cars and the 7:15 streetcar.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {Streetcar, Rails} from '../../engine/kits/streetcar/streetcar';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '03_clock/voice_16k.wav', bed: null};
export const useSetData = () => useMats();
/** the streetcar track (z) that the 7:15 runs on */
const TRACK_Z = 13.4;
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod}) => (<>
  <Town tod={tod} />
  <StreetClock hours={st.clock} />
  {st.tram && <Rails z={TRACK_Z} />}
  {st.tram && <Streetcar t={st.tram} />}
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
</>);
export const SetAfter: React.FC<P> = () => null;
