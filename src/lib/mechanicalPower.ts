export type MechanicalPowerState = {
  forceN: number;
  displacementM: number;
  durationS: number;
  workJ: number;
  averagePowerW: number;
};

/** Average power of one selected constant force over the same straight-line, same-direction displacement interval. */
export function mechanicalPowerState(
  forceN: number,
  displacementM: number,
  durationS: number,
): MechanicalPowerState {
  if (![forceN, displacementM, durationS].every(Number.isFinite)
    || forceN < 0 || displacementM < 0 || durationS <= 0) {
    throw new RangeError('力和位移大小必须是非负有限数值，时间间隔必须是正有限数值');
  }

  const workJ = forceN * displacementM;
  const averagePowerW = workJ / durationS;
  if (!Number.isFinite(workJ) || !Number.isFinite(averagePowerW)) {
    throw new RangeError('机械功或平均功率计算结果超出有限数值范围');
  }

  return { forceN, displacementM, durationS, workJ, averagePowerW };
}
