export type FloatingEquilibriumKind = 'floating' | 'neutral' | 'no-floating-equilibrium';

export type FloatingEquilibriumState = {
  kind: FloatingEquilibriumKind;
  fluidDensityKgM3: number;
  objectAverageDensityKgM3: number;
  objectVolumeM3: number;
  submergedFraction: number;
  displacedVolumeM3: number;
  buoyantForceN: number;
  weightN: number;
  netForceN: number;
};

/**
 * Static, unsupported equilibrium in a uniform, still liquid. For an object denser
 * than the liquid, report a fully-submerged force comparison only; this does not
 * simulate motion or contact with a container.
 */
export function floatingEquilibriumState(
  fluidDensityKgM3: number,
  objectAverageDensityKgM3: number,
  objectVolumeM3: number,
  gravityMps2 = 9.8,
): FloatingEquilibriumState {
  if (![fluidDensityKgM3, objectAverageDensityKgM3, objectVolumeM3, gravityMps2].every(Number.isFinite)
    || fluidDensityKgM3 <= 0 || objectAverageDensityKgM3 <= 0 || objectVolumeM3 <= 0 || gravityMps2 <= 0) {
    throw new RangeError('液体密度、物体平均密度、物体体积和重力加速度必须为正有限数值');
  }

  const weightN = objectAverageDensityKgM3 * gravityMps2 * objectVolumeM3;
  let kind: FloatingEquilibriumKind;
  let submergedFraction: number;
  let displacedVolumeM3: number;
  let buoyantForceN: number;
  let netForceN: number;

  if (objectAverageDensityKgM3 < fluidDensityKgM3) {
    kind = 'floating';
    submergedFraction = objectAverageDensityKgM3 / fluidDensityKgM3;
    displacedVolumeM3 = objectVolumeM3 * submergedFraction;
    buoyantForceN = weightN;
    netForceN = 0;
  } else if (objectAverageDensityKgM3 === fluidDensityKgM3) {
    kind = 'neutral';
    submergedFraction = 1;
    displacedVolumeM3 = objectVolumeM3;
    buoyantForceN = weightN;
    netForceN = 0;
  } else {
    kind = 'no-floating-equilibrium';
    submergedFraction = 1;
    displacedVolumeM3 = objectVolumeM3;
    buoyantForceN = fluidDensityKgM3 * gravityMps2 * objectVolumeM3;
    netForceN = buoyantForceN - weightN;
  }

  if (![weightN, submergedFraction, displacedVolumeM3, buoyantForceN, netForceN].every(Number.isFinite)
    || submergedFraction <= 0 || submergedFraction > 1 || displacedVolumeM3 <= 0
    || buoyantForceN <= 0 || weightN <= 0) {
    throw new RangeError('浮力、物重或排开液体体积超出有限数值范围');
  }

  return {
    kind,
    fluidDensityKgM3,
    objectAverageDensityKgM3,
    objectVolumeM3,
    submergedFraction,
    displacedVolumeM3,
    buoyantForceN,
    weightN,
    netForceN,
  };
}
