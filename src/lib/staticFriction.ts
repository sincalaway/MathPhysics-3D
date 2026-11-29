export const STATIC_FRICTION_GRAVITY_M_PER_S2 = 9.8;

export type AppliedForceDirection = -1 | 1;
export type StaticFrictionStatus = 'resting' | 'limiting' | 'exceeded';

export interface StaticFrictionState {
  normalForceN: number;
  maximumStaticFrictionN: number;
  appliedForceMagnitudeN: number;
  staticFrictionMagnitudeN: number | null;
  horizontalForceOnBlockN: number | null;
  appliedForceDirectionLabel: string;
  staticFrictionDirectionLabel: string;
  status: StaticFrictionStatus;
  statusLabel: string;
}

export function staticFrictionState(
  massKg: number,
  staticCoefficient: number,
  appliedForceMagnitudeN: number,
  appliedForceDirection: number,
): StaticFrictionState {
  if (!Number.isFinite(massKg) || massKg <= 0) {
    throw new RangeError('物体质量必须是有限正数。');
  }
  if (!Number.isFinite(staticCoefficient) || staticCoefficient < 0) {
    throw new RangeError('静摩擦因数必须是有限非负数。');
  }
  if (!Number.isFinite(appliedForceMagnitudeN) || appliedForceMagnitudeN < 0) {
    throw new RangeError('水平外力大小必须是有限非负数。');
  }
  if (appliedForceDirection !== -1 && appliedForceDirection !== 1) {
    throw new RangeError('水平外力方向只能取向左（-1）或向右（1）。');
  }

  const normalForceN = massKg * STATIC_FRICTION_GRAVITY_M_PER_S2;
  const maximumStaticFrictionN = staticCoefficient * normalForceN;
  if (![normalForceN, maximumStaticFrictionN].every(Number.isFinite)) {
    throw new RangeError('静摩擦力计算结果超出可表示范围。');
  }

  const appliedForceDirectionLabel = appliedForceDirection === 1 ? '向右' : '向左';
  if (appliedForceMagnitudeN > maximumStaticFrictionN) {
    return {
      normalForceN,
      maximumStaticFrictionN,
      appliedForceMagnitudeN,
      staticFrictionMagnitudeN: null,
      horizontalForceOnBlockN: null,
      appliedForceDirectionLabel,
      staticFrictionDirectionLabel: '静摩擦模型不适用（外力超过上限）',
      status: 'exceeded',
      statusLabel: '外力超过最大静摩擦力；物体不能保持静止',
    };
  }

  const isZeroAppliedForce = appliedForceMagnitudeN === 0;
  const isAtLimit = !isZeroAppliedForce && appliedForceMagnitudeN === maximumStaticFrictionN;
  const status: StaticFrictionStatus = isAtLimit ? 'limiting' : 'resting';
  const staticFrictionMagnitudeN = appliedForceMagnitudeN;
  const horizontalForceOnBlockN = -appliedForceDirection * staticFrictionMagnitudeN;

  return {
    normalForceN,
    maximumStaticFrictionN,
    appliedForceMagnitudeN,
    staticFrictionMagnitudeN,
    horizontalForceOnBlockN,
    appliedForceDirectionLabel,
    staticFrictionDirectionLabel: isZeroAppliedForce ? '为零' : appliedForceDirection === 1 ? '向左' : '向右',
    status,
    statusLabel: isAtLimit ? '静摩擦达到最大值，处于临界状态' : '静止；静摩擦与水平外力平衡',
  };
}
