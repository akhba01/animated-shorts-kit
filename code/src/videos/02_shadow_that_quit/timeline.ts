// The Shadow That Quit: deliberately authored timing for a 60-second short.
export const FPS = 30;
export const OLD_TOTAL = 1800;
export const WORDS: [string, number, number][] = [
  ['Every', 0.2, 0.8], ['morning,', 0.8, 1.5], ['Goldman', 1.5, 2.2], ['went', 2.2, 2.7], ['to', 2.7, 2.9], ['work.', 2.9, 3.6],
  ['But', 6.2, 6.7], ['one', 6.7, 7.0], ['day,', 7.0, 7.5], ['his', 7.5, 7.8], ['shadow', 7.8, 8.5], ['quit.', 8.5, 9.2],
  ['It', 14.2, 14.5], ['left', 14.5, 15.0], ['a', 15.0, 15.2], ['note:', 15.2, 15.8], ['I', 15.8, 16.0], ['need', 16.0, 16.5], ['a', 16.5, 16.7], ['break.', 16.7, 17.5],
  ['Goldman', 24.2, 24.9], ['asked', 24.9, 25.4], ['the', 25.4, 25.7], ['grocer', 25.7, 26.2], ['for', 26.2, 26.5], ['help.', 26.5, 27.1],
  ['Downtown,', 35.2, 36.1], ['the', 36.1, 36.4], ['shadow', 36.4, 37.1], ['tried', 37.1, 37.6], ['being', 37.6, 38.0], ['free.', 38.0, 38.7],
  ['Then', 44.2, 44.7], ['a', 44.7, 44.9], ['kid', 44.9, 45.2], ['said,', 45.2, 45.7], ['You', 45.7, 46.0], ['still', 46.0, 46.4], ['look', 46.4, 46.8], ['better', 46.8, 47.3], ['together.', 47.3, 48.3],
  ['So', 54.2, 54.5], ['the', 54.5, 54.8], ['shadow', 54.8, 55.5], ['came', 55.5, 55.9], ['back.', 55.9, 56.5], ['Mostly.', 57.0, 58.0],
];
export const CAPS: [number, number][] = [[0, 5], [6, 11], [12, 19], [20, 25], [26, 30], [31, 39], [40, 45], [46, 46]];
export const SHOT_START: Record<string, number> = {morning: 0, quit: 180, note: 420, grocery: 720, downtown: 1050, together: 1320};
export const SHOT_REAL: Record<string, number> = {morning: 0, quit: 6, note: 14, grocery: 24, downtown: 35, together: 44};
export const WORDS_REAL = WORDS;
export const END_REAL = 60;
export const VOICE_END = 60;
export const WARP: [number, number][] = [[0, 0], [60, 60]];
export const warp = (t: number) => t;
