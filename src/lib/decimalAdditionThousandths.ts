export type DecimalAdditionThousandthsDigits = {
  wholeA: number;
  tenthsA: number;
  hundredthsA: number;
  thousandthsA: number;
  wholeB: number;
  tenthsB: number;
  hundredthsB: number;
  thousandthsB: number;
};

export type DecimalAdditionThousandthsResult = {
  thousandthsA: number;
  thousandthsB: number;
  sumThousandths: number;
  thousandthsColumnSum: number;
  thousandthsDigit: number;
  carryToHundredths: number;
  hundredthsColumnSum: number;
  hundredthsDigit: number;
  carryToTenths: number;
  tenthsColumnSum: number;
  tenthsDigit: number;
  carryToOnes: number;
  onesColumnSum: number;
  onesDigit: number;
  carryToTens: number;
  tensDigit: number;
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

export function calculateDecimalAdditionThousandths(
  digits: DecimalAdditionThousandthsDigits,
): DecimalAdditionThousandthsResult {
  assertNonzeroWholeDigit(digits.wholeA, 'wholeA');
  assertDigit(digits.tenthsA, 'tenthsA');
  assertDigit(digits.hundredthsA, 'hundredthsA');
  assertDigit(digits.thousandthsA, 'thousandthsA');
  assertNonzeroWholeDigit(digits.wholeB, 'wholeB');
  assertDigit(digits.tenthsB, 'tenthsB');
  assertDigit(digits.hundredthsB, 'hundredthsB');
  assertDigit(digits.thousandthsB, 'thousandthsB');

  const thousandthsA = digits.wholeA * 1000 + digits.tenthsA * 100 + digits.hundredthsA * 10 + digits.thousandthsA;
  const thousandthsB = digits.wholeB * 1000 + digits.tenthsB * 100 + digits.hundredthsB * 10 + digits.thousandthsB;
  const sumThousandths = thousandthsA + thousandthsB;

  const thousandthsColumnSum = digits.thousandthsA + digits.thousandthsB;
  const thousandthsDigit = thousandthsColumnSum % 10;
  const carryToHundredths = Math.floor(thousandthsColumnSum / 10);
  const hundredthsColumnSum = digits.hundredthsA + digits.hundredthsB + carryToHundredths;
  const hundredthsDigit = hundredthsColumnSum % 10;
  const carryToTenths = Math.floor(hundredthsColumnSum / 10);
  const tenthsColumnSum = digits.tenthsA + digits.tenthsB + carryToTenths;
  const tenthsDigit = tenthsColumnSum % 10;
  const carryToOnes = Math.floor(tenthsColumnSum / 10);
  const onesColumnSum = digits.wholeA + digits.wholeB + carryToOnes;
  const onesDigit = onesColumnSum % 10;
  const carryToTens = Math.floor(onesColumnSum / 10);
  const tensDigit = carryToTens;

  return {
    thousandthsA,
    thousandthsB,
    sumThousandths,
    thousandthsColumnSum,
    thousandthsDigit,
    carryToHundredths,
    hundredthsColumnSum,
    hundredthsDigit,
    carryToTenths,
    tenthsColumnSum,
    tenthsDigit,
    carryToOnes,
    onesColumnSum,
    onesDigit,
    carryToTens,
    tensDigit,
  };
}

export function formatDecimalAdditionThousandths(totalThousandths: number): string {
  if (!Number.isInteger(totalThousandths) || totalThousandths < 0 || totalThousandths > 19998) {
    throw new RangeError('totalThousandths must be an integer from 0 to 19998');
  }
  const whole = Math.floor(totalThousandths / 1000);
  const fractional = String(totalThousandths % 1000).padStart(3, '0');
  return `${whole}.${fractional}`;
}
