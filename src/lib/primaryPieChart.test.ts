import { describe, expect, it } from 'vitest';
import {
  calculatePrimaryPieChart,
  PRIMARY_PIE_CHART_START_ANGLE,
  PRIMARY_PIE_CHART_TOTAL,
} from './primaryPieChart';

describe('固定分类扇形图数据模型', () => {
  it('把互斥且穷尽的四类虚构计数转成整体中的精确份额', () => {
    const categories = calculatePrimaryPieChart();
    expect(categories.map(({ key, label, frequency, shareNumerator, shareDenominator }) => ({
      key,
      label,
      frequency,
      shareNumerator,
      shareDenominator,
    }))).toEqual([
      { key: 'reading', label: '读书', frequency: 8, shareNumerator: 1, shareDenominator: 2 },
      { key: 'soccer', label: '足球', frequency: 4, shareNumerator: 1, shareDenominator: 4 },
      { key: 'art', label: '画画', frequency: 2, shareNumerator: 1, shareDenominator: 8 },
      { key: 'music', label: '音乐', frequency: 2, shareNumerator: 1, shareDenominator: 8 },
    ]);
    expect(categories.reduce((sum, { frequency }) => sum + frequency, 0)).toBe(PRIMARY_PIE_CHART_TOTAL);
    expect(categories.reduce((sum, { shareNumerator, shareDenominator }) => sum + shareNumerator / shareDenominator, 0)).toBe(1);
  });

  it('由份额得到连续圆心角，完整圆恰为 360°', () => {
    const categories = calculatePrimaryPieChart();
    expect(categories.map(({ angleDegrees, startAngleDegrees, endAngleDegrees }) => ({
      angleDegrees,
      startAngleDegrees,
      endAngleDegrees,
    }))).toEqual([
      { angleDegrees: 180, startAngleDegrees: -90, endAngleDegrees: 90 },
      { angleDegrees: 90, startAngleDegrees: 90, endAngleDegrees: 180 },
      { angleDegrees: 45, startAngleDegrees: 180, endAngleDegrees: 225 },
      { angleDegrees: 45, startAngleDegrees: 225, endAngleDegrees: 270 },
    ]);
    expect(categories[0].startAngleDegrees).toBe(PRIMARY_PIE_CHART_START_ANGLE);
    expect(categories.reduce((sum, { angleDegrees }) => sum + angleDegrees, 0)).toBe(360);
    expect(categories.at(-1)?.endAngleDegrees).toBe(PRIMARY_PIE_CHART_START_ANGLE + 360);
  });

  it('各类别中相同的 2 人份额仍保留独立名称，且调用方改动副本不会改写固定记录', () => {
    const first = calculatePrimaryPieChart();
    expect(first[2].angleDegrees).toBe(first[3].angleDegrees);
    expect(first[2].label).not.toBe(first[3].label);
    first[0].frequency = 0;
    expect(calculatePrimaryPieChart()[0].frequency).toBe(8);
    expect(PRIMARY_PIE_CHART_TOTAL).toBe(16);
  });
});
