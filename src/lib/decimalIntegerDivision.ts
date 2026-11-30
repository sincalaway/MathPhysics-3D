export const DECIMAL_INTEGER_DIVISION_MAX_HUNDREDTHS = 999;
export const DECIMAL_INTEGER_DIVISION_MIN_DIVISOR = 1;
export const DECIMAL_INTEGER_DIVISION_MAX_DIVISOR = 9;

export type DecimalIntegerDivisionResult = {
  precisionMode: number;
  dividendHundredths: number;
  divisor: number;
  dividendText: string;
  paddedDividendText: string;
  wholeQuotientHundredths: number;
  remainderHundredths: number;
  thirdDecimalDigit: number;
  remainderAfterThousandths: number;
  quotientThroughThousandthsText: string;
  roundedQuotientHundredths: number;
  quotientText: string;
  isExactToHundredth: boolean;
  roundsUp: boolean;
};

function normalizeInteger(value: number | undefined, fallback: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.round(value as number)));
}

function formatHundredths(value: number): string {
  const whole = Math.floor(value / 100);
  const fraction = String(value % 100).padStart(2, '0');
  return `${whole}.${fraction}`;
}

function formatTenths(value: number): string {
  return `${Math.floor(value / 10)}.${value % 10}`;
}

function formatThousandths(value: number): string {
  const whole = Math.floor(value / 1000);
  const fraction = String(value % 1000).padStart(3, '0');
  return `${whole}.${fraction}`;
}

/**
 * Treats a non-negative dividend with up to two decimal places as integer hundredths.
 * Tenths-mode inputs are padded with a zero in the hundredths place.
 * Exact quotients retain two decimals; other quotients are rounded half-up to
 * the nearest hundredth after inspecting the third decimal digit.
 */
export function calculateDecimalIntegerDivision(
  params: Readonly<Record<string, number | undefined>>,
): DecimalIntegerDivisionResult {
  const precisionMode = normalizeInteger(params.precisionMode, 0, 0, 1);
  const dividendTenths = normalizeInteger(params.dividendTenths, 64, 0, 99);
  const dividendHundredths = precisionMode === 1
    ? dividendTenths * 10
    : normalizeInteger(params.dividendHundredths, 648, 0, DECIMAL_INTEGER_DIVISION_MAX_HUNDREDTHS);
  const divisor = normalizeInteger(
    params.divisor,
    3,
    DECIMAL_INTEGER_DIVISION_MIN_DIVISOR,
    DECIMAL_INTEGER_DIVISION_MAX_DIVISOR,
  );
  const wholeQuotientHundredths = Math.floor(dividendHundredths / divisor);
  const remainderHundredths = dividendHundredths % divisor;
  const thirdDecimalDigit = Math.floor((remainderHundredths * 10) / divisor);
  const remainderAfterThousandths = (remainderHundredths * 10) % divisor;
  const isExactToHundredth = remainderHundredths === 0;
  const roundedQuotientHundredths = Math.floor((2 * dividendHundredths + divisor) / (2 * divisor));
  const quotientThroughThousandths = wholeQuotientHundredths * 10 + thirdDecimalDigit;
  const dividendText = precisionMode === 1
    ? formatTenths(dividendTenths)
    : formatHundredths(dividendHundredths);

  return {
    precisionMode,
    dividendHundredths,
    divisor,
    dividendText,
    paddedDividendText: formatHundredths(dividendHundredths),
    wholeQuotientHundredths,
    remainderHundredths,
    thirdDecimalDigit,
    remainderAfterThousandths,
    quotientThroughThousandthsText: formatThousandths(quotientThroughThousandths),
    roundedQuotientHundredths,
    quotientText: formatHundredths(roundedQuotientHundredths),
    isExactToHundredth,
    roundsUp: !isExactToHundredth && roundedQuotientHundredths > wholeQuotientHundredths,
  };
}
