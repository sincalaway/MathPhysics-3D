export const pulleySystemStrandChoices = [2, 3, 4, 5, 6] as const;
export type PulleySystemStrandCount = (typeof pulleySystemStrandChoices)[number];

export type PulleySystemState = {
  loadWeightN: number;
  liftHeightM: number;
  supportingStrands: PulleySystemStrandCount;
  strandTensionN: number;
  effortForceN: number;
  ropePullDistanceM: number;
  effortDirection: '向下' | '向上';
  inputWorkJ: number;
  usefulWorkJ: number;
  mechanicalAdvantage: number;
  efficiencyPercent: number;
};

/**
 * Ideal block-and-tackle arrangements with 2–6 supporting strands.
 * Odd strand counts use a moving-block rope anchor, so the free end is pulled up;
 * even counts use a fixed anchor and a downward free-end pull.
 */
export function pulleySystemState(
  loadWeightN: number,
  liftHeightM: number,
  supportingStrands: number,
): PulleySystemState {
  const inputs = [loadWeightN, liftHeightM, supportingStrands];
  if (inputs.some((value) => !Number.isFinite(value))) {
    throw new RangeError('负载重力、提升高度和承重绳段数必须是有限数值');
  }
  if (loadWeightN <= 0 || liftHeightM <= 0) {
    throw new RangeError('理想滑轮组模型要求负载重力 G>0 且提升高度 h>0');
  }
  if (!Number.isSafeInteger(supportingStrands)
    || !pulleySystemStrandChoices.includes(supportingStrands as PulleySystemStrandCount)) {
    throw new RangeError('本演示的承重绳段数 N 只支持整数 2、3、4、5 或 6');
  }

  const strandTensionN = loadWeightN / supportingStrands;
  const effortForceN = strandTensionN;
  const ropePullDistanceM = supportingStrands * liftHeightM;
  const inputWorkJ = effortForceN * ropePullDistanceM;
  const usefulWorkJ = loadWeightN * liftHeightM;
  const outputs = [strandTensionN, effortForceN, ropePullDistanceM, inputWorkJ, usefulWorkJ];
  if (outputs.some((value) => !Number.isFinite(value))) {
    throw new RangeError('滑轮组计算结果超出有限数值范围');
  }

  const tolerance = Number.EPSILON * Math.max(1, inputWorkJ, usefulWorkJ) * 8;
  if (Math.abs(inputWorkJ - usefulWorkJ) > tolerance) {
    throw new RangeError('理想模型的输入功应等于负载重力势能增加');
  }

  return {
    loadWeightN,
    liftHeightM,
    supportingStrands: supportingStrands as PulleySystemStrandCount,
    strandTensionN,
    effortForceN,
    ropePullDistanceM,
    effortDirection: supportingStrands % 2 === 0 ? '向下' : '向上',
    inputWorkJ,
    usefulWorkJ,
    mechanicalAdvantage: supportingStrands,
    efficiencyPercent: 100,
  };
}
