export type JuniorCommonFactorResult = {
  a: number;
  b: number;
  gcd: number;
  commonFactor: string;
  firstQuotient: number;
  secondQuotient: number;
  inputExpression: string;
  factoredExpression: string;
  expandedExpression: string;
};

const MIN_COEFFICIENT = 1;
const MAX_COEFFICIENT = 12;

function validateCoefficient(value: number, name: string): number {
  if (!Number.isInteger(value) || value < MIN_COEFFICIENT || value > MAX_COEFFICIENT) {
    throw new RangeError(`${name} must be an integer between 1 and 12`);
  }
  return value;
}

export function greatestCommonDivisor(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) {
    const remainder = left % right;
    left = right;
    right = remainder;
  }
  return left;
}

function formatTerm(coefficient: number, variable: 'x' | 'x²'): string {
  return `${coefficient === 1 ? '' : coefficient}${variable}`;
}

function formatInside(firstQuotient: number, secondQuotient: number): string {
  return `${firstQuotient === 1 ? '1' : firstQuotient} + ${secondQuotient === 1 ? 'x' : `${secondQuotient}x`}`;
}

export function computeJuniorCommonFactor(rawA: number, rawB: number): JuniorCommonFactorResult {
  const a = validateCoefficient(rawA, 'a');
  const b = validateCoefficient(rawB, 'b');
  const gcd = greatestCommonDivisor(a, b);
  const firstQuotient = a / gcd;
  const secondQuotient = b / gcd;
  const commonFactor = `${gcd === 1 ? '' : gcd}x`;
  const inputExpression = `${formatTerm(a, 'x')} + ${formatTerm(b, 'x²')}`;
  return {
    a,
    b,
    gcd,
    commonFactor,
    firstQuotient,
    secondQuotient,
    inputExpression,
    factoredExpression: `${commonFactor}(${formatInside(firstQuotient, secondQuotient)})`,
    expandedExpression: inputExpression,
  };
}

export function formatJuniorCommonFactorInside(result: JuniorCommonFactorResult): string {
  return formatInside(result.firstQuotient, result.secondQuotient);
}
