export type CommunicatingVesselsState = {
  liquidDensityKgM3: number;
  depthM: number;
  gravityMps2: number;
  gaugePressurePa: number;
};

/**
 * Computes the hydrostatic pressure increment at a common horizontal reference
 * plane in the same still liquid. The equal-level conclusion additionally
 * assumes that every free surface is subject to the same external pressure.
 */
export function communicatingVesselsState(
  liquidDensityKgM3: number,
  depthM: number,
  gravityMps2 = 9.8,
): CommunicatingVesselsState {
  if (![liquidDensityKgM3, depthM, gravityMps2].every(Number.isFinite)
    || liquidDensityKgM3 <= 0 || depthM < 0 || gravityMps2 <= 0) {
    throw new RangeError('液体密度和重力加速度必须为正有限数值，深度必须为非负有限数值');
  }

  const gaugePressurePa = liquidDensityKgM3 * gravityMps2 * depthM;
  if (!Number.isFinite(gaugePressurePa)) {
    throw new RangeError('液柱压强增量超出有限数值范围');
  }

  return { liquidDensityKgM3, depthM, gravityMps2, gaugePressurePa };
}
