export type NewtonsSecondLawDirection = 'right' | 'left' | 'balanced';

export type JuniorNewtonsSecondLawState = {
  netForceN: number;
  accelerationMPerS2: number;
  accelerationDirection: NewtonsSecondLawDirection;
};

/**
 * One-dimensional horizontal Newton's second law model. Right is positive;
 * force inputs are the sums of external horizontal force magnitudes in each direction.
 */
export function juniorNewtonsSecondLawState(
  massKg: number,
  forceRightN: number,
  forceLeftN: number,
): JuniorNewtonsSecondLawState {
  if (![massKg, forceRightN, forceLeftN].every(Number.isFinite)
    || massKg <= 0 || forceRightN < 0 || forceLeftN < 0) {
    throw new RangeError('质量必须为正，左右水平外力大小必须为非负有限数值');
  }

  const netForceN = forceRightN - forceLeftN;
  const accelerationMPerS2 = netForceN / massKg;
  if (![netForceN, accelerationMPerS2].every(Number.isFinite)) {
    throw new RangeError('牛顿第二定律计算结果超出有限数值范围');
  }

  const accelerationDirection: NewtonsSecondLawDirection = netForceN > 0
    ? 'right'
    : netForceN < 0 ? 'left' : 'balanced';
  return { netForceN, accelerationMPerS2, accelerationDirection };
}
