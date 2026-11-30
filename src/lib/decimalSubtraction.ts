export type DecimalSubtractionDigits = {
  wholeA: number;
  tenthsA: number;
  hundredthsA: number;
  wholeB: number;
  tenthsB: number;
  hundredthsB: number;
};

export type DecimalSubtractionResult = {
  minuendHundredths: number;
  subtrahendHundredths: number;
  differenceHundredths: number;
  borrowHundredths: boolean;
  minuendHundredthsAfterBorrow: number;
  tenthsAfterHundredthsBorrow: number;
  borrowTenths: boolean;
  tenthsAfterBorrow: number;
  wholeAAfterBorrow: number;
  hundredthsColumnDifference: number;
  tenthsColumnDifference: number;
  onesColumnDifference: number;
};

function assertDigit(value: number, label: string): void {
  if (!Number.isInteger(value) || value < 0 || value > 9) {
    throw new RangeError(`${label} must be an integer from 0 to 9`);
  }
}

function assertNonzeroWholeDigit(value: number, label: string): void {
  if (!Number.isInteger(value) || value < 1 || value > 9) {
    throw new RangeError(`${label} must be an integer from 1 to 9`);
  }
}

export function calculateDecimalSubtraction(digits: DecimalSubtractionDigits): DecimalSubtractionResult {
  assertNonzeroWholeDigit(digits.wholeA, 'wholeA');
  assertDigit(digits.tenthsA, 'tenthsA');
  assertDigit(digits.hundredthsA, 'hundredthsA');
  assertNonzeroWholeDigit(digits.wholeB, 'wholeB');
  assertDigit(digits.tenthsB, 'tenthsB');
  assertDigit(digits.hundredthsB, 'hundredthsB');

  const minuendHundredths = digits.wholeA * 100 + digits.tenthsA * 10 + digits.hundredthsA;
  const subtrahendHundredths = digits.wholeB * 100 + digits.tenthsB * 10 + digits.hundredthsB;
  if (minuendHundredths < subtrahendHundredths) {
    throw new RangeError('minuend must be greater than or equal to subtrahend');
  }

  const borrowHundredths = digits.hundredthsA < digits.hundredthsB;
  const minuendHundredthsAfterBorrow = digits.hundredthsA + (borrowHundredths ? 10 : 0);
  const tenthsAfterHundredthsBorrow = digits.tenthsA - (borrowHundredths ? 1 : 0);
  const borrowTenths = tenthsAfterHundredthsBorrow < digits.tenthsB;
  const tenthsAfterBorrow = tenthsAfterHundredthsBorrow + (borrowTenths ? 10 : 0);
  const wholeAAfterBorrow = digits.wholeA - (borrowTenths ? 1 : 0);

  return {
    minuendHundredths,
    subtrahendHundredths,
    differenceHundredths: minuendHundredths - subtrahendHundredths,
    borrowHundredths,
    minuendHundredthsAfterBorrow,
    tenthsAfterHundredthsBorrow,
    borrowTenths,
    tenthsAfterBorrow,
    wholeAAfterBorrow,
    hundredthsColumnDifference: minuendHundredthsAfterBorrow - digits.hundredthsB,
    tenthsColumnDifference: tenthsAfterBorrow - digits.tenthsB,
    onesColumnDifference: wholeAAfterBorrow - digits.wholeB,
  };
}

export function formatDecimalHundredths(totalHundredths: number): string {
  if (!Number.isInteger(totalHundredths) || totalHundredths < 0 || totalHundredths > 899) {
    throw new RangeError('totalHundredths must be an integer from 0 to 899');
  }
  const whole = Math.floor(totalHundredths / 100);
  const fractional = String(totalHundredths % 100).padStart(2, '0');
  return `${whole}.${fractional}`;
}
