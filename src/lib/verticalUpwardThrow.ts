export const VERTICAL_THROW_GRAVITY_M_PER_S2 = 9.8;

export interface VerticalUpwardThrowState {
  initialSpeedMPerS: number;
  timeS: number;
  gravityMPerS2: number;
  accelerationMPerS2: number;
  velocityMPerS: number;
  heightM: number;
  timeToApexS: number;
  maxHeightM: number;
}

/** Up-positive, constant downward acceleration; only models the ascent through the apex. */
export function verticalUpwardThrow(
  initialSpeedMPerS: number,
  timeS: number,
  gravityMPerS2 = VERTICAL_THROW_GRAVITY_M_PER_S2,
): VerticalUpwardThrowState {
  if (!Number.isFinite(initialSpeedMPerS) || initialSpeedMPerS <= 0) {
    throw new RangeError('初速度必须是有限正数。');
  }
  if (!Number.isFinite(gravityMPerS2) || gravityMPerS2 <= 0) {
    throw new RangeError('重力加速度大小必须是有限正数。');
  }
  if (!Number.isFinite(timeS) || timeS < 0) {
    throw new RangeError('上升时间必须是有限非负数。');
  }

  const timeToApexS = initialSpeedMPerS / gravityMPerS2;
  const maxHeightM = (initialSpeedMPerS ** 2) / (2 * gravityMPerS2);
  if (!Number.isFinite(timeToApexS) || timeToApexS <= 0 || !Number.isFinite(maxHeightM)) {
    throw new RangeError('上升阶段边界超出可表示范围。');
  }
  if (timeS > timeToApexS) {
    throw new RangeError('本模型只定义从抛出到最高点的上升阶段。');
  }

  const atApex = timeS === timeToApexS;
  const rawHeightM = atApex ? maxHeightM : initialSpeedMPerS * timeS - 0.5 * gravityMPerS2 * timeS ** 2;
  const heightM = Math.max(0, Math.min(maxHeightM, rawHeightM));
  const velocityMPerS = atApex ? 0 : Math.max(0, initialSpeedMPerS - gravityMPerS2 * timeS);
  if (![heightM, velocityMPerS].every(Number.isFinite)) {
    throw new RangeError('竖直上抛计算结果超出可表示范围。');
  }

  return {
    initialSpeedMPerS,
    timeS,
    gravityMPerS2,
    accelerationMPerS2: -gravityMPerS2,
    velocityMPerS,
    heightM,
    timeToApexS,
    maxHeightM,
  };
}
