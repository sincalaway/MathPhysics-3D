export type SuccessivePercentChangeResult = {
  original: number;
  firstRate: number;
  secondRate: number;
  afterFirst: number;
  final: number;
  firstChange: number;
  secondChange: number;
  totalChange: number;
  totalRate: number;
  firstDirection: '增加' | '减少' | '不变';
  secondDirection: '增加' | '减少' | '不变';
  totalDirection: '增加' | '减少' | '不变';
};

type Direction = '增加' | '减少' | '不变';

const directionOf = (change: number): Direction =>
  change === 0 ? '不变' : change > 0 ? '增加' : '减少';

// 内部结果不按固定小数位清洗；否则合法的微小正数会被错误变成 0。
const clean = (value: number): number => (Object.is(value, -0) ? 0 : value);

const cleanFloatingNoise = (value: number): number => {
  const nearestInteger = Math.round(value);
  const tolerance = 8 * Number.EPSILON * Math.max(1, Math.abs(value));
  if (nearestInteger === 0 && value !== 0) return value;
  return Math.abs(value - nearestInteger) <= tolerance ? nearestInteger : value;
};

const multiplyFinite = (left: number, right: number, label: string): number => {
  const value = left * right;
  if (!Number.isFinite(value)) {
    throw new RangeError(`${label}超出有限数范围`);
  }
  return clean(value);
};

const divideFinite = (left: number, right: number, label: string): number => {
  const value = left / right;
  if (!Number.isFinite(value)) {
    throw new RangeError(`${label}超出有限数范围`);
  }
  return clean(value);
};

export function calculateSuccessivePercentChange(
  original: number,
  firstRate: number,
  secondRate: number,
): SuccessivePercentChangeResult {
  if (!Number.isFinite(original) || original <= 0) {
    throw new RangeError('原量必须是正的有限数');
  }
  if (!Number.isFinite(firstRate) || firstRate <= -100) {
    throw new RangeError('第一次变化率必须大于 -100%');
  }
  if (!Number.isFinite(secondRate) || secondRate < -100) {
    throw new RangeError('第二次变化率不能小于 -100%');
  }

  const afterFirst = multiplyFinite(original, (100 + firstRate) / 100, '第一次变化结果');
  if (afterFirst === 0) throw new RangeError('第一次变化结果超出浮点数精度范围');
  const final = multiplyFinite(afterFirst, (100 + secondRate) / 100, '第二次变化结果');
  if (final === 0 && secondRate > -100) throw new RangeError('第二次变化结果超出浮点数精度范围');
  const firstChange = clean(afterFirst - original);
  const secondChange = clean(final - afterFirst);
  const totalChange = clean(final - original);
  const relativeChange = divideFinite(totalChange, original, '总体变化率');
  const totalRate = cleanFloatingNoise(multiplyFinite(relativeChange, 100, '总体变化率'));

  return {
    original,
    firstRate,
    secondRate,
    afterFirst,
    final,
    firstChange,
    secondChange,
    totalChange,
    totalRate,
    firstDirection: directionOf(firstChange),
    secondDirection: directionOf(secondChange),
    totalDirection: directionOf(totalChange),
  };
}

const roundedForDisplay = (value: number, decimals: number): number => {
  const factor = 10 ** decimals;
  const scaled = value * factor;
  if (!Number.isFinite(scaled)) return value;
  return clean(Math.round(scaled) / factor);
};

const displayText = (value: number, decimals: number): string => {
  const rounded = roundedForDisplay(value, decimals);
  return rounded.toFixed(decimals).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
};

export function formatSuccessiveQuantity(value: number): string {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError('数量必须是非负有限数');
  }
  const rounded = roundedForDisplay(value, 2);
  const text = displayText(value, 2);
  return rounded === value ? text : `≈${text}`;
}

export function formatSuccessiveSignedQuantity(value: number): string {
  if (!Number.isFinite(value)) throw new RangeError('变化量必须是有限数');
  if (value < 0) return `−${formatSuccessiveQuantity(-value)}`;
  return formatSuccessiveQuantity(value);
}

export function formatSuccessiveRate(value: number): string {
  if (!Number.isFinite(value)) throw new RangeError('变化率必须是有限数');
  const rounded = roundedForDisplay(value, 2);
  const text = `${displayText(value, 2)}%`;
  return rounded === value ? text : `≈${text}`;
}
