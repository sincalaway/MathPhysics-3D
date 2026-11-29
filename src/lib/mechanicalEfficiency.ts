export type MechanicalEfficiencyState = {
  weightN: number;
  heightM: number;
  slopeLengthM: number;
  resistanceN: number;
  effortForceN: number;
  inputWorkJ: number;
  usefulWorkJ: number;
  lossWorkJ: number;
  efficiencyPercent: number;
};

/**
 * Mechanical efficiency for a load lifted at constant speed along a straight incline.
 * resistanceN is an equivalent constant opposing force; it is not a friction coefficient.
 */
export function mechanicalEfficiencyState(
  weightN: number,
  heightM: number,
  slopeLengthM: number,
  resistanceN: number,
): MechanicalEfficiencyState {
  const values = [weightN, heightM, slopeLengthM, resistanceN];
  if (!values.every(Number.isFinite)) {
    throw new RangeError('重力、竖直高度、斜面长度和等效阻力必须是有限数值');
  }
  if (weightN <= 0 || heightM <= 0 || slopeLengthM <= heightM || resistanceN < 0) {
    throw new RangeError('要求重力 G>0、高度 h>0、真正的斜面长度 s>h，且等效阻力 R≥0');
  }

  const gravityComponentN = (weightN * heightM) / slopeLengthM;
  const effortForceN = gravityComponentN + resistanceN;
  const usefulWorkJ = weightN * heightM;
  const inputWorkJ = effortForceN * slopeLengthM;
  const tolerance = Number.EPSILON * Math.max(1, inputWorkJ, usefulWorkJ) * 8;

  if (![gravityComponentN, effortForceN, usefulWorkJ, inputWorkJ].every(Number.isFinite)) {
    throw new RangeError('机械效率计算结果超出有限数值范围');
  }
  if (inputWorkJ < usefulWorkJ - tolerance) {
    throw new RangeError('输入功不能小于有用输出功；该参数组合不满足恒速提升的能量条件');
  }

  const lossWorkJ = Math.max(0, inputWorkJ - usefulWorkJ);
  const efficiencyPercent = Math.min(100, (usefulWorkJ / inputWorkJ) * 100);
  return {
    weightN,
    heightM,
    slopeLengthM,
    resistanceN,
    effortForceN,
    inputWorkJ,
    usefulWorkJ,
    lossWorkJ,
    efficiencyPercent,
  };
}
