import { describe, expect, it } from 'vitest';
import { calculateDecimalAddition, formatHundredths } from './decimalAddition';

describe('小数加法的整数百分之一模型', () => {
  it('按同数位计算无进位的和，并保留末尾零', () => {
    const result = calculateDecimalAddition({ wholeA: 2, tenthsA: 3, hundredthsA: 1, wholeB: 4, tenthsB: 2, hundredthsB: 4 });
    expect(result).toMatchObject({
      totalHundredths: 655,
      hundredthsColumnSum: 5,
      hundredths: 5,
      carryHundredths: 0,
      tenthsColumnSum: 5,
      tenths: 5,
      carryTenths: 0,
      onesColumnSum: 6,
      ones: 6,
      carryOnes: 0,
      tens: 0,
    });
    expect(formatHundredths(result.totalHundredths)).toBe('6.55');
    expect(formatHundredths(calculateDecimalAddition({ wholeA: 2, tenthsA: 4, hundredthsA: 2, wholeB: 3, tenthsB: 3, hundredthsB: 8 }).totalHundredths)).toBe('5.80');
  });

  it('在百分位相加后向十分位进一', () => {
    const result = calculateDecimalAddition({ wholeA: 2, tenthsA: 3, hundredthsA: 7, wholeB: 3, tenthsB: 4, hundredthsB: 8 });
    expect(result).toMatchObject({
      totalHundredths: 585,
      hundredthsColumnSum: 15,
      hundredths: 5,
      carryHundredths: 1,
      tenthsColumnSum: 8,
      tenths: 8,
      carryTenths: 0,
      onesColumnSum: 5,
      ones: 5,
      carryOnes: 0,
      tens: 0,
    });
    expect(formatHundredths(result.totalHundredths)).toBe('5.85');
  });

  it('百分位、十分位和个位连续进位到十位', () => {
    const result = calculateDecimalAddition({ wholeA: 6, tenthsA: 6, hundredthsA: 8, wholeB: 5, tenthsB: 5, hundredthsB: 7 });
    expect(result).toEqual({
      totalHundredths: 1225,
      hundredthsColumnSum: 15,
      hundredths: 5,
      carryHundredths: 1,
      tenthsColumnSum: 12,
      tenths: 2,
      carryTenths: 1,
      onesColumnSum: 12,
      ones: 2,
      carryOnes: 1,
      tens: 1,
    });
    expect(formatHundredths(result.totalHundredths)).toBe('12.25');
  });

  it('将十分位加数补成百分位后计算混合精度加法并保留进位', () => {
    const result = calculateDecimalAddition({ wholeA: 6, tenthsA: 6, hundredthsA: 0, wholeB: 5, tenthsB: 5, hundredthsB: 7 });
    expect(result).toMatchObject({
      totalHundredths: 1217,
      hundredthsColumnSum: 7,
      hundredths: 7,
      carryHundredths: 0,
      tenthsColumnSum: 11,
      tenths: 1,
      carryTenths: 1,
      onesColumnSum: 12,
      ones: 2,
      carryOnes: 1,
      tens: 1,
    });
    expect(formatHundredths(result.totalHundredths)).toBe('12.17');
  });

  it('即使小数部分没有进位，也能从个位向十位进位', () => {
    const result = calculateDecimalAddition({ wholeA: 8, tenthsA: 0, hundredthsA: 0, wholeB: 9, tenthsB: 0, hundredthsB: 0 });
    expect(result).toMatchObject({ onesColumnSum: 17, ones: 7, carryOnes: 1, tens: 1 });
    expect(formatHundredths(result.totalHundredths)).toBe('17.00');
  });

  it('覆盖最小有效加数与最大和端点', () => {
    expect(formatHundredths(calculateDecimalAddition({ wholeA: 1, tenthsA: 0, hundredthsA: 0, wholeB: 1, tenthsB: 0, hundredthsB: 0 }).totalHundredths)).toBe('2.00');
    const maximum = calculateDecimalAddition({ wholeA: 9, tenthsA: 9, hundredthsA: 9, wholeB: 9, tenthsB: 9, hundredthsB: 9 });
    expect(maximum).toMatchObject({ totalHundredths: 1998, onesColumnSum: 19, ones: 9, carryOnes: 1, tens: 1 });
    expect(formatHundredths(maximum.totalHundredths)).toBe('19.98');
  });

  it.each([-1, 1.5, 10, Number.NaN])('拒绝非法小数位 %s', (digit) => {
    expect(() => calculateDecimalAddition({ wholeA: 1, tenthsA: digit, hundredthsA: 0, wholeB: 1, tenthsB: 0, hundredthsB: 0 })).toThrow(RangeError);
  });

  it.each([0, -1, 1.5, 10, Number.NaN])('拒绝非法或为零的整数部分 %s', (whole) => {
    expect(() => calculateDecimalAddition({ wholeA: whole, tenthsA: 0, hundredthsA: 0, wholeB: 1, tenthsB: 0, hundredthsB: 0 })).toThrow(RangeError);
  });

  it('拒绝超出 0.00–19.98 的格式化值', () => {
    expect(() => formatHundredths(-1)).toThrow(RangeError);
    expect(() => formatHundredths(1999)).toThrow(RangeError);
  });
});
