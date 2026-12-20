export interface JuniorSimilarTriangleProportionsState {
  scaleNumerator: number;
  scaleValue: number;
  scaleLabel: string;
  smallSides: { ab: number; bc: number; ac: number };
  largeSides: { de: number; ef: number; df: number };
  largeSideLabels: { de: string; ef: string; df: string };
  ratioEquation: string;
  crossMultiplication: string;
  solution: string;
  x: number;
  xLabel: string;
  checksPass: boolean;
}

function gcd(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) [left, right] = [right, left % right];
  return left || 1;
}

function formatRational(numerator: number, denominator: number): string {
  const divisor = gcd(numerator, denominator);
  const reducedNumerator = numerator / divisor;
  const reducedDenominator = denominator / divisor;
  return reducedDenominator === 1 ? String(reducedNumerator) : `${reducedNumerator}/${reducedDenominator}`;
}

function formatLength(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, '');
}

/**
 * Demonstrates a given pair of similar 3-4-5 triangles. The scale factor λ
 * is selected from {1/2, 1, 3/2, 2}; it is a finite example control, not a
 * restriction on the general proportionality property.
 */
export function computeJuniorSimilarTriangleProportions(scaleNumerator: number): JuniorSimilarTriangleProportionsState {
  if (!Number.isSafeInteger(scaleNumerator) || scaleNumerator < 1 || scaleNumerator > 4) {
    throw new RangeError('相似比示例只能取 1/2、1、3/2 或 2。');
  }

  const scaleValue = scaleNumerator / 2;
  const smallSides = { ab: 4, bc: 3, ac: 5 };
  const largeSides = {
    de: smallSides.ab * scaleValue,
    ef: smallSides.bc * scaleValue,
    df: smallSides.ac * scaleValue,
  };
  const x = largeSides.ef;
  const deLabel = formatLength(largeSides.de);
  const efLabel = formatLength(largeSides.ef);
  const dfLabel = formatLength(largeSides.df);
  const ratioEquation = `${smallSides.ab}/${deLabel} = ${smallSides.bc}/x`;
  const crossMultiplication = `${smallSides.ab}x = ${formatLength(largeSides.de * smallSides.bc)}`;

  return {
    scaleNumerator,
    scaleValue,
    scaleLabel: formatRational(scaleNumerator, 2),
    smallSides,
    largeSides,
    largeSideLabels: { de: deLabel, ef: efLabel, df: dfLabel },
    ratioEquation,
    crossMultiplication,
    solution: `x = ${efLabel} cm`,
    x,
    xLabel: efLabel,
    checksPass:
      smallSides.ab * largeSides.ef === largeSides.de * smallSides.bc &&
      smallSides.ab * largeSides.df === largeSides.de * smallSides.ac &&
      smallSides.bc * largeSides.df === largeSides.ef * smallSides.ac,
  };
}
