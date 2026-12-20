export const VACUUM_LIGHT_SPEED_M_PER_S = 299_792_458;

export type PropagationDirection = 1 | -1;
export type InstantaneousEnergyFlowDirection = PropagationDirection | null;
export const PHASE_NODE_TOLERANCE_RAD = 1e-12;

function finitePositive(value: number, name: string) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${name} must be finite and positive`);
}

export function vacuumPlaneWaveState(frequencyHz: number, electricFieldVPerM: number, direction: PropagationDirection, progress: number, xM: number) {
  finitePositive(frequencyHz, 'frequencyHz');
  finitePositive(electricFieldVPerM, 'electricFieldVPerM');
  if (direction !== 1 && direction !== -1) throw new RangeError('direction must be +1 or -1');
  if (!Number.isFinite(progress) || !Number.isFinite(xM)) throw new RangeError('progress and xM must be finite');
  const p = Math.max(0, Math.min(1, progress));
  const wavelengthM = VACUUM_LIGHT_SPEED_M_PER_S / frequencyHz;
  const angularFrequencyRadPerS = 2 * Math.PI * frequencyHz;
  const waveNumberRadPerM = 2 * Math.PI / wavelengthM;
  const timeS = p / frequencyHz;
  const phase = waveNumberRadPerM * xM - direction * angularFrequencyRadPerS * timeS;
  const electricVPerM = electricFieldVPerM * Math.sin(phase);
  const magneticT = direction * electricVPerM / VACUUM_LIGHT_SPEED_M_PER_S;
  // Classify only the phase residual of a numerically reconstructed node.
  // This is a display-resolution/approximation classification: field values are
  // returned without clamping, even when a non-zero phase falls within tolerance.
  const phaseNodeResidualRad = Math.abs(phase - Math.round(phase / Math.PI) * Math.PI);
  const isFieldNode = phaseNodeResidualRad <= PHASE_NODE_TOLERANCE_RAD;
  const instantaneousEnergyFlowDirection: InstantaneousEnergyFlowDirection = isFieldNode ? null : direction;
  return { wavelengthM, angularFrequencyRadPerS, waveNumberRadPerM, timeS, phase, electricVPerM, magneticT, isFieldNode, phaseNodeResidualRad, instantaneousEnergyFlowDirection, averageEnergyFlowDirection: direction };
}

export function magneticAmplitudeT(electricFieldVPerM: number) {
  finitePositive(electricFieldVPerM, 'electricFieldVPerM');
  return electricFieldVPerM / VACUUM_LIGHT_SPEED_M_PER_S;
}
