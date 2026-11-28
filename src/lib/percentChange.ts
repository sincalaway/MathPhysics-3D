export type PercentChangeResult = {
  original: number;
  next: number;
  change: number;
  direction: '增加' | '减少' | '不变';
  rate: number;
};

export function calculatePercentChange(next: number, original: number): PercentChangeResult {
  if (!Number.isFinite(original) || original <= 0) throw new RangeError('原量必须是正的有限数');
  if (!Number.isFinite(next) || next < 0) throw new RangeError('新量必须是非负有限数');
  const difference = next - original;
  const change = Math.abs(difference);
  const rate = change / original * 100;
  if (!Number.isFinite(rate)) throw new RangeError('变化率超出可表示范围');
  return { original, next, change, direction: difference > 0 ? '增加' : difference < 0 ? '减少' : '不变', rate };
}

export function formatPercentChange(value: number): string {
  if (!Number.isFinite(value) || value < 0) throw new RangeError('变化率必须是非负有限数');
  if (value >= 1e21) return `${value}%`; // 避免大数乘 100 溢出；该量级已无可表示的百分位。
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  const text = rounded.toFixed(2).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  return `${rounded === value ? '' : '≈'}${text}%`;
}
