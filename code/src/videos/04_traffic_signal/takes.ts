// Camera takes for 04_traffic_signal following 03_CAMERA_GRAMMAR.md.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Morgan by the 3-light signal, push in', keys: [
    K(R.hook, ['shopper2', 'man'], 'FS', 18, 6, 44, {push: 1.05}),
  ]},
  {name: 'twolights', why: 'Cop and woman react to sudden 2-light flip', keys: [
    K(R.twolights, ['cop', 'woman'], 'FS', 15, 6, 44, {push: 1.06}),
  ]},
  {name: 'crashes', why: 'Drivers arguing at the intersection', keys: [
    K(R.crashes, ['man', 'youngman'], 'FS', 12, 5, 44, {push: 1.06}),
  ]},
  {name: 'build', why: 'Morgan proud beside the tall T-shaped signal', keys: [
    K(R.build, ['shopper2', 'woman'], 'FS', 20, 6, 44, {push: 1.05}),
  ]},
  {name: 'drivers_laugh', why: 'Drivers laughing at Morgan', keys: [
    K(R.drivers_laugh, ['man', 'youngman'], 'MS', -16, 4, 42, {push: 1.06}),
  ]},
  {name: 'clerk_scoffs', why: 'City clerk scoffing at Morgan', keys: [
    K(R.clerk_scoffs, ['shopper2', 'banker'], 'FS', 16, 5, 44, {push: 1.05}),
  ]},
  {name: 'lever', why: 'Morgan flips the lever', keys: [
    K(R.lever, 'shopper2', 'MCU', 18, 3, 40, {push: 1.08}),
  ]},
  {name: 'third_signal', why: 'Third signal freezes lanes, happy crowd', keys: [
    K(R.third_signal, ['shopper2', 'cop', 'woman'], 'FS', 18, 6, 46, {push: 1.05}),
  ]},
  {name: 'calm_weeks', why: 'Happy cop and pedestrian', keys: [
    K(R.calm_weeks, ['cop', 'woman'], 'MS', -14, 4, 42, {push: 1.06}),
  ]},
  {name: 'payoff', why: 'Banker hands Morgan the $40k deal', keys: [
    K(R.payoff, ['shopper2', 'banker'], 'FS', 16, 5, 44, {push: 1.05}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
