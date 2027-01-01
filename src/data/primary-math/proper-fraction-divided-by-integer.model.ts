export interface ProperFractionDividedByIntegerState {
  numerator: number;
  denominator: number;
  divisor: number;
  resultNumerator: number;
  resultDenominator: number;
  totalSelectedSubparts: number;
  subpartsPerShare: number;
}

/** Equal sharing of a bounded positive proper fraction among a positive whole number. */
export function getProperFractionDividedByInteger(
  numerator: number,
  denominator: number,
  divisor: number,
): ProperFractionDividedByIntegerState | null {
  const values = [numerator, denominator, divisor];
  if (!values.every(Number.isFinite) || !values.every(Number.isInteger)) return null;
  if (denominator < 2 || denominator > 8) return null;
  if (numerator < 1 || numerator >= denominator || numerator > 7) return null;
  if (divisor < 1 || divisor > 6) return null;

  const resultDenominator = denominator * divisor;
  if (!Number.isSafeInteger(resultDenominator)) return null;

  return {
    numerator,
    denominator,
    divisor,
    resultNumerator: numerator,
    resultDenominator,
    totalSelectedSubparts: numerator * divisor,
    subpartsPerShare: numerator,
  };
}

/** Keep the equivalent-fraction result unreduced to make each equal part visible. */
export function formatProperFractionDividedByIntegerResult(
  state: ProperFractionDividedByIntegerState,
): string {
  return `${state.resultNumerator}/${state.resultDenominator}`;
}
