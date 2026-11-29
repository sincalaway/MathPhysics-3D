export type HookesLawState = {
  springConstantNPerM: number;
  displacementM: number;
  restoringForceN: number;
  forceMagnitudeN: number;
};

/**
 * Models the restoring force of an ideal spring relative to its equilibrium
 * position. Positive displacement points to the right, so F_s = -kx.
 */
export function hookesLawState(
  springConstantNPerM: number,
  displacementM: number,
): HookesLawState {
  if (!Number.isFinite(springConstantNPerM) || springConstantNPerM <= 0) {
    throw new RangeError('弹簧劲度系数必须是正的有限数值');
  }
  if (!Number.isFinite(displacementM)) {
    throw new RangeError('位移必须是有限数值');
  }

  const forceMagnitudeN = springConstantNPerM * Math.abs(displacementM);
  if (!Number.isFinite(forceMagnitudeN)) {
    throw new RangeError('胡克定律计算结果超出有效有限数值范围');
  }

  const restoringForceN = springConstantNPerM * displacementM === 0
    ? 0
    : -(springConstantNPerM * displacementM);

  return {
    springConstantNPerM,
    displacementM,
    restoringForceN,
    forceMagnitudeN: forceMagnitudeN === 0 ? 0 : forceMagnitudeN,
  };
}
