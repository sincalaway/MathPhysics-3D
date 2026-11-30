export const FREE_FALL_GRAVITY_M_PER_S2 = 9.8;

export interface FreeFallState {
  timeS: number;
  distanceFallenM: number;
  speedMPerS: number;
}

export function freeFallFromRest(timeS: number, gravityMPerS2 = FREE_FALL_GRAVITY_M_PER_S2): FreeFallState {
  if (!Number.isFinite(timeS) || timeS < 0) {
    throw new RangeError('下落时间必须是有限非负数。');
  }
  if (!Number.isFinite(gravityMPerS2) || gravityMPerS2 <= 0) {
    throw new RangeError('重力加速度必须是有限正数。');
  }

  const distanceFallenM = 0.5 * gravityMPerS2 * timeS ** 2;
  const speedMPerS = gravityMPerS2 * timeS;
  if (![distanceFallenM, speedMPerS].every(Number.isFinite)) {
    throw new RangeError('自由落体计算结果超出可表示范围。');
  }
  return { timeS, distanceFallenM, speedMPerS };
}
