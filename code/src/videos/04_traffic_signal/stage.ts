// Staging for 04_traffic_signal: Garrett Morgan's 3-light traffic signal.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  let sigMode: 'two' | 'three' = 'three';
  let sigLight: 'red' | 'yellow' | 'green' = 'green';

  // Street cars positioned on the left/right edges of the road (z=9.45) so they are visible without blocking faces
  const car1X = s.name === 'crashes' ? -3.6 : -4.2;
  const car2X = s.name === 'crashes' ? 3.8 : s.name === 'third_signal' ? 5.2 : 4.4;
  K.push({p: [car1X, 0, 9.45], ry: 0, col: '#2f4f6a'});
  K.push({p: [car2X, 0, 9.45], ry: Math.PI, col: '#a8443a'});

  switch (s.name) {
    case 'hook':
      sigMode = 'three'; sigLight = lf > 90 ? 'yellow' : 'green';
      P.push({who: 'shopper2', p: [-0.8, 0, 7.5], ...seq(lf, [[0, 'present', 'proud'], [80, 'point', 'happy']]), gaze: 'cam'});
      P.push({who: 'man', p: [0.9, 0, 7.6], act: 'talk', expr: 'smug', gaze: 'cam'});
      P.push({who: 'youngman', p: [2.0, 0, 7.5], act: 'idle', expr: 'smirk', gaze: 'cam'});
      break;
    case 'twolights':
      sigMode = 'two'; sigLight = (Math.floor(lf / 45) % 2 === 0) ? 'green' : 'red';
      P.push({who: 'cop', p: [-0.7, 0, 7.5], act: 'point', expr: 'shock', gaze: 'cam'});
      P.push({who: 'woman', p: [0.8, 0, 7.55], act: 'cross', expr: 'worried', gaze: 'cam'});
      break;
    case 'crashes':
      sigMode = 'two'; sigLight = 'red';
      P.push({who: 'man', p: [-0.9, 0, 7.6], act: 'talk', expr: 'angry', gaze: 'cam'});
      P.push({who: 'youngman', p: [1.1, 0, 7.6], act: 'point', expr: 'angry', gaze: 'cam'});
      P.push({who: 'cop', p: [0.1, 0, 7.25], act: 'idle', expr: 'worried', gaze: 'cam'});
      break;
    case 'build':
      sigMode = 'three'; sigLight = 'yellow';
      P.push({who: 'shopper2', p: [-0.9, 0, 7.5], ...seq(lf, [[0, 'present', 'proud'], [60, 'point', 'happy']]), gaze: 'cam'});
      P.push({who: 'woman', p: [0.8, 0, 7.6], act: 'idle', expr: 'happy', gaze: 'cam'});
      break;
    case 'drivers_laugh':
      sigMode = 'three'; sigLight = 'yellow';
      P.push({who: 'shopper2', p: [-1.0, 0, 7.5], act: 'idle', expr: 'neutral', gaze: 'cam'});
      P.push({who: 'man', p: [0.6, 0, 7.55], act: 'talk', expr: 'grin', gaze: 'cam'});
      P.push({who: 'youngman', p: [1.7, 0, 7.6], act: 'point', expr: 'smug', gaze: 'cam'});
      break;
    case 'clerk_scoffs':
      sigMode = 'three'; sigLight = 'yellow';
      P.push({who: 'banker', p: [0.5, 0, 7.5], act: 'cross', expr: 'smug', gaze: 'cam'});
      P.push({who: 'shopper2', p: [-1.0, 0, 7.5], act: 'idle', expr: 'neutral', gaze: 'cam'});
      break;
    case 'lever':
      sigMode = 'three'; sigLight = lf > 45 ? 'yellow' : 'green';
      P.push({who: 'shopper2', p: [-1.1, 0, 7.5], ...seq(lf, [[0, 'point', 'neutral'], [45, 'present', 'proud']]), gaze: 'cam'});
      break;
    case 'third_signal':
      sigMode = 'three'; sigLight = lf < 180 ? 'yellow' : 'green';
      P.push({who: 'shopper2', p: [-1.0, 0, 7.5], act: 'present', expr: 'proud', gaze: 'cam'});
      P.push({who: 'cop', p: [0.6, 0, 7.55], act: 'idle', expr: 'happy', gaze: 'cam'});
      P.push({who: 'woman', p: [1.8, 0, 7.6], act: 'cheer', expr: 'happy', gaze: 'cam'});
      break;
    case 'calm_weeks':
      sigMode = 'three'; sigLight = 'green';
      P.push({who: 'cop', p: [-0.4, 0, 7.5], act: 'cheer', expr: 'happy', gaze: 'cam'});
      P.push({who: 'woman', p: [0.9, 0, 7.55], act: 'wave', expr: 'happy', gaze: 'cam'});
      break;
    case 'payoff':
      sigMode = 'three'; sigLight = 'yellow';
      P.push({who: 'shopper2', p: [-0.9, 0, 7.5], ...seq(lf, [[0, 'idle', 'happy'], [120, 'cheer', 'grin']]), gaze: 'cam'});
      P.push({who: 'banker', p: [0.7, 0, 7.55], act: 'present', expr: 'happy', gaze: 'cam'});
      break;
  }

  autoGaze(P, Mt);
  return {
    people: P, carts: [], extra: [], cars: K, meters: Mt,
    things: {sigMode, sigLight},
    clock: 9 + f / 30 / 120, nStoryCars: K.length,
  };
}
