import { describe, expect, it } from 'vitest';
import {
  calculateSuccessivePercentChange,
  formatSuccessiveQuantity,
  formatSuccessiveRate,
} from './successivePercentChange';

describe('连续两次百分比变化', () => {
  it('默认示例 100→120→96，整体减少 4%', () => {
    expect(calculateSuccessivePercentChange(100, 20, -20)).toMatchObject({ afterFirst: 120, final: 96, totalChange: -4, totalRate: -4, totalDirection: '减少' });
  });
  it('第二次以第一次后的基数计算，并允许两次增长', () => {
    expect(calculateSuccessivePercentChange(50, 20, 30)).toMatchObject({ afterFirst: 60, final: 78, firstChange: 10, secondChange: 18, totalRate: 56 });
  });
  it('支持 -90% 后再 -100%，最终为零', () => {
    expect(calculateSuccessivePercentChange(100, -90, -100)).toMatchObject({ afterFirst: 10, final: 0, totalRate: -100, totalDirection: '减少' });
  });
  it('拒绝会使第二次基数不为正的第一次变化及非法输入', () => {
    expect(() => calculateSuccessivePercentChange(100, -100, 0)).toThrow(RangeError);
    expect(() => calculateSuccessivePercentChange(0, 20, 0)).toThrow(RangeError);
    expect(() => calculateSuccessivePercentChange(100, 20, -110)).toThrow(RangeError);
  });
  it('保留微小正数量，并按精确符号判断方向', () => {
    const result = calculateSuccessivePercentChange(1e-13, 1, 0);
    expect(result.afterFirst).toBe(1.01e-13);
    expect(result.firstChange).toBeGreaterThan(0);
    expect(result.firstDirection).toBe('增加');
  });
  it('拒绝正的中间值或最终值下溢为零', () => {
    expect(() => calculateSuccessivePercentChange(Number.MIN_VALUE, -50, 0)).toThrow(RangeError);
    expect(() => calculateSuccessivePercentChange(Number.MIN_VALUE, 0, -50)).toThrow(RangeError);
    expect(calculateSuccessivePercentChange(Number.MIN_VALUE, 0, -100).final).toBe(0);
  });
  it('不将可表示的微小非零总体变化率清零', () => {
    const result = calculateSuccessivePercentChange(1, 0, 1e-14);
    expect(result.totalRate).toBeGreaterThan(0);
    expect(result.totalDirection).toBe('增加');
  });
  it('大数乘积溢出时拒绝返回虚假结果', () => {
    expect(() => calculateSuccessivePercentChange(Number.MAX_VALUE, 100, 0)).toThrow(RangeError);
    expect(() => calculateSuccessivePercentChange(Number.MAX_VALUE, 0, Number.MAX_VALUE)).toThrow(RangeError);
  });
  it('格式化时最多保留两位并标识近似', () => {
    expect(formatSuccessiveQuantity(16.2)).toBe('16.2');
    expect(formatSuccessiveQuantity(1 / 3)).toBe('≈0.33');
    expect(formatSuccessiveRate(-4)).toBe('-4%');
    expect(formatSuccessiveRate(1 / 3)).toBe('≈0.33%');
  });
});
