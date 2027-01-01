export interface IntegerTimesProperFractionState {
  multiplier: number;
  numerator: number;
  denominator: number;
  repeatedPartCount: number;
  productNumerator: number;
  productDenominator: number;
  wholeUnits: number;
  remainder: number;
}

/** Exact repeated equal groups for an integer times a positive proper fraction. */
export function getIntegerTimesProperFraction(
  multiplier: number,
  numerator: number,
  denominator: number,
): IntegerTimesProperFractionState | null {
  const values = [multiplier, numerator, denominator];
  if (!values.every(Number.isFinite) || !values.every(Number.isInteger)) return null;
  if (multiplier < 1 || multiplier > 6) return null;
  if (denominator < 2 || denominator > 12) return null;
  if (numerator < 1 || numerator >= denominator) return null;

  const productNumerator = multiplier * numerator;
  return {
    multiplier,
    numerator,
    denominator,
    repeatedPartCount: productNumerator,
    productNumerator,
    productDenominator: denominator,
    wholeUnits: Math.floor(productNumerator / denominator),
    remainder: productNumerator % denominator,
  };
}

export function formatIntegerTimesProperFractionResult(
  state: IntegerTimesProperFractionState,
): string {
  if (state.remainder === 0) return String(state.wholeUnits);
  if (state.wholeUnits === 0) return `${state.remainder}/${state.denominator}`;
  return `${state.wholeUnits} ${state.remainder}/${state.denominator}`;
}
