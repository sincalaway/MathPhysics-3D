export const PRIMARY_PIE_CHART_TOTAL = 16;
export const PRIMARY_PIE_CHART_START_ANGLE = -90;

export type PrimaryPieChartKey = 'reading' | 'soccer' | 'art' | 'music';

export type PrimaryPieChartCategory = {
  key: PrimaryPieChartKey;
  label: string;
  frequency: number;
  shareNumerator: number;
  shareDenominator: number;
  angleDegrees: number;
  startAngleDegrees: number;
  endAngleDegrees: number;
};

type FixedCategory = Pick<PrimaryPieChartCategory, 'key' | 'label' | 'frequency'>;

const FIXED_CATEGORIES: readonly FixedCategory[] = [
  { key: 'reading', label: '读书', frequency: 8 },
  { key: 'soccer', label: '足球', frequency: 4 },
  { key: 'art', label: '画画', frequency: 2 },
  { key: 'music', label: '音乐', frequency: 2 },
];

function greatestCommonDivisor(left: number, right: number): number {
  let a = Math.abs(left);
  let b = Math.abs(right);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

/**
 * 返回固定的虚构分类数据及其整体份额和圆心角；此专题不开放数据编辑。
 * 份额 fᵢ/N 对应整圆的一部分，中央角按 360° × fᵢ/N 推导。
 */
export function calculatePrimaryPieChart(): PrimaryPieChartCategory[] {
  let startAngleDegrees = PRIMARY_PIE_CHART_START_ANGLE;

  return FIXED_CATEGORIES.map(({ key, label, frequency }) => {
    const divisor = greatestCommonDivisor(frequency, PRIMARY_PIE_CHART_TOTAL);
    const angleDegrees = (frequency / PRIMARY_PIE_CHART_TOTAL) * 360;
    const category: PrimaryPieChartCategory = {
      key,
      label,
      frequency,
      shareNumerator: frequency / divisor,
      shareDenominator: PRIMARY_PIE_CHART_TOTAL / divisor,
      angleDegrees,
      startAngleDegrees,
      endAngleDegrees: startAngleDegrees + angleDegrees,
    };
    startAngleDegrees = category.endAngleDegrees;
    return category;
  });
}
