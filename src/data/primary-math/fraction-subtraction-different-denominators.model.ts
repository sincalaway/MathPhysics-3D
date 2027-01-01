export interface DifferentDenominatorFractionSubtraction {
  numeratorA: number;
  denominatorA: number;
  numeratorB: number;
  denominatorB: number;
  leastCommonDenominator: number;
  multiplierA: number;
  multiplierB: number;
  equivalentNumeratorA: number;
  equivalentNumeratorB: number;
  differenceNumerator: number;
}

function gcd(a: number, b: number): number {
  let left = a;
  let right = b;
  while (right !== 0) {
    [left, right] = [right, left % right];
  }
  return left;
}

export function getDifferentDenominatorFractionSubtraction(
  numeratorA: number,
  denominatorA: number,
  numeratorB: number,
  denominatorB: number,
): DifferentDenominatorFractionSubtraction | null {
  const values = [numeratorA, denominatorA, numeratorB, denominatorB];
  if (!values.every(Number.isFinite) || !values.every(Number.isInteger)) return null;
  if (denominatorA < 2 || denominatorA > 10 || denominatorB < 2 || denominatorB > 10) return null;
  if (denominatorA === denominatorB) return null;
  if (numeratorA < 0 || numeratorA >= denominatorA || numeratorB < 0 || numeratorB >= denominatorB) return null;

  const leastCommonDenominator = (denominatorA / gcd(denominatorA, denominatorB)) * denominatorB;
  const multiplierA = leastCommonDenominator / denominatorA;
  const multiplierB = leastCommonDenominator / denominatorB;
  const equivalentNumeratorA = numeratorA * multiplierA;
  const equivalentNumeratorB = numeratorB * multiplierB;
  const differenceNumerator = equivalentNumeratorA - equivalentNumeratorB;
  if (differenceNumerator < 0) return null;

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
    differenceNumerator,
  };
}
