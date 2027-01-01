export const DOUBLE_BAR_CHART_MAX_COUNT = 10;
export const DOUBLE_BAR_CHART_TICK_STEP = 2;
export const DOUBLE_BAR_CHART_UNIT = '人';

export type DoubleBarChartSeries = '甲班' | '乙班';

export type DoubleBarChartCategory = {
  key: 'apple' | 'banana' | 'orange' | 'pear';
  label: string;
  classA: number;
  classB: number;
};

const FIXED_CATEGORIES: readonly DoubleBarChartCategory[] = [
  { key: 'apple', label: '苹果', classA: 9, classB: 4 },
  { key: 'banana', label: '香蕉', classA: 4, classB: 7 },
  { key: 'orange', label: '橙子', classA: 5, classB: 5 },
  { key: 'pear', label: '梨', classA: 2, classB: 4 },
];

/** 返回本专题固定的假设调查数据；图表不提供数据编辑入口。 */
export function calculateDoubleBarChart(): DoubleBarChartCategory[] {
  return FIXED_CATEGORIES.map((category) => ({ ...category }));
}

export function compareDoubleBarChartCategory(
  category: Pick<DoubleBarChartCategory, 'classA' | 'classB'>,
): { difference: number; higherSeries: DoubleBarChartSeries | '相同'; largerCount: number } {
  const difference = category.classA - category.classB;
  return {
    difference,
    higherSeries: difference > 0 ? '甲班' : difference < 0 ? '乙班' : '相同',
    largerCount: Math.max(category.classA, category.classB),
  };
}

export function describeDoubleBarChartComparison(category: DoubleBarChartCategory): string {
  const comparison = compareDoubleBarChartCategory(category);
  if (comparison.difference === 0) return `两班喜欢${category.label}的人数相同，都是 ${category.classA} 人`;
  const more = Math.abs(comparison.difference);
  return `${comparison.higherSeries}喜欢${category.label}的人数多 ${more} 人`;
}
