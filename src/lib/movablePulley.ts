export type MovablePulleyState = {
  weightN: number;
  liftHeightM: number;
  tensionN: number;
  effortForceN: number;
  ropePullDistanceM: number;
  inputWorkJ: number;
  usefulWorkJ: number;
  mechanicalAdvantage: number;
  efficiencyPercent: number;
};

/**
 * Ideal single movable pulley with two equal-tension supporting strands.
 * The attached fixed pulley only redirects the free-end pull; losses and pulley mass are omitted.
 */
export function movablePulleyState(weightN: number, liftHeightM: number): MovablePulleyState {
  const values = [weightN, liftHeightM];
  if (!values.every(Number.isFinite)) {
    throw new RangeError('负载重力和上升高度必须是有限数值');
  }
  if (weightN <= 0 || liftHeightM <= 0) {
    throw new RangeError('理想动滑轮模型要求负载重力 G>0 且上升高度 h>0');
  }

  const tensionN = weightN / 2;
  const effortForceN = tensionN;
  const ropePullDistanceM = 2 * liftHeightM;
  const inputWorkJ = effortForceN * ropePullDistanceM;
  const usefulWorkJ = weightN * liftHeightM;
  const valuesOut = [tensionN, effortForceN, ropePullDistanceM, inputWorkJ, usefulWorkJ];

  if (!valuesOut.every(Number.isFinite)) {
    throw new RangeError('动滑轮计算结果超出有限数值范围');
  }
  const tolerance = Number.EPSILON * Math.max(1, inputWorkJ, usefulWorkJ) * 8;
  if (Math.abs(inputWorkJ - usefulWorkJ) > tolerance) {
    throw new RangeError('理想模型的输入功应等于负载重力势能增加');
  }

  return {
    weightN,
    liftHeightM,
    tensionN,
    effortForceN,
    ropePullDistanceM,
    inputWorkJ,
    usefulWorkJ,
    mechanicalAdvantage: 2,
    efficiencyPercent: 100,
  };
}
