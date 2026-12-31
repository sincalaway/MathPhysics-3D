export type LengthUnit = 'mm' | 'cm' | 'm' | 'km';
export type LengthUnitConversionInput = { value: number; unit: LengthUnit };
export type LengthUnitConversionResult = {
  value: number;
  unit: LengthUnit;
  totalMicrometres: number;
  values: Record<LengthUnit, string>;
};

// Fixed-point integer scales: 1 mm = 1,000 μm; 1 cm = 10,000 μm; ...
export const LENGTH_UNIT_MICROMETRES: Record<LengthUnit, number> = {
  mm: 1_000,
  cm: 10_000,
  m: 1_000_000,
  km: 1_000_000_000,
};
export const LENGTH_VALUE_MIN = 1;
export const LENGTH_VALUE_MAX = 1_000;

function assertInput({ value, unit }: LengthUnitConversionInput): void {
  if (!Number.isSafeInteger(value) || value < LENGTH_VALUE_MIN || value > LENGTH_VALUE_MAX) {
    throw new RangeError('value must be an integer from 1 to 1000');
  }
  if (!Object.prototype.hasOwnProperty.call(LENGTH_UNIT_MICROMETRES, unit)) throw new RangeError('unit must be mm, cm, m, or km');
}

function formatFixedInteger(numerator: number, denominator: number): string {
  const whole = Math.floor(numerator / denominator);
  const remainder = numerator % denominator;
  if (remainder === 0) return String(whole);
  let digits = '';
  let rest = remainder;
  for (let index = 0; index < 6; index += 1) {
    rest *= 10;
    digits += String(Math.floor(rest / denominator));
    rest %= denominator;
    if (rest === 0) break;
  }
  return `${whole}.${digits.replace(/0+$/, '')}`;
}

export function convertPrimaryLengthUnit({ value, unit }: LengthUnitConversionInput): LengthUnitConversionResult {
  assertInput({ value, unit });
  const totalMicrometres = value * LENGTH_UNIT_MICROMETRES[unit];
  const values = Object.fromEntries((Object.keys(LENGTH_UNIT_MICROMETRES) as LengthUnit[]).map((target) => [
    target,
    formatFixedInteger(totalMicrometres, LENGTH_UNIT_MICROMETRES[target]),
  ])) as Record<LengthUnit, string>;
  return { value, unit, totalMicrometres, values };
}
