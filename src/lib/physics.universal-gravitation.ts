export const UNIVERSAL_GRAVITATIONAL_CONSTANT = 6.67430e-11;

export type UniversalGravitationState = {
  mass1Kg: number;
  mass2Kg: number;
  distanceM: number;
  forceN: number;
  forceOn1N: number;
  forceOn2N: number;
  inverseSquareFactor: number;
  massProductKg2: number;
};

function finitePositive(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

/** Static two-point-mass Newtonian gravitation; no time or orbital dynamics. */
export function universalGravitationState(mass1Kg: number, mass2Kg: number, distanceM: number): UniversalGravitationState {
  if (![mass1Kg, mass2Kg, distanceM].every(finitePositive)) {
    throw new RangeError('两个点质量和距离必须是有限正数，且距离必须大于 0');
  }
  const massProductKg2 = mass1Kg * mass2Kg;
  const inverseSquareFactor = 1 / (distanceM ** 2);
  const forceN = UNIVERSAL_GRAVITATIONAL_CONSTANT * massProductKg2 * inverseSquareFactor;
  if (![massProductKg2, inverseSquareFactor, forceN].every(Number.isFinite) || forceN <= 0) {
    throw new RangeError('万有引力中间结果必须是有限正数');
  }
  return { mass1Kg, mass2Kg, distanceM, forceN, forceOn1N: forceN, forceOn2N: forceN, inverseSquareFactor, massProductKg2 };
}

export function forceRatioFromChanges(mass1Ratio: number, mass2Ratio: number, distanceRatio: number): number {
  if (![mass1Ratio, mass2Ratio, distanceRatio].every(finitePositive)) {
    throw new RangeError('质量比例和距离比例必须是有限正数');
  }
  const ratio = mass1Ratio * mass2Ratio / (distanceRatio ** 2);
  if (!Number.isFinite(ratio) || ratio <= 0) throw new RangeError('比例计算结果必须是有限正数');
  return ratio;
}
