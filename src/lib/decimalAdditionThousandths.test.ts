import { describe, expect, it } from 'vitest';
import { calculateDecimalAdditionThousandths, formatDecimalAdditionThousandths } from './decimalAdditionThousandths';

const defaultDigits = {
  wholeA: 5, tenthsA: 9, hundredthsA: 9, thousandthsA: 7,
  wholeB: 2, tenthsB: 0, hundredthsB: 0, thousandthsB: 6,
};

describe('千分位小数加法的整数列模型', () => {
  it('把默认输入转为整数千分之一并逐列连续进位', () => {
    const result = calculateDecimalAdditionThousandths(defaultDigits);
    expect(result).toMatchObject({
      thousandthsA: 5997,
      thousandthsB: 2006,
      sumThousandths: 8003,
      thousandthsColumnSum: 13,
      thousandthsDigit: 3,
      carryToHundredths: 1,
      hundredthsColumnSum: 10,
      hundredthsDigit: 0,
      carryToTenths: 1,
      tenthsColumnSum: 10,
      tenthsDigit: 0,
      carryToOnes: 1,
      onesColumnSum: 8,
      onesDigit: 8,
      carryToTens: 0,
      tensDigit: 0,
    });
    expect(formatDecimalAdditionThousandths(result.sumThousandths)).toBe('8.003');
  });

  it('连续进位可从千分位一路到十位', () => {
    const result = calculateDecimalAdditionThousandths({
      wholeA: 1, tenthsA: 9, hundredthsA: 9, thousandthsA: 9,
      wholeB: 8, tenthsB: 0, hundredthsB: 0, thousandthsB: 1,
    });
    expect(result).toMatchObject({
      sumThousandths: 10000,
      thousandthsDigit: 0,
      carryToHundredths: 1,
      hundredthsDigit: 0,
      carryToTenths: 1,
      tenthsDigit: 0,
      carryToOnes: 1,
      onesDigit: 0,
      carryToTens: 1,
      tensDigit: 1,
    });
    expect(formatDecimalAdditionThousandths(result.sumThousandths)).toBe('10.000');
  });

  it('不需要进位时保持各位原值', () => {
    const result = calculateDecimalAdditionThousandths({
      wholeA: 2, tenthsA: 3, hundredthsA: 4, thousandthsA: 5,
      wholeB: 3, tenthsB: 2, hundredthsB: 1, thousandthsB: 0,
    });
    expect(result).toMatchObject({
      sumThousandths: 5555,
      thousandthsDigit: 5,
      carryToHundredths: 0,
      hundredthsDigit: 5,
      carryToTenths: 0,
      tenthsDigit: 5,
      carryToOnes: 0,
      onesDigit: 5,
      carryToTens: 0,
    });
  });

  it('覆盖最小和最大输入边界并固定保留三位小数', () => {
    const min = calculateDecimalAdditionThousandths({
      wholeA: 1, tenthsA: 0, hundredthsA: 0, thousandthsA: 0,
      wholeB: 1, tenthsB: 0, hundredthsB: 0, thousandthsB: 0,
    });
    const max = calculateDecimalAdditionThousandths({
      wholeA: 9, tenthsA: 9, hundredthsA: 9, thousandthsA: 9,
      wholeB: 9, tenthsB: 9, hundredthsB: 9, thousandthsB: 9,
    });
    expect(formatDecimalAdditionThousandths(min.sumThousandths)).toBe('2.000');
    expect(formatDecimalAdditionThousandths(max.sumThousandths)).toBe('19.998');
  });

  it.each([
    ['wholeA', 0], ['wholeA', 10], ['wholeB', -1], ['tenthsA', 10], ['hundredthsB', 1.5], ['thousandthsA', Number.NaN],
  ])('拒绝非法数字 %s=%s', (key, value) => {
    expect(() => calculateDecimalAdditionThousandths({ ...defaultDigits, [key]: value })).toThrow(RangeError);
  });

  it.each([-1, 19999, 2.5, Number.NaN, Number.POSITIVE_INFINITY])('拒绝非法格式化值 %s', (value) => {
    expect(() => formatDecimalAdditionThousandths(value)).toThrow(RangeError);
  });
});
