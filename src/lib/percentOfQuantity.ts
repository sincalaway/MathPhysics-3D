export type PercentOfQuantityResult = {
  whole: number;
  percent: number;
  decimalPercent: number;
  part: number;
};

/** Calculate part = whole × percent/100; percent need not be a multiple of ten. */
export function calculatePercentOfQuantity(whole: number, percent: number): PercentOfQuantityResult {
  if (!Number.isFinite(whole) || whole < 0) {
    throw new RangeError('整体量必须是非负有限数');
  }
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
    throw new RangeError('百分率必须在 0% 到 100% 之间');
  }
  const part = whole * percent / 100;
  return { whole, percent, decimalPercent: percent / 100, part };
}

export function formatQuantity(value: number): string {
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}
