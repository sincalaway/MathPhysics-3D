import { describe, expect, it } from 'vitest';
import { calculateDecimalSubtraction, formatDecimalHundredths } from './decimalSubtraction';

describe('小数减法的整数百分之一模型', () => {
  it('按位值相减且无需借位', () => {
    const result = calculateDecimalSubtraction({ wholeA: 6, tenthsA: 8, hundredthsA: 8, wholeB: 2, tenthsB: 2, hundredthsB: 4 });
    expect(result).toMatchObject({
      minuendHundredths: 688,
      subtrahendHundredths: 224,
      differenceHundredths: 464,
      borrowHundredths: false,
      borrowTenths: false,
      hundredthsColumnDifference: 4,
      tenthsColumnDifference: 6,
      onesColumnDifference: 4,
    });
    expect(formatDecimalHundredths(result.differenceHundredths)).toBe('4.64');
  });

  it('百分位不够减时借 1 个十分之一换成 10 个百分之一', () => {
    const result = calculateDecimalSubtraction({ wholeA: 5, tenthsA: 4, hundredthsA: 2, wholeB: 2, tenthsB: 1, hundredthsB: 8 });
    expect(result).toMatchObject({
      differenceHundredths: 324,
      borrowHundredths: true,
      minuendHundredthsAfterBorrow: 12,
      tenthsAfterHundredthsBorrow: 3,
      borrowTenths: false,
      hundredthsColumnDifference: 4,
      tenthsColumnDifference: 2,
      onesColumnDifference: 3,
    });
    expect(formatDecimalHundredths(result.differenceHundredths)).toBe('3.24');
  });

  it('百分位和十分位连续借位，正确从个位借 1', () => {
    const result = calculateDecimalSubtraction({ wholeA: 5, tenthsA: 1, hundredthsA: 3, wholeB: 2, tenthsB: 8, hundredthsB: 7 });
    expect(result).toMatchObject({
      minuendHundredths: 513,
      subtrahendHundredths: 287,
      differenceHundredths: 226,
      borrowHundredths: true,
      minuendHundredthsAfterBorrow: 13,
      tenthsAfterHundredthsBorrow: 0,
      borrowTenths: true,
      tenthsAfterBorrow: 10,
      wholeAAfterBorrow: 4,
      hundredthsColumnDifference: 6,
      tenthsColumnDifference: 2,
      onesColumnDifference: 2,
    });
    expect(formatDecimalHundredths(result.differenceHundredths)).toBe('2.26');
  });

  it('混合精度把 A 的十分位补成百分位 0 后连续借位', () => {
    const result = calculateDecimalSubtraction({ wholeA: 5, tenthsA: 1, hundredthsA: 0, wholeB: 2, tenthsB: 8, hundredthsB: 7 });
    expect(result).toMatchObject({
      minuendHundredths: 510,
      subtrahendHundredths: 287,
      differenceHundredths: 223,
      borrowHundredths: true,
      borrowTenths: true,
      hundredthsColumnDifference: 3,
      tenthsColumnDifference: 2,
      onesColumnDifference: 2,
    });
    expect(formatDecimalHundredths(result.differenceHundredths)).toBe('2.23');
  });

  it('百分位借位后仍不够减时，向整数位借位', () => {
    const result = calculateDecimalSubtraction({ wholeA: 5, tenthsA: 0, hundredthsA: 2, wholeB: 2, tenthsB: 1, hundredthsB: 8 });
    expect(result).toMatchObject({
      differenceHundredths: 284,
      borrowHundredths: true,
      tenthsAfterHundredthsBorrow: -1,
      borrowTenths: true,
      tenthsAfterBorrow: 9,
      wholeAAfterBorrow: 4,
      hundredthsColumnDifference: 4,
      tenthsColumnDifference: 8,
      onesColumnDifference: 2,
    });
    expect(formatDecimalHundredths(result.differenceHundredths)).toBe('2.84');
  });

  it('相同数相减得到并显示 0.00，最大差仍为 8.99', () => {
    const zero = calculateDecimalSubtraction({ wholeA: 3, tenthsA: 0, hundredthsA: 0, wholeB: 3, tenthsB: 0, hundredthsB: 0 });
    const maximum = calculateDecimalSubtraction({ wholeA: 9, tenthsA: 9, hundredthsA: 9, wholeB: 1, tenthsB: 0, hundredthsB: 0 });
    expect(zero.differenceHundredths).toBe(0);
    expect(formatDecimalHundredths(zero.differenceHundredths)).toBe('0.00');
    expect(formatDecimalHundredths(maximum.differenceHundredths)).toBe('8.99');
  });

  it('拒绝负差、非法数位和超出范围的格式值', () => {
    expect(() => calculateDecimalSubtraction({ wholeA: 1, tenthsA: 1, hundredthsA: 2, wholeB: 1, tenthsB: 1, hundredthsB: 3 })).toThrow(RangeError);
    expect(() => calculateDecimalSubtraction({ wholeA: 0, tenthsA: 0, hundredthsA: 0, wholeB: 1, tenthsB: 0, hundredthsB: 0 })).toThrow(RangeError);
    expect(() => calculateDecimalSubtraction({ wholeA: 2, tenthsA: 10, hundredthsA: 0, wholeB: 1, tenthsB: 0, hundredthsB: 0 })).toThrow(RangeError);
    expect(() => formatDecimalHundredths(900)).toThrow(RangeError);
  });
});
