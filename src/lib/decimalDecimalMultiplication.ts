export const DECIMAL_DECIMAL_MULTIPLICATION_MAX_HUNDREDTHS = 100;
export const DECIMAL_DECIMAL_MULTIPLICATION_MAX_TENTHS = 10;

export type DecimalDecimalMultiplicationResult = {
  precisionMode: 0 | 1;
  tenthsA: number;
  hundredthsA: number;
  hundredthsB: number;
  productTenThousandths: number;
  factorAInputText: string;
  factorAText: string;
  factorBText: string;
  productText: string;
};

function normalizeHundredths(value: number | undefined, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(0, Math.min(DECIMAL_DECIMAL_MULTIPLICATION_MAX_HUNDREDTHS, Math.round(value as number)));
}

function normalizeTenths(value: number | undefined, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(0, Math.min(DECIMAL_DECIMAL_MULTIPLICATION_MAX_TENTHS, Math.round(value as number)));
}

/**
 * Multiplies two non-negative hundredths as integers. In mixed mode, factor A
 * is entered in tenths and padded to hundredths at the model boundary. Factors
 * remain in 0.00–1.00 for the unit-square model; the product is exact to 1/10,000.
 */
export function calculateDecimalDecimalMultiplication(
  params: Readonly<Record<string, number | undefined>>,
): DecimalDecimalMultiplicationResult {
  const precisionMode: 0 | 1 = params.precisionMode === 1 ? 1 : 0;
  const tenthsA = normalizeTenths(params.tenthsA, 6);
  const hundredthsA = precisionMode === 1
    ? tenthsA * 10
    : normalizeHundredths(params.hundredthsA, 24);
  const hundredthsB = normalizeHundredths(params.hundredthsB, 36);
  const productTenThousandths = hundredthsA * hundredthsB;
  const factorAInputText = precisionMode === 1 ? (tenthsA / 10).toFixed(1) : (hundredthsA / 100).toFixed(2);

  return {
    precisionMode,
    tenthsA,
    hundredthsA,
    hundredthsB,
    productTenThousandths,
    factorAInputText,
    factorAText: (hundredthsA / 100).toFixed(2),
    factorBText: (hundredthsB / 100).toFixed(2),
    productText: (productTenThousandths / 10_000).toFixed(4),
  };
}
