export const DECIMAL_INTEGER_MULTIPLICATION_MAX_DIGIT = 9;

export type DecimalIntegerMultiplicationResult = {
  precisionMode: number;
  wholePart: number;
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

function formatHundredths(value: number): string {
  const whole = Math.floor(value / 100);
  const remainder = String(value % 100).padStart(2, '0');
  return `${whole}.${remainder}`;
}

/**
 * Models a two-decimal-place number from 0.00 to 9.99 as an integer count of
 * hundredths, then multiplies by a non-negative integer from 0 through 9.
 */
export function calculateDecimalIntegerMultiplication(
  params: Readonly<Record<string, number | undefined>>,
): DecimalIntegerMultiplicationResult {
  const precisionMode = normalizeDigit(params.precisionMode, 0) > 0 ? 1 : 0;
  const wholePart = normalizeDigit(params.wholePart, 0);
  const tenths = normalizeDigit(params.tenths, 2);
  const hundredths = precisionMode === 1 ? 0 : normalizeDigit(params.hundredths, 4);
  const multiplier = normalizeDigit(params.multiplier, 3);
  const multiplicandHundredths = wholePart * 100 + tenths * 10 + hundredths;
  const productHundredths = multiplicandHundredths * multiplier;

  return {
    precisionMode,
    wholePart,
    tenths,
    hundredths,
    multiplier,
    multiplicandHundredths,
    productHundredths,
    wholeUnits: Math.floor(productHundredths / 100),
    remainderHundredths: productHundredths % 100,
    multiplicandText: formatHundredths(multiplicandHundredths),
    productText: formatHundredths(productHundredths),
  };
}
