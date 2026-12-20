export type JuniorBinomialSquareResult = {
  a: number;
  sign: 1 | -1;
  square: number;
  inputExpression: string;
  productExpression: string;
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

function validateA(value: number): number {
  if (!Number.isInteger(value) || value < MIN || value > MAX) {
    throw new RangeError('a must be an integer between 1 and 6');
  }
  return value;
}

function validateSign(value: number): 1 | -1 {
  if (value !== 1 && value !== -1) {
    throw new RangeError('sign must be 1 or -1');
  }
  return value;
}

function xTerm(coefficient: number): string {
  return `${coefficient === 1 ? '' : coefficient}x`;
}

export function computeJuniorBinomialSquare(rawA: number, rawSign = 1): JuniorBinomialSquareResult {
  const a = validateA(rawA);
  const sign = validateSign(rawSign);
  const square = a * a;
  const signedConstant = sign === 1 ? `${a}` : `−${a}`;
  const signedCrossTerm = sign === 1 ? xTerm(a) : `−${xTerm(a)}`;
  const combinedCrossTerm = sign === 1 ? xTerm(2 * a) : `−${xTerm(2 * a)}`;
  const signText = sign === 1 ? '+' : '−';
  const inputExpression = `(x ${signText} ${a})²`;
  const productExpression = `(x ${signText} ${a})(x ${signText} ${a})`;

  return {
    a,
    sign,
    square,
    inputExpression,
    productExpression,
    firstDistribution: 'x·x=x²',
    outerDistribution: `x·(${signedConstant})=${signedCrossTerm}`,
    innerDistribution: `${signedConstant}·x=${signedCrossTerm}`,
    lastDistribution: `(${signedConstant})·(${signedConstant})=${square}`,
    fourTermExpression: `x² ${signText} ${xTerm(a)} ${signText} ${xTerm(a)} + ${square}`,
    combineLikeTerms: `${signedCrossTerm} ${signText} ${xTerm(a)} = ${combinedCrossTerm}`,
    expandedExpression: `x² ${signText} ${xTerm(2 * a)} + ${square}`,
  };
}
