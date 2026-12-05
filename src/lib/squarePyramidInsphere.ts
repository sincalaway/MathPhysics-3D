export type SquarePyramidInsphere = {
  side: number;
  height: number;
  slantHeight: number;
  radius: number;
  centerZ: number;
  sideTangentLeft: { x: number; z: number };
  sideTangentRight: { x: number; z: number };
  progress: number;
};

const finitePositive = (value: number, label: string): number => {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${label}必须为正有限数`);
  return value;
};

/** 正四棱锥内切球；底面 z=0，锥顶 z=h，球心为 (0, r)。 */
export function squarePyramidInsphere(side: number, height: number, progress = 1): SquarePyramidInsphere {
  const a = finitePositive(side, '底面边长 a');
  const h = finitePositive(height, '垂直高 h');
  const scale = Math.max(a, h);
  const normalizedA = a / scale;
  const normalizedH = h / scale;
  const normalizedSlant = Math.hypot(normalizedH, normalizedA / 2);
  const slantHeight = scale * normalizedSlant;
  if (!Number.isFinite(slantHeight) || slantHeight <= 0) throw new RangeError('斜高超出可计算的数值范围');

  // r=ah/(a+2ℓ)。按较大尺度重写为 min(a,h) 除以无量纲正数，避免 a·h 溢出/下溢。
  const radius = a <= h
    ? a / (a / h + 2 * Math.hypot(1, (a / h) / 2))
    : h / (1 + 2 * Math.hypot(h / a, 0.5));
  if (!Number.isFinite(radius) || radius <= 0) throw new RangeError('内切球半径超出可计算的数值范围');

  const half = a / 2;
  // t is the projection fraction on the right waist. All terms are normalized
  // before squaring/multiplying, so half², h·r, and ℓ² never overflow.
  const normalizedRadius = radius / scale;
  const sideParameter = (normalizedA / (2 * normalizedSlant)) ** 2
    + (normalizedH / normalizedSlant) * (normalizedRadius / normalizedSlant);
  const rightX = half * (1 - sideParameter);
  const rightZ = sideParameter * h;
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  if (![rightX, rightZ].every(Number.isFinite) || rightX < -half || rightX > half || rightZ < 0 || rightZ > h) {
    throw new RangeError('侧面切点超出线段范围');
  }
  return {
    side: a, height: h, slantHeight, radius, centerZ: radius,
    sideTangentLeft: { x: -rightX, z: rightZ }, sideTangentRight: { x: rightX, z: rightZ }, progress: p,
  };
}
