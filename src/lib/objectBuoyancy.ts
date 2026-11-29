export type ObjectBuoyancyTendency = 'rising' | 'neutral' | 'sinking';

export type ObjectBuoyancyState = {
  fluidDensityKgPerM3: number;
  objectDensityKgPerM3: number;
  displacedVolumeM3: number;
  buoyantForceN: number;
  weightN: number;
  netForceN: number;
  tendency: ObjectBuoyancyTendency;
};

/**
 * Compares buoyancy and weight for a homogeneous object fully submerged in a
 * uniform-density, static liquid. Volume is in m³; this model does not simulate motion.
 */
export function objectBuoyancyState(
  fluidDensityKgPerM3: number,
  objectDensityKgPerM3: number,
  objectVolumeM3: number,
  gravityMPerS2 = 9.8,
): ObjectBuoyancyState {
  if (![fluidDensityKgPerM3, objectDensityKgPerM3, objectVolumeM3, gravityMPerS2].every(Number.isFinite)
    || fluidDensityKgPerM3 <= 0 || objectDensityKgPerM3 <= 0 || objectVolumeM3 <= 0 || gravityMPerS2 <= 0) {
    throw new RangeError('液体密度、物体密度、完全浸没体积和重力加速度必须为正的有限数值');
  }

  const buoyantForceN = fluidDensityKgPerM3 * gravityMPerS2 * objectVolumeM3;
  const weightN = objectDensityKgPerM3 * gravityMPerS2 * objectVolumeM3;
  const netForceN = buoyantForceN - weightN;
  const results = [buoyantForceN, weightN, netForceN];
  if (!results.every(Number.isFinite) || buoyantForceN <= 0 || weightN <= 0) {
    throw new RangeError('浮沉模型计算结果超出可表示的有限数值范围');
  }

  const tendency: ObjectBuoyancyTendency = fluidDensityKgPerM3 > objectDensityKgPerM3
    ? 'rising'
    : fluidDensityKgPerM3 < objectDensityKgPerM3 ? 'sinking' : 'neutral';

  return {
    fluidDensityKgPerM3,
    objectDensityKgPerM3,
    displacedVolumeM3: objectVolumeM3,
    buoyantForceN,
    weightN,
    netForceN,
    tendency,
  };
}
