export type JuniorDifferenceOfSquaresResult = {
  a: number;
  square: number;
  inputExpression: string;
  firstDistribution: string;
  outerDistribution: string;
  innerDistribution: string;
  lastDistribution: string;
  fourTermExpression: string;
  cancelOpposites: string;
  expandedExpression: string;
};

const MIN = 1;
const MAX = 6;

function validate(value: number): number {
  if (!Number.isInteger(value) || value < MIN || value > MAX) {
    throw new RangeError('a must be an integer between 1 and 6');
  }
  return value;
}

function xTerm(coefficient: number): string {
  return `${coefficient === 1 ? '' : coefficient}x`;
}

export function computeJuniorDifferenceOfSquares(rawA: number): JuniorDifferenceOfSquaresResult {
  const a = validate(rawA);
  const square = a * a;
  const positiveCrossTerm = xTerm(a);
  const negativeCrossTerm = `−${positiveCrossTerm}`;

  return {
    a,
    square,
    inputExpression: `(x + ${a})(x − ${a})`,
    firstDistribution: 'x·x=x²',
    outerDistribution: `x·(−${a})=${negativeCrossTerm}`,
    innerDistribution: `${a}·x=${positiveCrossTerm}`,
    lastDistribution: `${a}·(−${a})=−${square}`,
    fourTermExpression: `x² − ${positiveCrossTerm} + ${positiveCrossTerm} − ${square}`,
    cancelOpposites: `${negativeCrossTerm} + ${positiveCrossTerm} = 0`,
    expandedExpression: `x² − ${square}`,
  };
}
