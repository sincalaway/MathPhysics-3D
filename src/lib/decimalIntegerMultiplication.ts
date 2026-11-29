export const DECIMAL_INTEGER_MULTIPLICATION_MAX_DIGIT = 9;

export type DecimalIntegerMultiplicationResult = {
  tenths: number;
  hundredths: number;
  multiplier: number;
  multiplicandHundredths: number;
  productHundredths: number;
  wholeUnits: number;
  remainderHundredths: number;
  multiplicandText: string;
  productText: string;
};

function normalizeDigit(value: number | undefined, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(0, Math.min(DECIMAL_INTEGER_MULTIPLICATION_MAX_DIGIT, Math.round(value as number)));
}

/**
 * Models a two-decimal-place number from 0.00 to 0.99 as an integer count of
 * hundredths, then multiplies by a non-negative integer from 0 through 9.
 */
export function calculateDecimalIntegerMultiplication(
  params: Readonly<Record<string, number | undefined>>,
): DecimalIntegerMultiplicationResult {
  const tenths = normalizeDigit(params.tenths, 2);
  const hundredths = normalizeDigit(params.hundredths, 4);
  const multiplier = normalizeDigit(params.multiplier, 3);
  const multiplicandHundredths = tenths * 10 + hundredths;
  const productHundredths = multiplicandHundredths * multiplier;

  return {
    tenths,
    hundredths,
    multiplier,
    multiplicandHundredths,
    productHundredths,
    wholeUnits: Math.floor(productHundredths / 100),
    remainderHundredths: productHundredths % 100,
    multiplicandText: (multiplicandHundredths / 100).toFixed(2),
    productText: (productHundredths / 100).toFixed(2),
  };
}
