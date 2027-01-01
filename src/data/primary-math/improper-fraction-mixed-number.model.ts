export type ImproperFractionMixedState = {
  numerator: number;
  denominator: number;
  whole: number;
  remainder: number;
};

const MIN_DENOMINATOR = 2;
const MAX_DENOMINATOR = 12;
const MIN_WHOLE = 1;
const MAX_WHOLE = 4;

function areFiniteIntegers(values: number[]): boolean {
  return values.every((value) => Number.isFinite(value) && Number.isInteger(value));
}

function isValidDenominator(denominator: number): boolean {
  return denominator >= MIN_DENOMINATOR && denominator <= MAX_DENOMINATOR;
}

function isValidWhole(whole: number): boolean {
  return whole >= MIN_WHOLE && whole <= MAX_WHOLE;
}

export function fromImproperFraction(
  numerator: number,
  denominator: number,
): ImproperFractionMixedState | null {
  if (!areFiniteIntegers([numerator, denominator]) || !isValidDenominator(denominator)) {
    return null;
  }

  const whole = Math.floor(numerator / denominator);
  const remainder = numerator % denominator;
  if (!isValidWhole(whole) || remainder < 0 || remainder >= denominator) {
    return null;
  }

  return { numerator, denominator, whole, remainder };
}

export function fromMixedNumber(
  whole: number,
  remainder: number,
  denominator: number,
): ImproperFractionMixedState | null {
  if (!areFiniteIntegers([whole, remainder, denominator])) {
    return null;
  }
  if (!isValidDenominator(denominator) || !isValidWhole(whole)) {
    return null;
  }
  if (remainder < 0 || remainder >= denominator) {
    return null;
  }

  return {
    numerator: whole * denominator + remainder,
    denominator,
    whole,
    remainder,
  };
}

export function formatMixedNumber(state: ImproperFractionMixedState): string {
  if (state.remainder === 0) return String(state.whole);
  return `${state.whole} ${state.remainder}/${state.denominator}`;
}
