// The Clock That Ran Five Minutes Fast: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {clock: [[10.6, 3.42, 7.75], 0.5]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'wide down the sidewalk, then in on the clock face over the old man', keys: [
    K(R.hook, 'oldman', 'WS', 10, 6, 45, {push: 1.06}),
    K(T('hook', 'clock'), 'prop:clock', 'CU', 0, 3, 38, {move: 'pullpush', dur: 0.7, push: 1.04})]},
  {name: 'stairs', why: 'he winds the clock: clock + old man, then his face', keys: [
    K(R.stairs, ['oldman', 'prop:clock'], 'FS', 0, 3, 44, {push: 1.05}),
    K(T('stairs', 'hand'), 'oldman', 'MCU', -30, 0, 38, {move: 'dolly', dur: 0.8, push: 1.03})]},
  {name: 'banker', why: 'Crane walks up on him, then both in frame', keys: [
    K(R.banker, 'banker', 'MS', 20, 5, 42, {push: 1.05}),
    K(T('banker', 'watched'), ['banker', 'oldman'], 'FS', 0, 4, 42, {move: 'arc', dur: 0.8})]},
  {name: 'quote', why: 'the insult, then the old manÃ¢â‚¬â„¢s face', keys: [
    K(R.quote, 'banker', 'MCU', 12, 3, 40, {push: 1.08}),
    K(T('quote', 'lie'), 'arms:banker', 'MCU', 10, 2, 38, {move: 'dolly', dur: 0.6, push: 1.05}),
    K(T('quote', 'hands'), 'oldman', 'MS', -10, 3, 40, {move: 'arc', dur: 0.8})]},
  {name: 'council', why: 'the council hears the charge, push in on CraneÃ¢â‚¬â„¢s demand', keys: [
    K(R.council, ['banker', 'preacher', 'cop'], 'FS', -8, 5, 45, {push: 1.05}),
    K(T('council', 'council'), 'banker', 'MCU', 12, 2, 38, {move: 'dolly', dur: 0.7, push: 1.06})]},
  {name: 'laughed', why: 'the town laughs at him', keys: [
    K(R.laughed, ['woman', 'baker', 'kid'], 'FS', -10, 4, 43, {push: 1.06}),
    K(T('laughed', 'mad'), 'woman', 'MCU', -15, 2, 38, {move: 'arc', dur: 0.8})]},
  {name: 'tailor', why: 'the tailor stops respecting the clock, his customer pays for it', keys: [
    K(R.tailor, ['man', 'shopper'], 'MS', 10, 4, 42, {push: 1.05}),
    K(T('tailor', 'hour'), 'shopper', 'MCU', -18, 2, 38, {move: 'dolly', dur: 0.7})]},
  {name: 'customer', why: 'the customer waits for a tailor who no longer rushes', keys: [
    K(R.customer, ['man', 'shopper'], 'MS', 12, 4, 42, {push: 1.05}),
    K(T('customer', 'train'), 'shopper', 'MCU', -15, 2, 38, {move: 'dolly', dur: 0.7})]},
  {name: 'trains', why: 'nobody trusts the clock any more: the crew, then the clock itself', keys: [
    K(R.trains, ['mechanic', 'paperboy'], 'MS', 8, 4, 42, {push: 1.05}),
    K(T('trains', 'another'), 'prop:clock', 'CU', 0, 3, 38, {move: 'pan', dur: 0.8})]},
  {name: 'crew', why: 'the crew stops trusting the clock: hold them with the car behind', keys: [
    K(R.crew, ['mechanic', 'paperboy'], 'MS', 8, 4, 42, {push: 1.05}),
    K(T('crew', 'clock'), 'prop:clock', 'CU', 0, 3, 38, {move: 'pan', dur: 0.8})]},
  {name: 'october', why: 'cold morning: the clock face, then the boy running', keys: [
    K(R.october, 'prop:clock', 'MCU', 0, 2, 38, {push: 1.08}),
    K(T('october', 'Nobody'), 'paperboy', 'MS', 25, 3, 40, {move: 'pullpush', dur: 0.8})]},
  {name: 'platform', why: 'the 7:15 leaves: wide with the car, then in on the kid', keys: [
    K(R.platform, ['woman', 'mechanic', 'kid'], 'WS', 90, 5, 46, {push: 1.05}),
    K(T('platform', 'said'), 'kid', 'MCU', -10, 2, 39, {move: 'dolly', dur: 0.8})]},
  {name: 'train', why: 'THE LEAVE: the streetcar crosses the frame, the passengers are left standing', keys: [
    K(R.train, 'pos:10.6,1.6,13.4,0.6', 'MS', 0, 4, 42, {push: 1.04})]},
  {name: 'passengers', why: 'the stranded council, push in on the banker', keys: [
    K(R.passengers, ['banker', 'preacher'], 'FS', -8, 4, 43, {push: 1.07}),
    K(T('passengers', 'council'), 'banker', 'MCU', -15, 2, 38, {move: 'dolly', dur: 0.7})]},
  {name: 'turn', why: 'he comes back and winds it again: low angle, then the hand', keys: [
    K(R.turn, 'oldman', 'MS', -20, -6, 40, {push: 1.06}),
    K(T('turn', 'again'), 'oldman', 'MCU', -25, 0, 36, {move: 'dolly', dur: 0.8})]},
  {name: 'see', why: 'the explanation straight to the viewer', keys: [
    K(R.see, 'oldman', 'MCU', 0, 3, 38, {push: 1.06}),
    K(T('see', 'kept'), 'oldman', 'CU', 0, 2, 36, {move: 'dolly', dur: 0.7, push: 1.04})]},
  {name: 'watches', why: 'insert on the hands, then him pointing up at them', keys: [
    K(R.watches, 'prop:clock', 'ECU', 0, 3, 36, {push: 1.05}),
    K(T('watches', 'watches'), 'oldman', 'MS', 20, 4, 42, {move: 'pullpush', dur: 0.8})]},
  {name: 'twist', why: 'the council sets it forward for good; Crane is not comforted', keys: [
    K(R.twist, ['banker', 'preacher', 'cop'], 'FS', -18, 5, 45, {push: 1.05}),
    K(T('twist', 'Permanently'), 'banker', 'MCU', 10, 2, 38, {move: 'arc', dur: 0.8})]},
  {name: 'check', why: 'the last look: his face, then the face of the clock', keys: [
    K(R.check, 'banker', 'MCU', 20, 3, 40, {push: 1.06}),
    K(T('check', 'twice'), 'prop:clock', 'CU', 0, 2, 36, {move: 'pan', dur: 0.9, push: 1.05})]},
  {name: 'last', why: 'the closing beat: he is proud of the extra minute', keys: [
    K(R.last, 'oldman', 'MCU', -15, 2, 38, {push: 1.06}),
    K(T('last', 'minute'), 'prop:clock', 'CU', 0, 2, 36, {move: 'pan', dur: 0.8, push: 1.04})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];






