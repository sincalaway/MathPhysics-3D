import { describe, expect, it } from 'vitest';
import {
  calculateDoubleBarChart,
  compareDoubleBarChartCategory,
  describeDoubleBarChartComparison,
  DOUBLE_BAR_CHART_MAX_COUNT,
  DOUBLE_BAR_CHART_TICK_STEP,
} from './doubleBarChart';

describe('双条形统计图固定数据模型', () => {
  it('为四类水果保留两组各 20 人的固定假设计数', () => {
    const categories = calculateDoubleBarChart();
    expect(categories).toEqual([
      { key: 'apple', label: '苹果', classA: 9, classB: 4 },
      { key: 'banana', label: '香蕉', classA: 4, classB: 7 },
      { key: 'orange', label: '橙子', classA: 5, classB: 5 },
      { key: 'pear', label: '梨', classA: 2, classB: 4 },
    ]);
    expect(categories.reduce((sum, { classA }) => sum + classA, 0)).toBe(20);
    expect(categories.reduce((sum, { classB }) => sum + classB, 0)).toBe(20);
    expect(Math.max(...categories.flatMap(({ classA, classB }) => [classA, classB]))).toBeLessThanOrEqual(DOUBLE_BAR_CHART_MAX_COUNT);
    expect(DOUBLE_BAR_CHART_TICK_STEP).toBe(2);
  });

  it('比较正差、反向差和相同数量时保留方向及绝对差值', () => {
    expect(compareDoubleBarChartCategory({ classA: 9, classB: 4 })).toEqual({ difference: 5, higherSeries: '甲班', largerCount: 9 });
    expect(compareDoubleBarChartCategory({ classA: 4, classB: 7 })).toEqual({ difference: -3, higherSeries: '乙班', largerCount: 7 });
    expect(compareDoubleBarChartCategory({ classA: 5, classB: 5 })).toEqual({ difference: 0, higherSeries: '相同', largerCount: 5 });
    expect(describeDoubleBarChartComparison({ key: 'orange', label: '橙子', classA: 5, classB: 5 })).toBe('两班喜欢橙子的人数相同，都是 5 人');
    expect(describeDoubleBarChartComparison({ key: 'apple', label: '苹果', classA: 9, classB: 4 })).toBe('甲班喜欢苹果的人数多 5 人');
  });

  it('每次返回数据副本，外部调用不能改写固定记录', () => {
    const first = calculateDoubleBarChart();
    first[0].classA = 0;
    expect(calculateDoubleBarChart()[0].classA).toBe(9);
  });
});
