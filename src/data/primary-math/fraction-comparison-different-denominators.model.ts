export type FractionComparisonSymbol = '<' | '=' | '>';

export interface DifferentDenominatorFractionComparison {
  numeratorA: number;
  denominatorA: number;
  numeratorB: number;
  denominatorB: number;
  leastCommonDenominator: number;
  multiplierA: number;
  multiplierB: number;
  equivalentNumeratorA: number;
  equivalentNumeratorB: number;
  comparisonSymbol: FractionComparisonSymbol;
}

function greatestCommonDivisor(a: number, b: number): number {
  let left = a;
  let right = b;
  while (right !== 0) {
    [left, right] = [right, left % right];
  }
  return left;
}

/**
 * Compares two positive proper fractions with different denominators by first
 * converting them to their least common denominator.
 */
export function getDifferentDenominatorFractionComparison(
  numeratorA: number,
  denominatorA: number,
  numeratorB: number,
  denominatorB: number,
): DifferentDenominatorFractionComparison | null {
  const values = [numeratorA, denominatorA, numeratorB, denominatorB];
  if (!values.every(Number.isFinite) || !values.every(Number.isInteger)) return null;
  if (denominatorA < 2 || denominatorA > 10 || denominatorB < 2 || denominatorB > 10) return null;
  if (denominatorA === denominatorB) return null;
  if (numeratorA < 1 || numeratorA >= denominatorA || numeratorB < 1 || numeratorB >= denominatorB) return null;

  const leastCommonDenominator = (denominatorA / greatestCommonDivisor(denominatorA, denominatorB)) * denominatorB;
  const multiplierA = leastCommonDenominator / denominatorA;
  const multiplierB = leastCommonDenominator / denominatorB;
  const equivalentNumeratorA = numeratorA * multiplierA;
  const equivalentNumeratorB = numeratorB * multiplierB;
  const comparisonSymbol: FractionComparisonSymbol = equivalentNumeratorA < equivalentNumeratorB
    ? '<'
    : equivalentNumeratorA > equivalentNumeratorB
      ? '>'
      : '=';

  return {
    numeratorA,
    denominatorA,
    numeratorB,
    denominatorB,
    leastCommonDenominator,
    multiplierA,
    multiplierB,
    equivalentNumeratorA,
    equivalentNumeratorB,
    comparisonSymbol,
  };
}
