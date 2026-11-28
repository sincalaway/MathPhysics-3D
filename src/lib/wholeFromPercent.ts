export type WholeFromPercentResult = {
  part: number;
  percent: number;
  decimalPercent: number;
  whole: number;
};

/**
 * Calculate the whole from a known part and its percentage: whole = part / (percent / 100).
 * This model is for finite, positive continuous quantities in the same unit (the animation uses kg).
 */
export function calculateWholeFromPercent(part: number, percent: number): WholeFromPercentResult {
  if (!Number.isFinite(part) || part <= 0) {
    throw new RangeError('已知量 A 必须是正的有限数');
  }
  if (!Number.isFinite(percent) || percent <= 0) {
    throw new RangeError('百分率 p 必须是正的有限数');
  }
  const decimalPercent = percent / 100;
  const whole = part / decimalPercent;
  if (!Number.isFinite(decimalPercent) || decimalPercent <= 0 || !Number.isFinite(whole) || whole <= 0) {
    throw new RangeError('计算得到的整体量超出有限数值范围，或发生下溢');
  }
  return { part, percent, decimalPercent, whole };
}

/** Format a positive continuous quantity, marking rounded decimal output as approximate. */
export function formatWholeQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError('数量必须是正的有限数');
  if (Number.isInteger(value)) return String(value);
  const rounded = Number(value.toFixed(2));
  return `${rounded === value ? '' : '≈'}${rounded}`;
}
