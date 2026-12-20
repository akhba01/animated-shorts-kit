import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import {shadowAt, type ShadowPose} from './shadow';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; shadow: ShadowPose | null; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  let shadow: ShadowPose | null = null;
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    case 'morning': P.push({who: 'goldman', p: [-0.7, 0, 0.8], ...seq(lf, [[0, 'walk', 'proud'], [45, 'present', 'happy']]), gaze: 'cam'}); P.push({who: 'woman', p: [0.8, 0, 0.5], act: 'idle', expr: 'happy'}); break;
    case 'quit': {
      P.push({who: 'goldman', p: [-0.8, 0, 0.8], ...seq(lf, [[0, 'talk', 'happy'], [75, 'lookSide', 'surprised']]), gaze: 'cam'});
      P.push({who: 'woman', p: [0.8, 0, 0.5], ...seq(lf, [[0, 'idle', 'neutral'], [50, 'point', 'surprised']])});
      shadow = shadowAt(f, s.name, lf, [-0.8, 0, 0.8], 0.45);
      break;
    }
    case 'note': {
      P.push({who: 'goldman', p: [-0.8, 0, -0.5], ...seq(lf, [[0, 'think', 'sad'], [65, 'shrug', 'sad']]), gaze: 'cam'});
      P.push({who: 'woman', p: [0.8, 0, -0.7], act: 'think', expr: 'sad'});
      shadow = shadowAt(f, s.name, lf, [-0.8, 0, -0.5], 0.45);
      break;
    }
    case 'grocery': P.push({who: 'goldman', p: [-0.9, 0, -2.0], ...seq(lf, [[0, 'talk', 'sad'], [65, 'present', 'happy']]), gaze: 'cam'}); P.push({who: 'man', p: [0.9, 0, -2.5], ...seq(lf, [[0, 'idle', 'neutral'], [45, 'point', 'happy']])}); P.push({who: 'woman', p: [2.0, 0, -2.0], act: 'idle', expr: 'happy', bg: true}); break;
    case 'downtown': {
      P.push({who: 'goldman', p: [-0.8, 0, 7.4], ...seq(lf, [[0, 'tiredWalk', 'sad'], [75, 'lookSide', 'surprised']]), gaze: 'cam'});
      P.push({who: 'woman', p: [0.9, 0, 7.6], ...seq(lf, [[0, 'walk', 'happy'], [70, 'cheer', 'grin']])});
      shadow = shadowAt(f, s.name, lf, [-0.8, 0, 7.4], 0.45);
      break;
    }
    case 'together': {
      P.push({who: 'goldman', p: [-0.9, 0, 7.4], ...seq(lf, [[0, 'slump', 'sad'], [55, 'proud', 'happy']]), gaze: 'cam'});
      P.push({who: 'kid', p: [0.1, 0, 7.0], ...seq(lf, [[0, 'point', 'happy'], [50, 'cheer', 'grin']])});
      P.push({who: 'woman', p: [1.0, 0, 7.6], act: 'cheer', expr: 'happy'});
      shadow = shadowAt(f, s.name, lf, [-0.9, 0, 7.4], 0.45);
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, shadow, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
