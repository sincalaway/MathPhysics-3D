export type JuniorBinomialMultiplyBinomialResult = {
  a: number;
  b: number;
  c: number;
  d: number;
  firstProduct: number;
  outerProduct: number;
  innerProduct: number;
  lastProduct: number;
  middleCoefficient: number;
  inputExpression: string;
  firstDistribution: string;
  outerDistribution: string;
  innerDistribution: string;
  lastDistribution: string;
  fourTermExpression: string;
  combineLikeTerms: string;
  expandedExpression: string;
};

const MIN = 1;
const MAX = 6;

function validate(value: number, name: string): number {
  if (!Number.isInteger(value) || value < MIN || value > MAX) {
    throw new RangeError(`${name} must be an integer between 1 and 6`);
  }
  return value;
}

function xTerm(coefficient: number): string {
  return `${coefficient === 1 ? '' : coefficient}x`;
}

function xSquaredTerm(coefficient: number): string {
  return `${coefficient === 1 ? '' : coefficient}x²`;
}

export function computeJuniorBinomialMultiplyBinomial(rawA: number, rawB: number, rawC: number, rawD: number): JuniorBinomialMultiplyBinomialResult {
  const a = validate(rawA, 'a');
  const b = validate(rawB, 'b');
  const c = validate(rawC, 'c');
  const d = validate(rawD, 'd');
  const firstProduct = a * c;
  const outerProduct = a * d;
  const innerProduct = b * c;
  const lastProduct = b * d;
  const middleCoefficient = outerProduct + innerProduct;
  const inputExpression = `(${xTerm(a)} + ${b})(${xTerm(c)} + ${d})`;
  const expandedExpression = `${xSquaredTerm(firstProduct)} + ${xTerm(middleCoefficient)} + ${lastProduct}`;

  return {
    a, b, c, d, firstProduct, outerProduct, innerProduct, lastProduct, middleCoefficient,
    inputExpression,
    firstDistribution: `${xTerm(a)}·${xTerm(c)}=${xSquaredTerm(firstProduct)}`,
    outerDistribution: `${xTerm(a)}·${d}=${xTerm(outerProduct)}`,
    innerDistribution: `${b}·${xTerm(c)}=${xTerm(innerProduct)}`,
    lastDistribution: `${b}·${d}=${lastProduct}`,
    fourTermExpression: `${xSquaredTerm(firstProduct)} + ${xTerm(outerProduct)} + ${xTerm(innerProduct)} + ${lastProduct}`,
    combineLikeTerms: `${xTerm(outerProduct)} + ${xTerm(innerProduct)} = ${xTerm(middleCoefficient)}`,
    expandedExpression,
  };
}
