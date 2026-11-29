export type NewtonsThirdLawState = {
  forceMagnitudeN: number;
  forceOnAByB_N: number;
  forceOnBByA_N: number;
};

const MAX_FORCE_N = 50;

/** +x points right. The paired forces act on different bodies. */
export function newtonsThirdLawState(forceMagnitudeN: number): NewtonsThirdLawState {
  if (!Number.isFinite(forceMagnitudeN) || forceMagnitudeN < 0 || forceMagnitudeN > MAX_FORCE_N) {
    throw new RangeError(`Force magnitude must be finite and between 0 and ${MAX_FORCE_N} N.`);
  }

  return {
    forceMagnitudeN,
    forceOnAByB_N: forceMagnitudeN === 0 ? 0 : -forceMagnitudeN,
    forceOnBByA_N: forceMagnitudeN,
  };
}
