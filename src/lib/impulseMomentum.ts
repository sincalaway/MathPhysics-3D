export type ImpulseMomentumState = {
  impulseNs: number;
  momentumBeforeKgMPerS: number;
  momentumChangeKgMPerS: number;
  momentumAfterKgMPerS: number;
  velocityAfterMPerS: number;
};

/**
 * Calculates one-dimensional impulse and momentum change for a constant-mass
 * object. The signed force input is the interval's average net force, not a
 * claim that the instantaneous force stayed constant. A zero-duration interval
 * is accepted as the zero-impulse boundary; no average force is inferred from it.
 */
export function impulseMomentumState(
  massKg: number,
  velocityBeforeMPerS: number,
  averageNetForceN: number,
  durationS: number,
): ImpulseMomentumState {
  if (![massKg, velocityBeforeMPerS, averageNetForceN, durationS].every(Number.isFinite)
    || massKg <= 0 || durationS < 0) {
    throw new RangeError('质量必须为正，速度与平均合外力须为有限数值，作用时间须为有限非负数');
  }

  const impulseNs = averageNetForceN * durationS;
  const momentumBeforeKgMPerS = massKg * velocityBeforeMPerS;
  const momentumChangeKgMPerS = impulseNs;
  const momentumAfterKgMPerS = momentumBeforeKgMPerS + momentumChangeKgMPerS;
  const velocityAfterMPerS = momentumAfterKgMPerS / massKg;
  const results = [impulseNs, momentumBeforeKgMPerS, momentumChangeKgMPerS,
    momentumAfterKgMPerS, velocityAfterMPerS];

  if (!results.every(Number.isFinite)) {
    throw new RangeError('冲量或动量计算结果超出有限数值范围');
  }

  return {
    impulseNs,
    momentumBeforeKgMPerS,
    momentumChangeKgMPerS,
    momentumAfterKgMPerS,
    velocityAfterMPerS,
  };
}
