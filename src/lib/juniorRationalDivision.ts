export type JuniorRationalDivisionSign = 'positive' | 'negative' | 'zero';

export type JuniorRationalDivisionResult =
  | {
      a: number;
      b: number;
      status: 'valid';
      reciprocal: number;
      quotient: number;
      sign: JuniorRationalDivisionSign;
    }
  | {
      a: number;
      b: 0;
      status: 'undefined';
    };

export const JUNIOR_RATIONAL_DIVISION_MIN = -5;
export const JUNIOR_RATIONAL_DIVISION_MAX = 5;
export const JUNIOR_RATIONAL_DIVISION_STEP = 0.5;

function normalizeZero(value: number): number {
  return value === 0 ? 0 : value;
}

function validateInput(value: number, name: string): number {
  if (!Number.isFinite(value)
    || value < JUNIOR_RATIONAL_DIVISION_MIN
    || value > JUNIOR_RATIONAL_DIVISION_MAX
    || Math.abs(value / JUNIOR_RATIONAL_DIVISION_STEP - Math.round(value / JUNIOR_RATIONAL_DIVISION_STEP)) > 1e-9) {
    throw new RangeError(`${name} must be a finite half-step rational example between -5 and 5`);
  }
  return normalizeZero(value);
}

/** Compute a ÷ b as a × (1/b) for the junior rational-number division example. */
export function computeJuniorRationalDivision(
  rawA: number,
  rawB: number,
): JuniorRationalDivisionResult {
  const a = validateInput(rawA, 'a');
  const b = validateInput(rawB, 'b');

  if (b === 0) {
    return { a, b: 0, status: 'undefined' };
  }

  const reciprocal = 1 / b;
  const quotient = a * reciprocal;
  if (!Number.isFinite(reciprocal) || !Number.isFinite(quotient)) {
    throw new RangeError('Rational division exceeds the finite number range');
  }
  if (a !== 0 && quotient === 0) {
    throw new RangeError('Rational division underflows the finite number range');
  }

  const normalizedQuotient = normalizeZero(quotient);
  const sign: JuniorRationalDivisionSign = normalizedQuotient === 0
    ? 'zero'
    : normalizedQuotient < 0 ? 'negative' : 'positive';

  return {
    a,
    b,
    status: 'valid',
    reciprocal,
    quotient: normalizedQuotient,
    sign,
  };
}
