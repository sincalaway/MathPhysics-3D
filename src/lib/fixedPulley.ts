export type FixedPulleyState = {
  loadMassKg: number;
  gravityMPerS2: number;
  liftHeightM: number;
  loadWeightN: number;
  tensionN: number;
  effortForceN: number;
  ropePullDistanceM: number;
  inputWorkJ: number;
  usefulWorkJ: number;
  mechanicalAdvantage: number;
  efficiencyPercent: number;
};

/**
 * Ideal single fixed pulley lifted at constant speed. The pulley redirects
 * the effort; it does not multiply force or trade force for distance.
 */
export function fixedPulleyState(
  loadMassKg: number,
  gravityMPerS2: number,
  liftHeightM: number,
): FixedPulleyState {
  const inputs = [loadMassKg, gravityMPerS2, liftHeightM];
  if (inputs.some((value) => !Number.isFinite(value))) {
    throw new RangeError('质量、重力加速度和提升高度必须是有限数值');
  }
  if (loadMassKg <= 0 || gravityMPerS2 <= 0 || liftHeightM <= 0) {
    throw new RangeError('理想定滑轮模型要求质量、重力加速度和提升高度均为正数');
  }

  const loadWeightN = loadMassKg * gravityMPerS2;
  const tensionN = loadWeightN;
  const effortForceN = tensionN;
  const ropePullDistanceM = liftHeightM;
  const inputWorkJ = effortForceN * ropePullDistanceM;
  const usefulWorkJ = loadWeightN * liftHeightM;
  const outputs = [loadWeightN, tensionN, effortForceN, ropePullDistanceM, inputWorkJ, usefulWorkJ];
  if (outputs.some((value) => !Number.isFinite(value))) {
    throw new RangeError('定滑轮计算结果超出有限数值范围');
  }

  const tolerance = Number.EPSILON * Math.max(1, inputWorkJ, usefulWorkJ) * 8;
  if (Math.abs(inputWorkJ - usefulWorkJ) > tolerance) {
    throw new RangeError('理想定滑轮模型的输入功应等于负载重力势能增加');
  }

  return {
    loadMassKg,
    gravityMPerS2,
    liftHeightM,
    loadWeightN,
    tensionN,
    effortForceN,
    ropePullDistanceM,
    inputWorkJ,
    usefulWorkJ,
    mechanicalAdvantage: 1,
    efficiencyPercent: 100,
  };
}
