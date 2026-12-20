export type JuniorRationalMultiplicationSign = 'positive' | 'negative' | 'zero';
export type JuniorRationalMultiplicationSignRule = 'same-sign' | 'different-sign' | 'zero-factor';

export type JuniorRationalMultiplicationResult = {
  a: number;
  b: number;
  product: number;
  magnitude: number;
  sign: JuniorRationalMultiplicationSign;
  signRule: JuniorRationalMultiplicationSignRule;
};

function normalizeZero(value: number): number {
  return value === 0 ? 0 : value;
}

/** Multiply two finite rational-number examples and report sign separately from magnitude. */
export function computeJuniorRationalMultiplication(
  rawA: number,
  rawB: number,
): JuniorRationalMultiplicationResult {
  if (!Number.isFinite(rawA)) throw new RangeError('a must be a finite number');
  if (!Number.isFinite(rawB)) throw new RangeError('b must be a finite number');

  const a = normalizeZero(rawA);
  const b = normalizeZero(rawB);
  const product = a * b;

  if (!Number.isFinite(product)) {
    throw new RangeError('Rational multiplication exceeds the finite number range');
  }
  if (a !== 0 && b !== 0 && product === 0) {
    throw new RangeError('Rational multiplication underflows the finite number range');
  }

  const signRule: JuniorRationalMultiplicationSignRule = a === 0 || b === 0
    ? 'zero-factor'
    : Math.sign(a) === Math.sign(b)
      ? 'same-sign'
      : 'different-sign';
  const sign: JuniorRationalMultiplicationSign = signRule === 'zero-factor'
    ? 'zero'
    : signRule === 'same-sign'
      ? 'positive'
      : 'negative';
  const normalizedProduct = normalizeZero(product);

  return {
    a,
    b,
    product: normalizedProduct,
    magnitude: Math.abs(normalizedProduct),
    sign,
    signRule,
  };
}
