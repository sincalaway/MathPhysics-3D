export type DecimalSubtractionThousandthsDigits = {
  wholeA: number;
  tenthsA: number;
  hundredthsA: number;
  thousandthsA: number;
  wholeB: number;
  tenthsB: number;
  hundredthsB: number;
  thousandthsB: number;
};

export type DecimalSubtractionThousandthsResult =
  | {
      valid: true;
      minuendThousandths: number;
      subtrahendThousandths: number;
      differenceThousandths: number;
      borrowThousandths: boolean;
      thousandthsAfterBorrow: number;
      hundredthsBeforeBorrow: number;
      borrowHundredths: boolean;
      hundredthsAfterBorrow: number;
      tenthsBeforeBorrow: number;
      borrowTenths: boolean;
      tenthsAfterBorrow: number;
      wholeAAfterBorrow: number;
      thousandthsColumnDifference: number;
      hundredthsColumnDifference: number;
      tenthsColumnDifference: number;
      onesColumnDifference: number;
    }
  | {
      valid: false;
      reason: 'minuend-smaller';
      minuendThousandths: number;
      subtrahendThousandths: number;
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

export function calculateDecimalSubtractionThousandths(
  digits: DecimalSubtractionThousandthsDigits,
): DecimalSubtractionThousandthsResult {
  assertNonzeroWholeDigit(digits.wholeA, 'wholeA');
  assertDigit(digits.tenthsA, 'tenthsA');
  assertDigit(digits.hundredthsA, 'hundredthsA');
  assertDigit(digits.thousandthsA, 'thousandthsA');
  assertNonzeroWholeDigit(digits.wholeB, 'wholeB');
  assertDigit(digits.tenthsB, 'tenthsB');
  assertDigit(digits.hundredthsB, 'hundredthsB');
  assertDigit(digits.thousandthsB, 'thousandthsB');

  const minuendThousandths = digits.wholeA * 1000 + digits.tenthsA * 100 + digits.hundredthsA * 10 + digits.thousandthsA;
  const subtrahendThousandths = digits.wholeB * 1000 + digits.tenthsB * 100 + digits.hundredthsB * 10 + digits.thousandthsB;
  if (minuendThousandths < subtrahendThousandths) {
    return { valid: false, reason: 'minuend-smaller', minuendThousandths, subtrahendThousandths };
  }

  const borrowThousandths = digits.thousandthsA < digits.thousandthsB;
  const thousandthsAfterBorrow = digits.thousandthsA + (borrowThousandths ? 10 : 0);
  const hundredthsBeforeBorrow = digits.hundredthsA - (borrowThousandths ? 1 : 0);
  const borrowHundredths = hundredthsBeforeBorrow < digits.hundredthsB;
  const hundredthsAfterBorrow = hundredthsBeforeBorrow + (borrowHundredths ? 10 : 0);
  const tenthsBeforeBorrow = digits.tenthsA - (borrowHundredths ? 1 : 0);
  const borrowTenths = tenthsBeforeBorrow < digits.tenthsB;
  const tenthsAfterBorrow = tenthsBeforeBorrow + (borrowTenths ? 10 : 0);
  const wholeAAfterBorrow = digits.wholeA - (borrowTenths ? 1 : 0);

  return {
    valid: true,
    minuendThousandths,
    subtrahendThousandths,
    differenceThousandths: minuendThousandths - subtrahendThousandths,
    borrowThousandths,
    thousandthsAfterBorrow,
    hundredthsBeforeBorrow,
    borrowHundredths,
    hundredthsAfterBorrow,
    tenthsBeforeBorrow,
    borrowTenths,
    tenthsAfterBorrow,
    wholeAAfterBorrow,
    thousandthsColumnDifference: thousandthsAfterBorrow - digits.thousandthsB,
    hundredthsColumnDifference: hundredthsAfterBorrow - digits.hundredthsB,
    tenthsColumnDifference: tenthsAfterBorrow - digits.tenthsB,
    onesColumnDifference: wholeAAfterBorrow - digits.wholeB,
  };
}

export function formatDecimalThousandths(totalThousandths: number): string {
  if (!Number.isInteger(totalThousandths) || totalThousandths < 0 || totalThousandths > 8999) {
    throw new RangeError('totalThousandths must be an integer from 0 to 8999');
  }
  const whole = Math.floor(totalThousandths / 1000);
  const fractional = String(totalThousandths % 1000).padStart(3, '0');
  return `${whole}.${fractional}`;
}
