export type FourthTermProportionInput = {
  a: number;
  b: number;
  c: number;
};

export type FourthTermProportionResult = FourthTermProportionInput & {
  innerProduct: number;
  xNumerator: number;
  xDenominator: number;
  xValue: number;
  xText: string;
  decimalText: string;
  decimalIsExact: boolean;
};

const MAX_PROPORTION_TERM = 99;

function assertPositiveIntegerInRange(value: number, label: string): void {
  if (!Number.isInteger(value) || value < 1 || value > MAX_PROPORTION_TERM) {
    throw new RangeError(`${label} must be a positive integer from 1 to ${MAX_PROPORTION_TERM}`);
  }
}

function greatestCommonDivisor(a: number, b: number): number {
  let left = a;
  let right = b;
  while (right !== 0) {
    [left, right] = [right, left % right];
  }
  return left;
}

function terminatingDecimalPlaces(denominator: number): number | null {
  let remaining = denominator;
  let twos = 0;
  let fives = 0;

  while (remaining % 2 === 0) {
    remaining /= 2;
    twos += 1;
  }
  while (remaining % 5 === 0) {
    remaining /= 5;
    fives += 1;
  }

  return remaining === 1 ? Math.max(twos, fives) : null;
}

function formatDecimal(numerator: number, denominator: number, exactPlaces: number | null): string {
  const places = exactPlaces ?? 6;
  if (places === 0) return String(numerator / denominator);
  return (numerator / denominator).toFixed(places).replace(/0+$/, '').replace(/\.$/, '');
}

/**
 * Solves a positive-integer proportion a:b = c:x by cross multiplication:
 * a*x = b*c. The positive-integer input range is a demonstration boundary,
 * not a restriction on the proportion identity in general.
 */
export function calculateFourthTermProportion(
  { a, b, c }: FourthTermProportionInput,
): FourthTermProportionResult {
  assertPositiveIntegerInRange(a, 'a');
  assertPositiveIntegerInRange(b, 'b');
  assertPositiveIntegerInRange(c, 'c');

  const innerProduct = b * c;
  const divisor = greatestCommonDivisor(innerProduct, a);
  const xNumerator = innerProduct / divisor;
  const xDenominator = a / divisor;
  const exactPlaces = terminatingDecimalPlaces(xDenominator);
  const decimalIsExact = exactPlaces !== null;
  const decimalText = formatDecimal(xNumerator, xDenominator, exactPlaces);

  return {
    a,
    b,
    c,
    innerProduct,
    xNumerator,
    xDenominator,
    xValue: xNumerator / xDenominator,
    xText: xDenominator === 1 ? String(xNumerator) : `${xNumerator}/${xDenominator}`,
    decimalText,
    decimalIsExact,
  };
}
