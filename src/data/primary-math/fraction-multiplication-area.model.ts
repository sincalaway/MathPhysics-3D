export interface FractionMultiplicationAreaState {
  numeratorA: number;
  denominatorA: number;
  numeratorB: number;
  denominatorB: number;
  productNumerator: number;
  productDenominator: number;
  greatestCommonDivisor: number;
  simplifiedNumerator: number;
  simplifiedDenominator: number;
  overlapCellCount: number;
  totalCellCount: number;
}

function gcd(a: number, b: number): number {
  let left = a;
  let right = b;
  while (right !== 0) {
    [left, right] = [right, left % right];
  }
  return left;
}

/** Exact product and rectangular-grid counts for two positive proper fractions. */
export function getFractionMultiplicationArea(
  numeratorA: number,
  denominatorA: number,
  numeratorB: number,
  denominatorB: number,
): FractionMultiplicationAreaState | null {
  const values = [numeratorA, denominatorA, numeratorB, denominatorB];
  if (!values.every(Number.isFinite) || !values.every(Number.isInteger)) return null;
  if (denominatorA < 2 || denominatorA > 12 || denominatorB < 2 || denominatorB > 12) return null;
  if (numeratorA < 1 || numeratorA >= denominatorA || numeratorB < 1 || numeratorB >= denominatorB) return null;

  const productNumerator = numeratorA * numeratorB;
  const productDenominator = denominatorA * denominatorB;
  const greatestCommonDivisor = gcd(productNumerator, productDenominator);

  return {
    numeratorA,
    denominatorA,
    numeratorB,
    denominatorB,
    productNumerator,
    productDenominator,
    greatestCommonDivisor,
    simplifiedNumerator: productNumerator / greatestCommonDivisor,
    simplifiedDenominator: productDenominator / greatestCommonDivisor,
    overlapCellCount: productNumerator,
    totalCellCount: productDenominator,
  };
}
