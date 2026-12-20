// The Meter Man: who / what is where per frame.
// Beats: hook, street, banker, shop, legal, watch, worse, city, confront, turn, twist, last.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, carOn} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
/** eased position along a line inside one shot (clamped, so it is safe on the first / last frames) */
const mv = (a: number, b: number, lf: number, len: number) => a + (b - a) * Math.min(1, Math.max(0, lf / Math.max(1, len)));
/** action sequencer with a longer cross-fade (10 frames): softer, less snappy transitions */
const sf = (lf: number, list: [number, Parameters<typeof seq>[1][number][1], Parameters<typeof seq>[1][number][2]?][]) => seq(lf, list, 10);
/** a row of meters along the near curb; index 0..count-1 left to right */
const MX = (i: number) => -9 + i * 3;
const METER_Z = 8.0;
const meters = (flag = 1, coin?: [number, number], rise = 1, count = 7): MeterP[] =>
  Array.from({length: count}, (_, i) => ({p: [MX(i), 0, METER_Z] as V3, flag, rise, ...(coin && coin[0] === i ? {coin: coin[1]} : {})}));
const CAR_Z = 9.45;
/** the meter Arthur actually tends (index 3, the middle of the row) */
const HERO = 3;
const M: V3 = [MX(HERO), 0, METER_Z];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  let things: Things = {};
  // Pike's car is dragged away by the tow truck in 'city' (along the driving lane); otherwise it is parked down the block.
  if (s.name === 'city') {
    K.push(carOn([[0, 2.0, 12.5], [s.len, 16.0, 12.5]], lf, '#a8443a', Math.PI, undefined));
  } else {
    K.push({p: [15.0, 0, CAR_Z], ry: Math.PI, col: '#a8443a'});
  }
  K.push({p: [-15, 0, CAR_Z], ry: Math.PI, col: '#2f4f6a'});
  switch (s.name) {
    case 'hook':   // he feeds the meter; nobody is parked in front of it
      Mt.push(...meters(1, [HERO, Math.min(1, lf / 40)]));
      P.push({who: 'oldman', p: [M[0], 0, 8.85], ...sf(lf, [[0, 'idle', 'neutral'], [50, 'present', 'proud'], [105, 'proud', 'happy']]), gaze: [M[0], 1.1, METER_Z]});
      things = {coins: [{p: [M[0], 1.02, 8.95], n: 1, t: f}]};
      break;
    case 'street': {  // two blocks of walking; he greets each meter
      const x = mv(-8.4, -2.6, lf, s.len), mi = Math.max(0, Math.min(6, Math.round((x + 9) / 3)));
      Mt.push(...meters(1, [mi, Math.min(1, (lf % 32) / 18)]));
      P.push({who: 'oldman', p: [x, 0, 8.85], ...sf(lf, [[0, 'walk', 'happy'], [120, 'tiredWalk', 'neutral']]), gaze: [MX(mi), 1.1, METER_Z]});
      P.push({who: 'woman', p: [mv(3.4, 5.2, lf, s.len), 0, 6.9], act: 'walk', expr: 'happy', bg: true});
      things = {coins: [{p: [x, 1.02, 8.95], n: 3, t: f}]};
      break;
    }
    case 'banker':  // Pike leans out of the bank window and laughs
      Mt.push(...meters(1));
      P.push({who: 'banker', p: [3.2, 0, 7.4], ...sf(lf, [[0, 'idle', 'smug'], [30, 'talk', 'fake'], [85, 'point', 'smug']]), gaze: [M[0], 1, 8.85]});
      P.push({who: 'shopper2', p: [1.2, 0, 6.4], ...sf(lf, [[0, 'idle', 'fake'], [55, 'cheer', 'grin']]), gaze: [3.2, 1, 7.4]});
      P.push({who: 'oldman', p: [M[0], 0, 8.85], ...sf(lf, [[0, 'idle', 'worried'], [70, 'cross', 'sad']]), gaze: [3.2, 1, 7.4]});
      break;
    case 'shop':  // a shopper laughs; a car wants the space and Arthur stands in it
      Mt.push(...meters(1));
      P.push({who: 'woman', p: [-3.8, 0, 7.2], ...sf(lf, [[0, 'talk', 'fake'], [55, 'cheer', 'grin']]), gaze: [M[0], 1, 8.85]});
      P.push({who: 'kid', p: [-1.6, 0, 4.9], ...sf(lf, [[0, 'idle', 'happy'], [45, 'point', 'grin']]), gaze: [M[0], 1, 8.85]});
      P.push({who: 'shopper', p: [0.9, 0, 4.6], act: 'idle', expr: 'smirk', bg: true});
      P.push({who: 'oldman', p: [M[0], 0, 8.85], ...sf(lf, [[0, 'idle', 'neutral'], [35, 'cross', 'proud'], [90, 'present', 'proud']]), gaze: [M[0], 1.1, METER_Z]});
      break;
    case 'legal':  // the cop writes the ticket; Arthur files it like a receipt
      Mt.push(...meters(1));
      P.push({who: 'cop', p: [-2.2, 0, 8.5], ...sf(lf, [[0, 'idle', 'angry'], [25, 'talk', 'angry'], [80, 'point', 'angry']]), gaze: [M[0], 1, 8.85]});
      P.push({who: 'oldman', p: [M[0], 0, 8.85], ...sf(lf, [[0, 'idle', 'surprised'], [55, 'shrug', 'sad'], [105, 'cross', 'neutral']]), gaze: [-2.2, 1, 8.5]});
      things = {ticket: {p: [-2.9, 1.02, 8.7], ry: 0.3, s: 1}};
      break;
    case 'watch':  // the pawbroker takes the watch; Arthur leaves with nickels
      Mt.push(...meters(1));
      P.push({who: 'oldman', p: [-1.4, 0, 8.85], ...sf(lf, [[0, 'present', 'sad'], [70, 'slump', 'sad'], [110, 'proud', 'neutral']]), gaze: [-2.8, 1, 8.45]});
      P.push({who: 'youngman', p: [-2.8, 0, 8.45], ...sf(lf, [[0, 'idle', 'neutral'], [35, 'talk', 'smirk'], [85, 'shrug', 'fake']]), gaze: [-1.4, 1, 8.85]});
      things = {coins: [{p: [-2.0, 1.02, 8.8], n: 4, t: f}]};
      break;
    case 'worse':  // the coin box jams and overflows
      Mt.push(...meters(1, [HERO, 1], 1));
      P.push({who: 'oldman', p: [M[0], 0, 8.85], ...sf(lf, [[0, 'tired', 'tired'], [70, 'shrug', 'worried'], [140, 'slump', 'sad']]), gaze: [M[0], 1.1, METER_Z]});
      P.push({who: 'woman', p: [M[0] + 2.4, 0, 7.0], ...sf(lf, [[0, 'idle', 'worried'], [110, 'shrug', 'surprised']]), bg: true});
      things = {coins: [{p: [M[0], 1.05, METER_Z], n: 6, t: f}, {p: [MX(5), 1.05, METER_Z], n: 5, t: f + 10}, {p: [MX(1), 1.05, METER_Z], n: 4, t: f + 20}]};
      break;
    case 'city': {  // tow truck pulls the meters; Pike's car comes with them
      const rise = Math.max(0, 1 - lf / 140);
      Mt.push(...meters(1, undefined, rise, 7));
      const cx = 2.0 + (16.0 - 2.0) * Math.min(1, Math.max(0, lf / Math.max(1, s.len)));
      P.push({who: 'mechanic', p: [11.5, 0, 7.0], ...sf(lf, [[0, 'pull', 'angry'], [80, 'present', 'proud'], [140, 'shrug', 'tired']]), gaze: [cx, 1, 12.5]});
      P.push({who: 'banker', p: [13.2, 0, 6.2], ...sf(lf, [[0, 'point', 'angry'], [90, 'point', 'rage']]), gaze: [cx, 1, 12.5]});
      P.push({who: 'oldman', p: [1.2, 0, 5.4], ...sf(lf, [[0, 'idle', 'worried'], [110, 'slump', 'sad']]), gaze: [cx, 1, 12.5]});
      things = {rope: [[M[0], 1.0, METER_Z], [cx, 0.65, 12.5]], coins: [{p: [M[0], 1.0, METER_Z], n: 5, t: f}]};
      break;
    }
    case 'confront':  // Pike storms in; Arthur does not back off
      Mt.push(...meters(1));
      P.push({who: 'banker', p: [M[0] - 1.5, 0, 8.6], ...sf(lf, [[0, 'walk', 'angry'], [26, 'point', 'rage'], [70, 'talk', 'angry']]), gaze: [M[0] + 0.4, 1, 8.9]});
      P.push({who: 'oldman', p: [M[0] + 0.4, 0, 8.9], ...sf(lf, [[0, 'idle', 'neutral'], [50, 'cross', 'smirk'], [95, 'present', 'proud']]), gaze: [M[0] - 1.5, 1, 8.6]});
      break;
    case 'turn':  // the sentence, then Pike's face
      Mt.push(...meters(1));
      P.push({who: 'oldman', p: [M[0] + 0.35, 0, 8.9], ...sf(lf, [[0, 'talk', 'sad'], [60, 'present', 'proud'], [110, 'proud', 'happy']]), gaze: [M[0] - 1.2, 1, 8.6]});
      P.push({who: 'banker', p: [M[0] - 1.2, 0, 8.6], ...sf(lf, [[0, 'idle', 'angry'], [50, 'lookSide', 'surprised'], [100, 'slump', 'sad']]), gaze: [M[0] + 0.35, 1, 8.9]});
      break;
    case 'twist':  // the meters buried in the square
      Mt.push(...meters(0, undefined, 0.3, 4));
      P.push({who: 'oldman', p: [0.2, 0, 8.9], ...sf(lf, [[0, 'present', 'proud'], [100, 'proud', 'happy'], [160, 'wink', 'happy']])});
      P.push({who: 'woman', p: [0.2, 0, 6.6], ...sf(lf, [[0, 'idle', 'sad'], [90, 'cheer', 'happy']])});
      P.push({who: 'kid', p: [-1.5, 0, 8.7], ...sf(lf, [[0, 'idle', 'sad'], [80, 'cheer', 'grin']])});
      P.push({who: 'banker', p: [2.9, 0, 6.5], ...sf(lf, [[0, 'slump', 'sad'], [100, 'shrug', 'tired']])});
      things = {placards: [{p: [3.3, 1.55, 9.3], text: 'FREE PARKING'}]};
      break;
    case 'last':  // Pike pays for the headstone; Arthur gets the watch back and winks
      Mt.push(...meters(0, undefined, 0.3, 4));
      P.push({who: 'banker', p: [-1.2, 0, 8.6], ...sf(lf, [[0, 'slump', 'tired'], [65, 'shrug', 'sad']]), gaze: [0.8, 1, 8.9]});
      P.push({who: 'oldman', p: [0.8, 0, 8.9], ...sf(lf, [[0, 'present', 'proud'], [50, 'proud', 'happy'], [90, 'wink', 'happy']]), gaze: 'cam'});
      P.push({who: 'kid', p: [2.5, 0, 8.7], act: 'cheer', expr: 'grin', bg: true});
      things = {coins: [{p: [-1.15, 1.02, 8.8], n: 5, t: f}]};
      break;
  }
  P.forEach((p) => { p.relief = true; });
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
