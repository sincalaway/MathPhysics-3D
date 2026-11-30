export type DecimalAdditionDigits = {
  wholeA: number;
  tenthsA: number;
  hundredthsA: number;
  wholeB: number;
  tenthsB: number;
  hundredthsB: number;
};

export type DecimalAdditionResult = {
  totalHundredths: number;
  hundredthsColumnSum: number;
  hundredths: number;
  carryHundredths: 0 | 1;
  tenthsColumnSum: number;
  tenths: number;
  carryTenths: 0 | 1;
  onesColumnSum: number;
  ones: number;
  carryOnes: 0 | 1;
  tens: 0 | 1;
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

export function calculateDecimalAddition(digits: DecimalAdditionDigits): DecimalAdditionResult {
  assertNonzeroWholeDigit(digits.wholeA, 'wholeA');
  assertDigit(digits.tenthsA, 'tenthsA');
  assertDigit(digits.hundredthsA, 'hundredthsA');
  assertNonzeroWholeDigit(digits.wholeB, 'wholeB');
  assertDigit(digits.tenthsB, 'tenthsB');
  assertDigit(digits.hundredthsB, 'hundredthsB');

  const hundredthsColumnSum = digits.hundredthsA + digits.hundredthsB;
  const carryHundredths = Math.floor(hundredthsColumnSum / 10) as 0 | 1;
  const hundredths = hundredthsColumnSum % 10;
  const tenthsColumnSum = digits.tenthsA + digits.tenthsB + carryHundredths;
  const carryTenths = Math.floor(tenthsColumnSum / 10) as 0 | 1;
  const tenths = tenthsColumnSum % 10;
  const onesColumnSum = digits.wholeA + digits.wholeB + carryTenths;
  const carryOnes = Math.floor(onesColumnSum / 10) as 0 | 1;
  const ones = onesColumnSum % 10;
  const tens = carryOnes;
  const totalHundredths = (digits.wholeA * 100 + digits.tenthsA * 10 + digits.hundredthsA)
    + (digits.wholeB * 100 + digits.tenthsB * 10 + digits.hundredthsB);

  return {
    totalHundredths,
    hundredthsColumnSum,
    hundredths,
    carryHundredths,
    tenthsColumnSum,
    tenths,
    carryTenths,
    onesColumnSum,
    ones,
    carryOnes,
    tens,
  };
}

export function formatHundredths(totalHundredths: number): string {
  if (!Number.isInteger(totalHundredths) || totalHundredths < 0 || totalHundredths > 1998) {
    throw new RangeError('totalHundredths must be an integer from 0 to 1998');
  }
  const whole = Math.floor(totalHundredths / 100);
  const fractional = String(totalHundredths % 100).padStart(2, '0');
  return `${whole}.${fractional}`;
}
