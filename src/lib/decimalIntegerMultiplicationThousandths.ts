export type DecimalIntegerMultiplicationThousandthsResult = {
  wholePart: number;
  tenths: number;
  hundredths: number;
  thousandths: number;
  multiplier: number;
  multiplicandThousandths: number;
  productThousandths: number;
  wholeUnits: number;
  remainderThousandths: number;
  thousandthsColumnProduct: number;
  thousandthsDigit: number;
  carryToHundredths: number;
  hundredthsColumnProduct: number;
  hundredthsDigit: number;
  carryToTenths: number;
  tenthsColumnProduct: number;
  tenthsDigit: number;
  carryToOnes: number;
  onesColumnProduct: number;
  onesDigit: number;
  carryToTens: number;
  tensDigit: number;
  multiplicandText: string;
  productText: string;
};

function normalizeDigit(value: number | undefined, fallback: number, minimum = 0): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(minimum, Math.min(9, Math.round(value as number)));
}

function formatThousandths(value: number): string {
  const whole = Math.floor(value / 1000);
  const remainder = String(value % 1000).padStart(3, '0');
  return `${whole}.${remainder}`;
}

/**
 * Models x in [1.000, 9.999] as an integer count of thousandths, then
 * multiplies it by an integer n in [0, 9] without floating-point arithmetic.
 */
export function calculateDecimalIntegerMultiplicationThousandths(
  params: Readonly<Record<string, number | undefined>>,
): DecimalIntegerMultiplicationThousandthsResult {
  const wholePart = normalizeDigit(params.wholePart, 2, 1);
  const tenths = normalizeDigit(params.tenths, 0);
  const hundredths = normalizeDigit(params.hundredths, 3);
  const thousandths = normalizeDigit(params.thousandths, 7);
  const multiplier = normalizeDigit(params.multiplier, 4);
  const multiplicandThousandths = wholePart * 1000 + tenths * 100 + hundredths * 10 + thousandths;
  const productThousandths = multiplicandThousandths * multiplier;

  const thousandthsColumnProduct = thousandths * multiplier;
  const thousandthsDigit = thousandthsColumnProduct % 10;
  const carryToHundredths = Math.floor(thousandthsColumnProduct / 10);
  const hundredthsColumnProduct = hundredths * multiplier + carryToHundredths;
  const hundredthsDigit = hundredthsColumnProduct % 10;
  const carryToTenths = Math.floor(hundredthsColumnProduct / 10);
  const tenthsColumnProduct = tenths * multiplier + carryToTenths;
  const tenthsDigit = tenthsColumnProduct % 10;
  const carryToOnes = Math.floor(tenthsColumnProduct / 10);
  const onesColumnProduct = wholePart * multiplier + carryToOnes;
  const onesDigit = onesColumnProduct % 10;
  const carryToTens = Math.floor(onesColumnProduct / 10);
  const tensDigit = carryToTens;
  const wholeUnits = Math.floor(productThousandths / 1000);
  const remainderThousandths = productThousandths % 1000;

  return {
    wholePart,
    tenths,
    hundredths,
    thousandths,
    multiplier,
    multiplicandThousandths,
    productThousandths,
    wholeUnits,
    remainderThousandths,
    thousandthsColumnProduct,
    thousandthsDigit,
    carryToHundredths,
    hundredthsColumnProduct,
    hundredthsDigit,
    carryToTenths,
    tenthsColumnProduct,
    tenthsDigit,
    carryToOnes,
    onesColumnProduct,
    onesDigit,
    carryToTens,
    tensDigit,
    multiplicandText: formatThousandths(multiplicandThousandths),
    productText: formatThousandths(productThousandths),
  };
}
