export type DecimalAdditionDigits = {
  tenthsA: number;
  hundredthsA: number;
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
  ones: 0 | 1;
};

function assertDigit(value: number, label: string): void {
  if (!Number.isInteger(value) || value < 0 || value > 9) {
    throw new RangeError(`${label} must be an integer from 0 to 9`);
  }
}

export function calculateDecimalAddition(digits: DecimalAdditionDigits): DecimalAdditionResult {
  assertDigit(digits.tenthsA, 'tenthsA');
  assertDigit(digits.hundredthsA, 'hundredthsA');
  assertDigit(digits.tenthsB, 'tenthsB');
  assertDigit(digits.hundredthsB, 'hundredthsB');

  const hundredthsColumnSum = digits.hundredthsA + digits.hundredthsB;
  const carryHundredths = Math.floor(hundredthsColumnSum / 10) as 0 | 1;
  const hundredths = hundredthsColumnSum % 10;
  const tenthsColumnSum = digits.tenthsA + digits.tenthsB + carryHundredths;
  const ones = Math.floor(tenthsColumnSum / 10) as 0 | 1;
  const tenths = tenthsColumnSum % 10;
  const totalHundredths = (digits.tenthsA * 10 + digits.hundredthsA)
    + (digits.tenthsB * 10 + digits.hundredthsB);

  return { totalHundredths, hundredthsColumnSum, hundredths, carryHundredths, tenthsColumnSum, tenths, ones };
}

export function formatHundredths(totalHundredths: number): string {
  if (!Number.isInteger(totalHundredths) || totalHundredths < 0 || totalHundredths > 198) {
    throw new RangeError('totalHundredths must be an integer from 0 to 198');
  }
  const whole = Math.floor(totalHundredths / 100);
  const fractional = String(totalHundredths % 100).padStart(2, '0');
  return `${whole}.${fractional}`;
}
