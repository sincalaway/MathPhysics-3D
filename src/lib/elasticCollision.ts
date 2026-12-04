export type ElasticCollisionState = {
  velocity1After: number;
  velocity2After: number;
  momentumChange1: number;
  momentumChange2: number;
  momentumChangeTotal: number;
  momentumBefore: number;
  momentumAfter: number;
  kineticEnergyBefore: number;
  kineticEnergyAfter: number;
  relativeVelocityBefore: number;
  relativeVelocityAfter: number;
};

function kineticEnergy(massKg: number, velocityMPerS: number): number {
  return 0.5 * (massKg * velocityMPerS) * velocityMPerS;
}

/**
 * Solves an ideal one-dimensional elastic collision using conservation of total
 * momentum and translational kinetic energy. Velocities are signed; positive is
 * the chosen +x direction. This does not test whether the objects actually meet.
 */
export function elasticCollisionState(
  mass1Kg: number,
  mass2Kg: number,
  velocity1Before: number,
  velocity2Before: number,
): ElasticCollisionState {
  if (![mass1Kg, mass2Kg, velocity1Before, velocity2Before].every(Number.isFinite)
    || mass1Kg <= 0 || mass2Kg <= 0) {
    throw new RangeError('两物体质量必须为正有限数值，碰前速度必须是有限数值且可带方向符号');
  }

  const totalMassKg = mass1Kg + mass2Kg;
  if (!Number.isFinite(totalMassKg) || totalMassKg <= 0) {
    throw new RangeError('两物体总质量必须是正的有限数值');
  }

  const massFraction1 = mass1Kg / totalMassKg;
  const massFraction2 = mass2Kg / totalMassKg;
  const velocity1After = velocity1Before === velocity2Before
    ? velocity1Before
    : (2 * massFraction1 - 1) * velocity1Before + 2 * massFraction2 * velocity2Before;
  const velocity2After = velocity1Before === velocity2Before
    ? velocity2Before
    : 2 * massFraction1 * velocity1Before + (2 * massFraction2 - 1) * velocity2Before;
  const momentumBefore = mass1Kg * velocity1Before + mass2Kg * velocity2Before;
  const momentumAfter = mass1Kg * velocity1After + mass2Kg * velocity2After;
  const kineticEnergyBefore = kineticEnergy(mass1Kg, velocity1Before)
    + kineticEnergy(mass2Kg, velocity2Before);
  const kineticEnergyAfter = kineticEnergy(mass1Kg, velocity1After)
    + kineticEnergy(mass2Kg, velocity2After);
  const relativeVelocityBefore = velocity1Before - velocity2Before;
  const relativeVelocityAfter = velocity1After - velocity2After;
  const momentumChange1 = mass1Kg * (velocity1After - velocity1Before);
  const momentumChange2 = mass2Kg * (velocity2After - velocity2Before);
  const momentumChangeTotal = momentumChange1 + momentumChange2;
  const results = [velocity1After, velocity2After, momentumChange1, momentumChange2,
    momentumChangeTotal, momentumBefore, momentumAfter,
    kineticEnergyBefore, kineticEnergyAfter, relativeVelocityBefore, relativeVelocityAfter];

  if (!results.every(Number.isFinite)) {
    throw new RangeError('一维弹性碰撞计算结果超出有限数值范围');
  }

  return {
    velocity1After,
    velocity2After,
    momentumChange1,
    momentumChange2,
    momentumChangeTotal,
    momentumBefore,
    momentumAfter,
    kineticEnergyBefore,
    kineticEnergyAfter,
    relativeVelocityBefore,
    relativeVelocityAfter,
  };
}
