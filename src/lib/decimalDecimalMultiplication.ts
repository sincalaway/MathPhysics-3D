export const DECIMAL_DECIMAL_MULTIPLICATION_MAX_TENTHS = 10;

export type DecimalDecimalMultiplicationResult = {
  tenthsA: number;
  tenthsB: number;
  productHundredths: number;
  factorAText: string;
  factorBText: string;
  productText: string;
};

function normalizeTenths(value: number | undefined, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(0, Math.min(DECIMAL_DECIMAL_MULTIPLICATION_MAX_TENTHS, Math.round(value as number)));
}

/**
 * Multiplies two non-negative tenths as integer counts, avoiding floating-point
 * artifacts. The 0.0–1.0 range is for the area-grid animation, not the formula.
 */
export function calculateDecimalDecimalMultiplication(
  params: Readonly<Record<string, number | undefined>>,
): DecimalDecimalMultiplicationResult {
  const tenthsA = normalizeTenths(params.tenthsA, 4);
  const tenthsB = normalizeTenths(params.tenthsB, 6);
  const productHundredths = tenthsA * tenthsB;

  return {
    tenthsA,
    tenthsB,
    productHundredths,
    factorAText: (tenthsA / 10).toFixed(1),
    factorBText: (tenthsB / 10).toFixed(1),
    productText: (productHundredths / 100).toFixed(2),
  };
}
