export type DecimalSubtractionDigits = {
  tenthsA: number;
  hundredthsA: number;
  tenthsB: number;
  hundredthsB: number;
};

export type DecimalSubtractionResult = {
  minuendHundredths: number;
  subtrahendHundredths: number;
  differenceHundredths: number;
  borrowHundredths: boolean;
  minuendHundredthsAfterBorrow: number;
  tenthsAfterBorrow: number;
  hundredthsColumnDifference: number;
  tenthsColumnDifference: number;
};

function assertDigit(value: number, label: string): void {
  if (!Number.isInteger(value) || value < 0 || value > 9) {
    throw new RangeError(`${label} must be an integer from 0 to 9`);
  }
}

export function calculateDecimalSubtraction(digits: DecimalSubtractionDigits): DecimalSubtractionResult {
  assertDigit(digits.tenthsA, 'tenthsA');
  assertDigit(digits.hundredthsA, 'hundredthsA');
  assertDigit(digits.tenthsB, 'tenthsB');
  assertDigit(digits.hundredthsB, 'hundredthsB');

  const minuendHundredths = digits.tenthsA * 10 + digits.hundredthsA;
  const subtrahendHundredths = digits.tenthsB * 10 + digits.hundredthsB;
  if (minuendHundredths < subtrahendHundredths) {
    throw new RangeError('minuend must be greater than or equal to subtrahend');
  }

  const borrowHundredths = digits.hundredthsA < digits.hundredthsB;
  const minuendHundredthsAfterBorrow = borrowHundredths ? digits.hundredthsA + 10 : digits.hundredthsA;
  const tenthsAfterBorrow = borrowHundredths ? digits.tenthsA - 1 : digits.tenthsA;
  const hundredthsColumnDifference = minuendHundredthsAfterBorrow - digits.hundredthsB;
  const tenthsColumnDifference = tenthsAfterBorrow - digits.tenthsB;

  return {
    minuendHundredths,
    subtrahendHundredths,
    differenceHundredths: minuendHundredths - subtrahendHundredths,
    borrowHundredths,
    minuendHundredthsAfterBorrow,
    tenthsAfterBorrow,
    hundredthsColumnDifference,
    tenthsColumnDifference,
  };
}

export function formatDecimalHundredths(totalHundredths: number): string {
  if (!Number.isInteger(totalHundredths) || totalHundredths < 0 || totalHundredths > 99) {
    throw new RangeError('totalHundredths must be an integer from 0 to 99');
  }
  return `0.${String(totalHundredths).padStart(2, '0')}`;
}
