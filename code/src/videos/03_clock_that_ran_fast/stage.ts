// The Clock That Ran Five Minutes Fast: who / what is where per frame.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {TramP} from '../../engine/kits/streetcar/streetcar';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; tram: TramP | null};
/** the street clock's face centre (matches CLOCK in townData) */
const FACE: V3 = [10.6, 3.42, 7.75];
/** eased position along a line inside one shot (clamped, so it is safe on the first / last frames) */
const mv = (a: number, b: number, lf: number, len: number) => a + (b - a) * Math.min(1, Math.max(0, lf / Math.max(1, len)));
/** the clock reading per beat: it is the town clock, so it runs FIVE minutes ahead of true time...
 *  until the council "fixes" it and Crane finds it SIX minutes fast. */
const HOURS: Record<string, number> = {hook: 6.083, stairs: 6.083, banker: 6.1, quote: 6.11, council: 6.12, laughed: 6.13, tailor: 6.14,
  customer: 6.15, trains: 6.15, crew: 6.16,
  october: 7.2, platform: 7.2, train: 7.2, passengers: 7.2, turn: 7.22, see: 7.23, watches: 7.24, twist: 7.25, check: 7.267, last: 7.267};export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [-14, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [26, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  let tram: TramP | null = null;
  { const t = f / 30;   // the 7:15: crosses the frame only during the leave beat ("The train didn't wait")
    if (t > 37.7 && t < 39.2) tram = {p: [10.6 + (38.4 - t) * 1.2, 0, 13.4], ry: Math.PI, spin: t * 30}; }
  switch (s.name) {
    case 'hook': P.push({who: 'oldman', p: [9.7, 0, 6.7], ...seq(lf, [[0, 'idle', 'tired'], [35, 'lookSide', 'worried']]), gaze: FACE}); break;
    case 'stairs': P.push({who: 'oldman', p: [10.0, 0, 6.9], ...seq(lf, [[0, 'point', 'proud'], [55, 'present', 'happy']]), pointUp: true, gaze: FACE});
      P.push({who: 'paperboy', p: [7.6, 0, 6.2], act: 'walk', expr: 'neutral', bg: true}); break;
    case 'banker': P.push({who: 'oldman', p: [10.0, 0, 6.9], act: 'idle', expr: 'worried', gaze: [9.2, 1, 6.4]});
      P.push({who: 'banker', p: [mv(7.8, 9.2, lf, s.len), 0, 6.4], ...seq(lf, [[0, 'walk', 'smug'], [40, 'idle', 'smug']]), gaze: [10, 1, 6.9]}); break;
    case 'quote': P.push({who: 'banker', p: [9.2, 0, 6.4], ...seq(lf, [[0, 'talk', 'angry'], [60, 'point', 'angry']]), gaze: [10, 1, 6.9]});
      P.push({who: 'oldman', p: [10.2, 0, 6.9], act: 'idle', expr: 'worried'}); break;
    case 'council': P.push({who: 'banker', p: [7.6, 0, 6.0], ...seq(lf, [[0, 'talk', 'angry'], [50, 'point', 'smug']])});
      P.push({who: 'preacher', p: [8.3, 0, 6.6], act: 'idle', expr: 'neutral'});
      P.push({who: 'cop', p: [9.0, 0, 6.1], act: 'idle', expr: 'surprised'}); break;
    case 'laughed': P.push({who: 'woman', p: [8.2, 0, 6.5], ...seq(lf, [[0, 'cheer', 'grin']])});
      P.push({who: 'baker', p: [9.0, 0, 6.6], act: 'idle', expr: 'fake'});
      P.push({who: 'kid', p: [7.4, 0, 6.7], ...seq(lf, [[0, 'point', 'happy']])});
      P.push({who: 'shopper', p: [7.0, 0, 6.0], act: 'idle', expr: 'smirk'}); break;
    case 'tailor': P.push({who: 'man', p: [9.5, 0, 6.6], ...seq(lf, [[0, 'present', 'smug'], [50, 'talk', 'smirk']])});
      P.push({who: 'shopper', p: [11.6, 0, 6.9], ...seq(lf, [[0, 'idle', 'tired'], [70, 'shrug', 'angry']])}); break;
    case 'teacher': P.push({who: 'teacher', p: [9.5, 0, 6.5], ...seq(lf, [[0, 'talk', 'happy'], [50, 'point', 'proud']])});
      P.push({who: 'kid', p: [10.4, 0, 6.9], ...seq(lf, [[0, 'idle', 'sad'], [45, 'cheer', 'grin']])}); break;
    case 'trains': P.push({who: 'mechanic', p: [9.0, 0, 6.2], ...seq(lf, [[0, 'tiredWalk', 'tired'], [50, 'lookSide', 'worried']]), gaze: [10.6, 2, 13.4]});
      P.push({who: 'paperboy', p: [12.0, 0, 6.6], ...seq(lf, [[0, 'walk', 'worried']]), gaze: [10.6, 2, 13.4]}); break;
    case 'october': P.push({who: 'paperboy', p: [mv(9.0, 11.5, lf, s.len), 0, 6.3], act: 'tiredWalk', expr: 'worried'});
      P.push({who: 'woman', p: [8.0, 0, 6.8], act: 'idle', expr: 'worried'}); break;
    case 'platform': P.push({who: 'woman', p: [8.6, 0, 5.7], ...seq(lf, [[0, 'slump', 'sad']])});
      P.push({who: 'mechanic', p: [10.4, 0, 6.5], ...seq(lf, [[0, 'shrug', 'angry']])});
      P.push({who: 'kid', p: [9.4, 0, 7.3], ...seq(lf, [[0, 'idle', 'sad'], [40, 'point', 'shock']])}); break;
    case 'passengers': P.push({who: 'banker', p: [8.0, 0, 6.3], ...seq(lf, [[0, 'idle', 'shock']])});
      P.push({who: 'preacher', p: [8.8, 0, 6.6], ...seq(lf, [[0, 'idle', 'surprised'], [50, 'slump', 'sad']])});
      P.push({who: 'cop', p: [9.4, 0, 5.9], ...seq(lf, [[0, 'idle', 'surprised']])}); break;
    case 'customer': P.push({who: 'man', p: [13.4, 0, 6.6], ...seq(lf, [[0, 'talk', 'smirk'], [45, 'shrug', 'smug']])});
      P.push({who: 'shopper', p: [14.6, 0, 6.2], ...seq(lf, [[0, 'idle', 'worried'], [40, 'lookSide', 'shock']])});
      P.push({who: 'paperboy', p: [7.8, 0, 6.2], act: 'walk', expr: 'neutral', bg: true}); break;
    case 'crew': P.push({who: 'mechanic', p: [9.0, 0, 6.2], ...seq(lf, [[0, 'lookSide', 'worried'], [45, 'shrug', 'angry']]), gaze: [10.6, 2, 13.4]});
      P.push({who: 'paperboy', p: [11.6, 0, 6.6], ...seq(lf, [[0, 'tiredWalk', 'tired']]), gaze: [10.6, 2, 13.4]});
      P.push({who: 'baker', p: [7.9, 0, 6.5], act: 'idle', expr: 'worried', bg: true}); break;
    case 'train': P.push({who: 'woman', p: [8.9, 0, 6.0], ...seq(lf, [[0, 'lookSide', 'shock'], [50, 'slump', 'sad']])});
      P.push({who: 'mechanic', p: [10.5, 0, 6.4], ...seq(lf, [[0, 'shrug', 'angry']])});
      P.push({who: 'kid', p: [9.7, 0, 6.9], ...seq(lf, [[0, 'point', 'surprised']]), pointUp: true}); break;
    case 'last': P.push({who: 'oldman', p: [9.3, 0, 6.7], ...seq(lf, [[0, 'present', 'proud'], [70, 'wink', 'happy']]), gaze: FACE});
      P.push({who: 'kid', p: [8.3, 0, 6.4], act: 'idle', expr: 'happy', bg: true}); break;
    case 'turn': P.push({who: 'oldman', p: [10.0, 0, 6.9], ...seq(lf, [[0, 'pull', 'proud'], [70, 'proud', 'happy']]), gaze: FACE});
      P.push({who: 'kid', p: [8.9, 0, 6.4], act: 'idle', expr: 'surprised'}); break;
    case 'see': P.push({who: 'oldman', p: [10.0, 0, 6.7], ...seq(lf, [[0, 'talk', 'happy'], [80, 'present', 'proud']]), gaze: 'cam'}); break;
    case 'watches': P.push({who: 'oldman', p: [9.3, 0, 6.7], ...seq(lf, [[0, 'point', 'proud']]), pointUp: true, gaze: FACE}); break;
    case 'twist': P.push({who: 'banker', p: [7.8, 0, 6.3], ...seq(lf, [[0, 'lookSide', 'worried'], [60, 'shrug', 'sad']])});
      P.push({who: 'preacher', p: [8.5, 0, 6.35], act: 'idle', expr: 'neutral'});
      P.push({who: 'cop', p: [9.2, 0, 6.3], ...seq(lf, [[0, 'point', 'surprised']])}); break;
    case 'check': P.push({who: 'banker', p: [9.2, 0, 6.2], ...seq(lf, [[0, 'idle', 'worried'], [50, 'lookSide', 'shock']]), gaze: FACE});
      P.push({who: 'kid', p: [8.2, 0, 6.6], act: 'idle', expr: 'happy', bg: true}); break;
  }
  autoGaze(P, Mt);
  const clock = (HOURS[s.name] ?? 6.1) + (s.name === 'stairs' ? (lf / Math.max(1, s.len)) * 0.02 : 0);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock, nStoryCars: K.length, tram};
}




