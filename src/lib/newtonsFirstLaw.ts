export type NewtonsFirstLawState = {
  forceLeftN: number;
  forceRightN: number;
  netForceN: number;
  initialVelocityMS: number;
  isBalanced: boolean;
  velocityRemainsMS: number | null;
};

const MAX_FORCE_N = 50;
const MAX_SPEED_M_PER_S = 5;

/** +x points right; only the two displayed horizontal external forces are included. */
export function newtonsFirstLawState(
  forceLeftN: number,
  forceRightN: number,
  initialVelocityMS: number,
): NewtonsFirstLawState {
  if (!Number.isFinite(forceLeftN) || forceLeftN < 0 || forceLeftN > MAX_FORCE_N) {
    throw new RangeError(`Leftward force must be finite and between 0 and ${MAX_FORCE_N} N.`);
  }
  if (!Number.isFinite(forceRightN) || forceRightN < 0 || forceRightN > MAX_FORCE_N) {
    throw new RangeError(`Rightward force must be finite and between 0 and ${MAX_FORCE_N} N.`);
  }
  if (!Number.isFinite(initialVelocityMS) || initialVelocityMS < -MAX_SPEED_M_PER_S || initialVelocityMS > MAX_SPEED_M_PER_S) {
    throw new RangeError(`Initial velocity must be finite and between -${MAX_SPEED_M_PER_S} and ${MAX_SPEED_M_PER_S} m/s.`);
  }

  const netForceN = forceRightN - forceLeftN;
  const isBalanced = netForceN === 0;

  return {
    forceLeftN,
    forceRightN,
    netForceN,
    initialVelocityMS,
    isBalanced,
    velocityRemainsMS: isBalanced ? initialVelocityMS : null,
  };
}
