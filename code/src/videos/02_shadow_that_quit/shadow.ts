export type ShadowPose = {p: [number, number, number]; yaw: number; walk: number; alpha: number};

type Key = [number, number, number, number];

const smooth = (t: number) => {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
};

const sample = (keys: Key[], frame: number): [number, number, number] => {
  if (frame <= keys[0][0]) return [keys[0][1], keys[0][2], keys[0][3]];
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1], b = keys[i];
    if (frame <= b[0]) {
      const t = smooth((frame - a[0]) / (b[0] - a[0]));
      return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
    }
  }
  const last = keys[keys.length - 1];
  return [last[1], last[2], last[3]];
};

const WALK: Record<string, Key[]> = {
  quit: [[0, 0, 0.14, 0], [8, 0.15, 0.08, 0], [24, 1.1, -0.15, 0], [43, 2.45, -0.3, 0], [60, 3.65, -0.38, 0], [83, 5.2, -0.22, 0], [105, 6.7, 0.1, 0], [125, 8, 0.5, 0]],
  note: [[0, 2.1, -0.25, 0], [12, 1.7, -0.2, 0], [30, 0.55, -0.12, 0], [53, -0.55, 0.05, 0], [76, -1.6, 0.22, 0], [100, -2.6, 0.4, 0]],
  downtown: [[0, -0.65, 7.1, 0], [10, -0.35, 7.1, 0], [29, 0.75, 6.9, 0], [50, 2.2, 6.7, 0], [74, 3.9, 6.5, 0], [100, 5.7, 6.35, 0], [130, 7.65, 6.25, 0], [160, 9.5, 6.2, 0], [190, 11.5, 6.2, 0], [220, 13.5, 6.3, 0], [250, 15, 6.6, 0], [269, 15.8, 6.8, 0]],
  together: [[0, -3.2, 7.4, 0], [15, -3.2, 7.4, 0], [40, -2.7, 7.35, 0], [70, -2.2, 7.3, 0], [105, -2.15, 7.3, 0], [150, -2.15, 7.3, 0], [300, -2.15, 7.3, 0]],
};

export const shadowAt = (frame: number, shot: string, localFrame: number, anchor: [number, number, number], scale = 1): ShadowPose | null => {
  const keys = WALK[shot];
  if (!keys) return null;
  const [x, z] = sample(keys, localFrame);
  let alpha = 1;
  if (shot === 'quit') alpha = smooth(localFrame / 11) * (1 - smooth((localFrame - 112) / 15));
  if (shot === 'note') alpha = 1 - smooth((localFrame - 78) / 20);
  if (shot === 'downtown') alpha = smooth(localFrame / 10) * (1 - smooth((localFrame - 245) / 20));
  if (shot === 'together') alpha = smooth(localFrame / 32);
  const walking = shot === 'quit' ? localFrame > 8 && localFrame < 120
    : shot === 'note' ? localFrame > 10 && localFrame < 90
      : shot === 'downtown' ? localFrame > 9 && localFrame < 250
        : shot === 'together' && localFrame > 18 && localFrame < 76;
  const dx = shot === 'note' ? -1 : shot === 'together' ? 1 : 1;
  const yaw = dx > 0 ? Math.PI / 2 : -Math.PI / 2;
  return {p: [anchor[0] + x * scale, 0.018, z], yaw, walk: walking ? Math.max(0, Math.min(1, alpha)) : 0, alpha};
};
