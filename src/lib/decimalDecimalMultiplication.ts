export const DECIMAL_DECIMAL_MULTIPLICATION_MAX_HUNDREDTHS = 100;
export const DECIMAL_DECIMAL_MULTIPLICATION_MAX_TENTHS = 10;

export type DecimalDecimalMultiplicationResult = {
  precisionMode: 0 | 1 | 2 | 3;
  tenthsA: number;
  hundredthsA: number;
  tenthsB: number;
  hundredthsB: number;
  productTenThousandths: number;
  factorAInputText: string;
  factorAText: string;
  factorBInputText: string;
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
 * is entered in tenths and padded to hundredths at the model boundary. In the
 * third mode, factor B is entered in tenths and padded for the same grid. In
 * the fourth mode, both factors are entered in tenths and padded.
 * Factors remain in 0.00–1.00 for the unit-square model; the product is exact to 1/10,000.
 */
export function calculateDecimalDecimalMultiplication(
  params: Readonly<Record<string, number | undefined>>,
): DecimalDecimalMultiplicationResult {
  const precisionMode: 0 | 1 | 2 | 3 = params.precisionMode === 1 ? 1 : params.precisionMode === 2 ? 2 : params.precisionMode === 3 ? 3 : 0;
  const tenthsA = normalizeTenths(params.tenthsA, 6);
  const hundredthsA = precisionMode === 1 || precisionMode === 3
    ? tenthsA * 10
    : normalizeHundredths(params.hundredthsA, 24);
  const tenthsB = normalizeTenths(params.tenthsB, 3);
  const hundredthsB = precisionMode === 2 || precisionMode === 3 ? tenthsB * 10 : normalizeHundredths(params.hundredthsB, 36);
  const productTenThousandths = hundredthsA * hundredthsB;
  const factorAInputText = precisionMode === 1 || precisionMode === 3 ? (tenthsA / 10).toFixed(1) : (hundredthsA / 100).toFixed(2);
  const factorBInputText = precisionMode === 2 || precisionMode === 3 ? (tenthsB / 10).toFixed(1) : (hundredthsB / 100).toFixed(2);

  return {
    precisionMode,
    tenthsA,
    hundredthsA,
    tenthsB,
    hundredthsB,
    productTenThousandths,
    factorAInputText,
    factorAText: (hundredthsA / 100).toFixed(2),
    factorBInputText,
    factorBText: (hundredthsB / 100).toFixed(2),
    productText: (productTenThousandths / 10_000).toFixed(4),
  };
}
