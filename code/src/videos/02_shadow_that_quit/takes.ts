import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'morning', why: 'Goldman arrives at the grocery with his companion', keys: [K(R.morning, ['goldman', 'woman'], 'FS', 12, 5, 42, {push: 1.05}), K(3.2, 'goldman', 'MS', -12, 3, 38, {push: 1.08})]},
  {name: 'quit', why: 'the shadow leaves and Goldman notices', keys: [K(R.quit, 'goldman', 'MS', 0, 3, 40, {push: 1.06}), K(9.2, 'goldman', 'MCU', -18, 2, 38, {ecu: true})]},
  {name: 'note', why: 'quiet reaction to the shadow note', keys: [K(R.note, ['goldman', 'woman'], 'FS', 0, 4, 42, {push: 1.04}), K(19.0, 'goldman', 'CU', 10, 2, 38, {push: 1.08})]},
  {name: 'grocery', why: 'Goldman asks the grocer for advice', keys: [K(R.grocery, ['goldman', 'man'], 'FS', 0, 4, 42, {push: 1.05}), K(30.0, 'man', 'MCU', -14, 2, 40, {push: 1.08})]},
  {name: 'downtown', why: 'the runaway shadow tries downtown freedom', keys: [K(R.downtown, 'goldman', 'WS', 0, 6, 42, {move: 'dolly', dur: 1.2}), K(39.8, ['goldman', 'woman'], 'FS', -10, 4, 40, {push: 1.06})]},
  {name: 'together', why: 'kid explains that people and shadows belong together', keys: [K(R.together, ['goldman', 'kid', 'woman'], 'FS', 0, 5, 42, {push: 1.08}), K(52.0, 'kid', 'MCU', 15, 2, 38, {push: 1.1}), K(57.0, ['goldman', 'kid'], 'MS', -8, 3, 40, {push: 1.08})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
