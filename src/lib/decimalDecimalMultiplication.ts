export const DECIMAL_DECIMAL_MULTIPLICATION_MAX_HUNDREDTHS = 100;

export type DecimalDecimalMultiplicationResult = {
  hundredthsA: number;
  hundredthsB: number;
  productTenThousandths: number;
  factorAText: string;
  factorBText: string;
  productText: string;
};

function normalizeHundredths(value: number | undefined, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(0, Math.min(DECIMAL_DECIMAL_MULTIPLICATION_MAX_HUNDREDTHS, Math.round(value as number)));
}

/**
 * Multiplies two non-negative hundredths as integers. Factors remain in
 * 0.00–1.00 for the unit-square model; the product is exact to 1/10,000.
 */
export function calculateDecimalDecimalMultiplication(
  params: Readonly<Record<string, number | undefined>>,
): DecimalDecimalMultiplicationResult {
  const hundredthsA = normalizeHundredths(params.hundredthsA, 24);
  const hundredthsB = normalizeHundredths(params.hundredthsB, 36);
  const productTenThousandths = hundredthsA * hundredthsB;

  return {
    hundredthsA,
    hundredthsB,
    productTenThousandths,
    factorAText: (hundredthsA / 100).toFixed(2),
    factorBText: (hundredthsB / 100).toFixed(2),
    productText: (productTenThousandths / 10_000).toFixed(4),
  };
}
