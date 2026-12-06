export type SimpleHarmonicEnergyState = {
  amplitudeM: number; massKg: number; springConstantNPerM: number; angularFrequencyRadPerS: number; periodS: number;
  progress: number; positionM: number; velocityMPerS: number; elasticPotentialJ: number; kineticJ: number; totalEnergyJ: number;
};

export function simpleHarmonicEnergyState(amplitudeM: number, massKg: number, springConstantNPerM: number, progress: number): SimpleHarmonicEnergyState {
  if (![amplitudeM, massKg, springConstantNPerM, progress].every(Number.isFinite) || amplitudeM < 0 || massKg <= 0 || springConstantNPerM <= 0 || progress < 0 || progress > 1) {
    throw new RangeError('振幅必须非负，质量和劲度系数必须为正，进度必须在 0 到 1 之间');
  }
  const angularFrequencyRadPerS = Math.sqrt(springConstantNPerM / massKg);
  const periodS = 2 * Math.PI / angularFrequencyRadPerS;
  const phase = 2 * Math.PI * progress;
  const positionM = amplitudeM * Math.cos(phase);
  const velocityMPerS = -amplitudeM * angularFrequencyRadPerS * Math.sin(phase);
  const totalEnergyJ = springConstantNPerM * amplitudeM ** 2 / 2;
  const elasticPotentialJ = springConstantNPerM * positionM ** 2 / 2;
  const kineticJ = massKg * velocityMPerS ** 2 / 2;
  return { amplitudeM, massKg, springConstantNPerM, angularFrequencyRadPerS, periodS, progress, positionM: Math.abs(positionM) < 1e-12 ? 0 : positionM, velocityMPerS: Math.abs(velocityMPerS) < 1e-12 ? 0 : velocityMPerS, elasticPotentialJ, kineticJ, totalEnergyJ };
}
