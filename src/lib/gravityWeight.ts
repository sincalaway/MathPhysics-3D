export const EARTH_SURFACE_G_M_PER_S2 = 9.8;
export const MOON_SURFACE_G_M_PER_S2 = 1.62;

export type GravityWeightComparison = {
  massKg: number;
  earthGravityMPerS2: number;
  moonGravityMPerS2: number;
  earthWeightN: number;
  moonWeightN: number;
};

/**
 * Magnitude of gravitational force near a body with approximately uniform local g.
 * This returns a force magnitude only; the force direction is toward that body.
 */
export function gravitationalWeightMagnitudeN(massKg: number, gravityMPerS2: number): number {
  if (![massKg, gravityMPerS2].every(Number.isFinite) || massKg <= 0 || gravityMPerS2 < 0) {
    throw new RangeError('质量必须为正，重力加速度必须为非负有限数值');
  }

  const weightN = massKg * gravityMPerS2;
  if (!Number.isFinite(weightN)) {
    throw new RangeError('重力计算结果超出有限数值范围');
  }
  return weightN;
}

/** Compare gravitational force magnitudes for one unchanged mass at mean Earth/Moon surfaces. */
export function juniorGravityWeightComparison(massKg: number): GravityWeightComparison {
  return {
    massKg,
    earthGravityMPerS2: EARTH_SURFACE_G_M_PER_S2,
    moonGravityMPerS2: MOON_SURFACE_G_M_PER_S2,
    earthWeightN: gravitationalWeightMagnitudeN(massKg, EARTH_SURFACE_G_M_PER_S2),
    moonWeightN: gravitationalWeightMagnitudeN(massKg, MOON_SURFACE_G_M_PER_S2),
  };
}
