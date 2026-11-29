export const KINETIC_FRICTION_GRAVITY_M_PER_S2 = 9.8;

export type SlidingDirection = -1 | 1;

export interface KineticFrictionState {
  normalForceN: number;
  frictionMagnitudeN: number;
  horizontalForceOnBlockN: number;
  slidingDirectionLabel: string;
  frictionDirectionLabel: string;
}

export function kineticFrictionState(
  massKg: number,
  kineticCoefficient: number,
  slidingDirection: number,
): KineticFrictionState {
  if (!Number.isFinite(massKg) || massKg <= 0) {
    throw new RangeError('物体质量必须是有限正数。');
  }
  if (!Number.isFinite(kineticCoefficient) || kineticCoefficient < 0) {
    throw new RangeError('动摩擦因数必须是有限非负数。');
  }
  if (slidingDirection !== -1 && slidingDirection !== 1) {
    throw new RangeError('滑动方向只能取向左（-1）或向右（1）。');
  }

  const normalForceN = massKg * KINETIC_FRICTION_GRAVITY_M_PER_S2;
  const frictionMagnitudeN = kineticCoefficient * normalForceN;
  const horizontalForceOnBlockN = -slidingDirection * frictionMagnitudeN;
  if (![normalForceN, frictionMagnitudeN, horizontalForceOnBlockN].every(Number.isFinite)) {
    throw new RangeError('动摩擦力计算结果超出可表示范围。');
  }

  return {
    normalForceN,
    frictionMagnitudeN,
    horizontalForceOnBlockN,
    slidingDirectionLabel: slidingDirection === 1 ? '向右' : '向左',
    frictionDirectionLabel: frictionMagnitudeN === 0 ? '为零' : slidingDirection === 1 ? '向左' : '向右',
  };
}
