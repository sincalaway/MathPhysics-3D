export type MechanicalWorkState = {
  forceN: number;
  displacementM: number;
  workJ: number;
};

/** Constant force parallel to a non-negative straight-line displacement: W = F s. */
export function mechanicalWorkState(forceN: number, displacementM: number): MechanicalWorkState {
  if (![forceN, displacementM].every(Number.isFinite) || forceN < 0 || displacementM < 0) {
    throw new RangeError('同向恒力和直线位移必须是非负有限数值');
  }
  const workJ = forceN * displacementM;
  if (!Number.isFinite(workJ)) throw new RangeError('机械功计算结果超出有限数值范围');
  return { forceN, displacementM, workJ };
}

export function accumulatedMechanicalWork(forceN: number, totalDisplacementM: number, progress: number): MechanicalWorkState {
  if (![forceN, totalDisplacementM, progress].every(Number.isFinite)
    || forceN < 0 || totalDisplacementM < 0 || progress < 0 || progress > 1) {
    throw new RangeError('力、总位移必须非负，进度必须在 0 到 1 之间且为有限数值');
  }
  return mechanicalWorkState(forceN, totalDisplacementM * progress);
}
