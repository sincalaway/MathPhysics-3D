export type SimplePendulumState = {
  lengthM: number;
  gravityMPerS2: number;
  amplitudeRad: number;
  angularFrequencyRadPerS: number;
  periodS: number;
  progress: number;
  timeS: number;
  angleRad: number;
  angularVelocityRadPerS: number;
  angularAccelerationRadPerS2: number;
  xM: number;
  yM: number;
};

export function simplePendulumState(lengthM: number, gravityMPerS2: number, amplitudeRad: number, progress: number): SimplePendulumState {
  if (![lengthM, gravityMPerS2, amplitudeRad, progress].every(Number.isFinite)
    || lengthM <= 0 || gravityMPerS2 <= 0 || amplitudeRad < 0 || amplitudeRad > Math.PI / 12 || progress < 0 || progress > 1) {
    throw new RangeError('摆长、重力加速度必须为正，振幅必须在 0 到 15° 之间，进度必须在 0 到 1 之间');
  }
  const angularFrequencyRadPerS = Math.sqrt(gravityMPerS2 / lengthM);
  const periodS = 2 * Math.PI / angularFrequencyRadPerS;
  const timeS = periodS * progress;
  // 仅消除关键相位的三角函数浮点残差，而不以绝对阈值抹除极小但有效的物理量。
  const phase = 2 * Math.PI * progress;
  const cleanTrig = (value: number) => Math.abs(value) <= 16 * Number.EPSILON ? 0 : value;
  const cleanSignedZero = (value: number) => value === 0 ? 0 : value;
  const angleRad = amplitudeRad * cleanTrig(Math.cos(phase));
  const angularVelocityRadPerS = cleanSignedZero(-amplitudeRad * angularFrequencyRadPerS * cleanTrig(Math.sin(phase)));
  const angularAccelerationRadPerS2 = cleanSignedZero(-(angularFrequencyRadPerS ** 2) * angleRad);
  const xM = lengthM * Math.sin(angleRad);
  const yM = lengthM * Math.cos(angleRad);
  const result = { lengthM, gravityMPerS2, amplitudeRad, angularFrequencyRadPerS, periodS, progress, timeS, angleRad, angularVelocityRadPerS, angularAccelerationRadPerS2, xM, yM };
  if (angularFrequencyRadPerS <= 0 || !Object.values(result).every(Number.isFinite)) throw new RangeError('单摆模型计算结果超出有限数值范围');
  return result;
}
