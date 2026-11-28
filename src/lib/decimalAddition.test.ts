import { describe, expect, it } from 'vitest';
import { calculateDecimalAddition, formatHundredths } from './decimalAddition';

describe('小数加法的整数百分之一模型', () => {
  it('按同数位计算无进位的和，并保留末尾零', () => {
    expect(calculateDecimalAddition({ tenthsA: 2, hundredthsA: 0, tenthsB: 3, hundredthsB: 0 })).toMatchObject({
      totalHundredths: 50,
      hundredthsColumnSum: 0,
      hundredths: 0,
      carryHundredths: 0,
      tenthsColumnSum: 5,
      tenths: 5,
      ones: 0,
    });
    expect(formatHundredths(50)).toBe('0.50');
    expect(formatHundredths(calculateDecimalAddition({ tenthsA: 2, hundredthsA: 3, tenthsB: 1, hundredthsB: 4 }).totalHundredths)).toBe('0.37');
  });

  it('在百分位相加后向十分位进一', () => {
    expect(calculateDecimalAddition({ tenthsA: 3, hundredthsA: 7, tenthsB: 4, hundredthsB: 8 })).toEqual({
      totalHundredths: 85,
      hundredthsColumnSum: 15,
      hundredths: 5,
      carryHundredths: 1,
      tenthsColumnSum: 8,
      tenths: 8,
      ones: 0,
    });
    expect(formatHundredths(85)).toBe('0.85');
  });

  it('百分位和十分位连续进位到个位', () => {
    const result = calculateDecimalAddition({ tenthsA: 6, hundredthsA: 8, tenthsB: 5, hundredthsB: 7 });
    expect(result).toEqual({
      totalHundredths: 125,
      hundredthsColumnSum: 15,
      hundredths: 5,
      carryHundredths: 1,
      tenthsColumnSum: 12,
      tenths: 2,
      ones: 1,
    });
    expect(formatHundredths(result.totalHundredths)).toBe('1.25');
  });

  it('规范化展示末尾的百分位零', () => {
    const result = calculateDecimalAddition({ tenthsA: 4, hundredthsA: 2, tenthsB: 3, hundredthsB: 8 });
    expect(result.totalHundredths).toBe(80);
    expect(formatHundredths(result.totalHundredths)).toBe('0.80');
  });

  it('覆盖零和最大可选加数之和', () => {
    expect(formatHundredths(calculateDecimalAddition({ tenthsA: 0, hundredthsA: 0, tenthsB: 0, hundredthsB: 0 }).totalHundredths)).toBe('0.00');
    expect(formatHundredths(calculateDecimalAddition({ tenthsA: 9, hundredthsA: 9, tenthsB: 9, hundredthsB: 9 }).totalHundredths)).toBe('1.98');
  });

  it.each([-1, 1.5, 10, Number.NaN])('拒绝非法数位 %s', (digit) => {
    expect(() => calculateDecimalAddition({ tenthsA: digit, hundredthsA: 0, tenthsB: 0, hundredthsB: 0 })).toThrow(RangeError);
  });

  it('拒绝超出 0.00–1.98 的格式化值', () => {
    expect(() => formatHundredths(-1)).toThrow(RangeError);
    expect(() => formatHundredths(199)).toThrow(RangeError);
  });
});
