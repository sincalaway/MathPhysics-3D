export function calculateArithmeticMean(values: readonly number[]): number {
  if (values.length === 0) {
    throw new RangeError('计算平均数至少需要一个数据');
  }
  if (values.some((value) => !Number.isFinite(value))) {
    throw new RangeError('数据必须是有限数值');
  }

  const total = values.reduce((sum, value) => sum + value, 0);
  if (!Number.isFinite(total)) {
    throw new RangeError('数据总和超出可计算范围');
  }
  return total / values.length;
}
