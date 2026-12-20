export type JuniorMonomialMultiplyPolynomialResult = {
  k: number;
  a: number;
  b: number;
  firstProduct: number;
  secondProduct: number;
  inputExpression: string;
  firstDistribution: string;
  secondDistribution: string;
  expandedExpression: string;
  factoredExpression: string;
};

const MIN = 1;
const MAX = 6;

function validate(value: number, name: string): number {
  if (!Number.isInteger(value) || value < MIN || value > MAX) {
    throw new RangeError(`${name} must be an integer between 1 and 6`);
  }
  return value;
}

function term(coefficient: number, power: 'x' | 'x²'): string {
  return `${coefficient === 1 ? '' : coefficient}${power}`;
}

export function computeJuniorMonomialMultiplyPolynomial(rawK: number, rawA: number, rawB: number): JuniorMonomialMultiplyPolynomialResult {
  const k = validate(rawK, 'k');
  const a = validate(rawA, 'a');
  const b = validate(rawB, 'b');
  const firstProduct = k * a;
  const secondProduct = k * b;
  const inputExpression = `${k}x(${a} + ${b}x)`;
  const expandedExpression = `${term(firstProduct, 'x')} + ${term(secondProduct, 'x²')}`;
  return {
    k, a, b, firstProduct, secondProduct, inputExpression,
    firstDistribution: `${k}x·${a}=${term(firstProduct, 'x')}`,
    secondDistribution: `${k}x·${b}x=${term(secondProduct, 'x²')}`,
    expandedExpression,
    factoredExpression: `${term(firstProduct, 'x')} + ${term(secondProduct, 'x²')}`,
  };
}
