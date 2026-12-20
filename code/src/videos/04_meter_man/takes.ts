// The Meter Man: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// Every beat travels inside the take (arc / dolly / pan / pullpush) on the narration word, never a static frontal hold.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'low on the meter and the coin, then up to Arthur', keys: [
    K(R.hook, ['meter:3', 'oldman'], 'MS', 8, 2, 40, {push: 1.05, settle: [0.04, 0.5], smooth: 7}),
    K(T('hook', 'every'), 'meter:3', 'CU', 168, 2, 36, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06}),
    K(T('hook', 'parked'), 'oldman', 'MCU', 30, 3, 40, {move: 'pullpush', dur: 0.9})]},
  {name: 'street', why: 'he walks the row of meters and tips his cap', keys: [
    K(R.street, 'oldman', 'FS', 6, 4, 42, {push: 1.04, settle: [0.04, 0.5], smooth: 7}),
    K(T('street', 'two'), 'oldman', 'MS', 20, 3, 40, {move: 'dolly', dur: 0.9}),
    K(T('street', 'cap'), 'arms:oldman', 'MCU', 8, 2, 38, {move: 'arc', dur: 0.8}),
    K(T('street', 'back'), 'oldman', 'MS', -15, 3, 42, {move: 'pan', dur: 0.7})]},
  {name: 'banker', why: 'Pike laughs from the bank window, then Arthur shuts him out', keys: [
    K(R.banker, ['banker', 'oldman'], 'MS', 55, 4, 50, {push: 1.05, settle: [0.04, 0.5], smooth: 7}),
    K(T('banker', 'laughed'), 'banker', 'MCU', 15, 2, 38, {move: 'dolly', dur: 0.7, push: 1.06}),
    K(T('banker', 'boys'), 'arms:banker', 'MCU', 5, 2, 38, {move: 'arc', dur: 0.7}),
    K(T('banker', 'boys'), 'oldman', 'MS', -10, 3, 40, {move: 'pan', dur: 0.7})]},
  {name: 'shop', why: 'the woman laughs; Arthur stands in the empty space', keys: [
    K(R.shop, ['woman', 'oldman'], 'MS', 0, 5, 60, {push: 1.05, settle: [0.04, 0.5], smooth: 7}),
    K(T('shop', "you're"), 'woman', 'MCU', -15, 2, 38, {move: 'arc', dur: 0.8}),
    K(T('shop', 'parking'), 'oldman', 'MS', 10, 3, 40, {move: 'dolly', dur: 0.8})]},
  {name: 'legal', why: 'the ticket, the cop, then Arthur filing it away', keys: [
    K(R.legal, ['cop', 'oldman'], 'MS', 55, 4, 50, {push: 1.03, settle: [0.04, 0.5], smooth: 7}),
    K(T('legal', 'ticket'), 'arms:cop', 'CU', 0, 2, 36, {move: 'dolly', dur: 0.6, push: 1.04}),
    K(T('legal', 'illegal'), 'cop', 'MCU', 10, 2, 46, {move: 'arc', dur: 0.7}),
    K(T('legal', 'illegal'), 'oldman', 'MS', -12, 3, 40, {move: 'pan', dur: 0.7})]},
  {name: 'watch', why: 'the watch changes hands; he goes back to the meters', keys: [
    K(R.watch, ['oldman', 'youngman'], 'MS', 10, 4, 46, {push: 1.03, settle: [0.04, 0.5], smooth: 7}),
    K(T('watch', 'sold'), 'arms:oldman', 'MCU', 0, 2, 38, {move: 'dolly', dur: 0.7, push: 1.05, settle: [0.04, 0.5], smooth: 7}),
    K(T('watch', 'enough'), 'oldman', 'MCU', -15, 3, 38, {move: 'arc', dur: 0.8})]},
  {name: 'worse', why: 'the coin box jams and overflows', keys: [
    K(R.worse, 'oldman', 'MS', 8, 3, 42, {push: 1.05, settle: [0.04, 0.5], smooth: 7}),
    K(T('worse', 'jammed'), 'meter:3', 'CU', 168, 2, 36, {move: 'pan', dur: 0.8, push: 1.05, settle: [0.04, 0.5], smooth: 7}),
    K(T('worse', 'anyway'), ['meter:3', 'oldman'], 'CU', -35, 2, 36, {move: 'dolly', dur: 0.7}),
    K(T('worse', 'more'), 'oldman', 'MCU', -12, 2, 38, {move: 'pullpush', dur: 0.9})]},
  {name: 'city', why: 'the meters come out and Pike\'s car goes with them', keys: [
    K(R.city, 'mechanic', 'MCU', 20, 4, 50, {push: 1.05, settle: [0.04, 0.5], smooth: 7}),
    K(T('city', 'truck'), 'car:0', 'MS', 95, 8, 50, {move: 'arc', dur: 0.9}),
    K(T('city', 'under'), 'banker', 'MS', 20, 3, 46, {move: 'dolly', dur: 0.7}),
    K(T('city', 'meters'), 'oldman', 'MCU', -10, 3, 42, {move: 'pan', dur: 0.8})]},
  {name: 'confront', why: 'Pike storms in; Arthur is calm', keys: [
    K(R.confront, ['banker', 'oldman'], 'MS', 5, 4, 46, {push: 1.03, settle: [0.04, 0.5], smooth: 7}),
    K(T('confront', 'this'), 'banker', 'MCU', 15, 2, 38, {move: 'dolly', dur: 0.6, push: 1.06})]},
  {name: 'turn', why: 'the explanation, then Pike\'s face', keys: [
    K(R.turn, 'oldman', 'MCU', 0, 3, 44, {push: 1.03, settle: [0.04, 0.5], smooth: 7}),
    K(T('turn', 'funeral'), 'banker', 'MS', 15, 3, 46, {move: 'arc', dur: 1.0})]},
  {name: 'twist', why: 'the meters buried; the square and the sign', keys: [
    K(R.twist, 'oldman', 'FS', 10, 4, 62, {push: 1.0}),
    K(T('twist', 'free'), 'oldman', 'MCU', 0, 3, 40, {move: 'pan', dur: 0.8}),
    K(T('twist', 'free'), 'kid', 'FS', -10, 3, 40, {move: 'pullpush', dur: 0.8})]},
  {name: 'last', why: 'Pike pays; Arthur gets the watch back and winks', keys: [
    K(R.last, ['banker', 'oldman'], 'MS', 0, 4, 60, {push: 1.05, settle: [0.04, 0.5], smooth: 7}),
    K(T('last', 'headstone'), 'banker', 'MCU', 12, 2, 44, {move: 'dolly', dur: 0.7}),
    K(T('last', 'watch'), 'arms:oldman', 'MCU', -5, 2, 36, {move: 'arc', dur: 0.8, push: 1.05, settle: [0.04, 0.5], smooth: 7})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
