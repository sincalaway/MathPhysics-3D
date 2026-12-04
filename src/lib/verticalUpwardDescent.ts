export const VERTICAL_UPWARD_DESCENT_GRAVITY_M_PER_S2 = 9.8;

export interface VerticalUpwardDescentState {
  initialSpeedMPerS: number;
  descentTimeS: number;
  gravityMPerS2: number;
  accelerationMPerS2: number;
  velocityMPerS: number;
  heightM: number;
  timeToApexS: number;
  maxHeightM: number;
  descentDurationS: number;
  returnTimeS: number;
  totalElapsedTimeS: number;
  descentDistanceM: number;
}

/** Up-positive, constant downward acceleration; only models apex-to-launch-height descent. */
export function verticalUpwardDescent(
  initialSpeedMPerS: number,
  descentTimeS: number,
  gravityMPerS2 = VERTICAL_UPWARD_DESCENT_GRAVITY_M_PER_S2,
): VerticalUpwardDescentState {
  if (!Number.isFinite(initialSpeedMPerS) || initialSpeedMPerS <= 0) {
    throw new RangeError('初速度必须是有限正数。');
  }
  if (!Number.isFinite(gravityMPerS2) || gravityMPerS2 <= 0) {
    throw new RangeError('重力加速度大小必须是有限正数。');
  }
  if (!Number.isFinite(descentTimeS) || descentTimeS < 0) {
    throw new RangeError('自最高点起的下降时间必须是有限非负数。');
  }

  const timeToApexS = initialSpeedMPerS / gravityMPerS2;
  const maxHeightM = (initialSpeedMPerS ** 2) / (2 * gravityMPerS2);
  const descentDurationS = timeToApexS;
  const returnTimeS = 2 * timeToApexS;
  if (!Number.isFinite(timeToApexS) || timeToApexS <= 0
    || !Number.isFinite(maxHeightM) || maxHeightM <= 0
    || !Number.isFinite(returnTimeS) || returnTimeS <= 0) {
    throw new RangeError('竖直运动的最高点或返回时间超出可表示范围。');
  }
  if (descentTimeS > descentDurationS) {
    throw new RangeError('本模型只定义从最高点下降至抛出高度的阶段。');
  }

  const atApex = descentTimeS === 0;
  const atLaunchHeight = descentTimeS === descentDurationS;
  const fraction = descentTimeS / descentDurationS;
  const rawHeightM = atLaunchHeight ? 0 : maxHeightM * (1 - fraction ** 2);
  const heightM = Math.max(0, Math.min(maxHeightM, rawHeightM));
  const velocityMPerS = atApex ? 0 : atLaunchHeight ? -initialSpeedMPerS : -initialSpeedMPerS * fraction;
  const totalElapsedTimeS = timeToApexS + descentTimeS;
  const descentDistanceM = maxHeightM - heightM;
  const results = [heightM, velocityMPerS, totalElapsedTimeS, descentDistanceM];
  if (!results.every(Number.isFinite) || heightM < 0 || descentDistanceM < 0) {
    throw new RangeError('竖直上抛下降计算结果超出可表示范围。');
  }

  return {
    initialSpeedMPerS,
    descentTimeS,
    gravityMPerS2,
    accelerationMPerS2: -gravityMPerS2,
    velocityMPerS,
    heightM,
    timeToApexS,
    maxHeightM,
    descentDurationS,
    returnTimeS,
    totalElapsedTimeS,
    descentDistanceM,
  };
}
