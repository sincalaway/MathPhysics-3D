export type RatioInput = {
  redCount: number;
  blueCount: number;
};

export type RatioResult = RatioInput & {
  greatestCommonDivisor: number;
  simplifiedRed: number;
  simplifiedBlue: number;
  quotient: number;
  decimal: string;
  decimalIsExact: boolean;
};

function assertIntegerInRange(value: number, label: string, min: number, max: number): void {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new RangeError(`${label} must be an integer from ${min} to ${max}`);
  }
}

function greatestCommonDivisor(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) {
    [left, right] = [right, left % right];
  }
  return left || 1;
}

function hasTerminatingDecimal(denominator: number): boolean {
  let remaining = denominator;
  for (const factor of [2, 5]) {
    while (remaining % factor === 0) remaining /= factor;
  }
  return remaining === 1;
}

function terminatingDecimalPlaces(denominator: number): number {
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
  return Math.max(twos, fives);
}

function formatDecimal(numerator: number, denominator: number, exact: boolean): string {
  if (numerator === 0) return '0';
  if (exact) {
    const places = terminatingDecimalPlaces(denominator);
    return (numerator / denominator).toFixed(places).replace(/\.0+$|(?<=\.[0-9]*)0+$/, '').replace(/\.$/, '');
  }
  return (numerator / denominator).toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
}

export function calculateRatio({ redCount, blueCount }: RatioInput): RatioResult {
  assertIntegerInRange(redCount, 'redCount', 0, 12);
  assertIntegerInRange(blueCount, 'blueCount', 1, 12);

  const greatestCommonDivisorValue = greatestCommonDivisor(redCount, blueCount);
  const simplifiedRed = redCount / greatestCommonDivisorValue;
  const simplifiedBlue = blueCount / greatestCommonDivisorValue;
  const decimalIsExact = hasTerminatingDecimal(simplifiedBlue);

  return {
    redCount,
    blueCount,
    greatestCommonDivisor: greatestCommonDivisorValue,
    simplifiedRed,
    simplifiedBlue,
    quotient: redCount / blueCount,
    decimal: formatDecimal(redCount, blueCount, decimalIsExact),
    decimalIsExact,
  };
}
