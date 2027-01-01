export interface DifferentDenominatorFractionAddition {
  numeratorA: number;
  denominatorA: number;
  numeratorB: number;
  denominatorB: number;
  leastCommonDenominator: number;
  multiplierA: number;
  multiplierB: number;
  equivalentNumeratorA: number;
  equivalentNumeratorB: number;
  sumNumerator: number;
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
 * Adds two non-negative proper fractions with different denominators.
 * The result stays in the least-common-denominator form and cannot exceed one whole.
 */
export function getDifferentDenominatorFractionAddition(
  numeratorA: number,
  denominatorA: number,
  numeratorB: number,
  denominatorB: number,
): DifferentDenominatorFractionAddition | null {
  const values = [numeratorA, denominatorA, numeratorB, denominatorB];
  if (!values.every(Number.isFinite) || !values.every(Number.isInteger)) return null;
  if (denominatorA < 2 || denominatorA > 10 || denominatorB < 2 || denominatorB > 10) return null;
  if (denominatorA === denominatorB) return null;
  if (numeratorA < 0 || numeratorA >= denominatorA || numeratorB < 0 || numeratorB >= denominatorB) return null;

  const leastCommonDenominator = (denominatorA / greatestCommonDivisor(denominatorA, denominatorB)) * denominatorB;
  const multiplierA = leastCommonDenominator / denominatorA;
  const multiplierB = leastCommonDenominator / denominatorB;
  const equivalentNumeratorA = numeratorA * multiplierA;
  const equivalentNumeratorB = numeratorB * multiplierB;
  const sumNumerator = equivalentNumeratorA + equivalentNumeratorB;
  if (sumNumerator > leastCommonDenominator) return null;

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
    sumNumerator,
  };
}
