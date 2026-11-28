import { describe, expect, it } from 'vitest';
import { calculateDecimalSubtraction, formatDecimalHundredths } from './decimalSubtraction';

describe('小数减法的整数百分之一模型', () => {
  it('按位值相减且无需退位', () => {
    const result = calculateDecimalSubtraction({ tenthsA: 6, hundredthsA: 8, tenthsB: 2, hundredthsB: 4 });
    expect(result).toMatchObject({
      minuendHundredths: 68,
      subtrahendHundredths: 24,
      differenceHundredths: 44,
      borrowHundredths: false,
      hundredthsColumnDifference: 4,
      tenthsColumnDifference: 4,
    });
    expect(formatDecimalHundredths(result.differenceHundredths)).toBe('0.44');
  });

  it('百分位不够减时借 1 个十分之一换成 10 个百分之一', () => {
    const result = calculateDecimalSubtraction({ tenthsA: 4, hundredthsA: 2, tenthsB: 1, hundredthsB: 8 });
    expect(result).toEqual({
      minuendHundredths: 42,
      subtrahendHundredths: 18,
      differenceHundredths: 24,
      borrowHundredths: true,
      minuendHundredthsAfterBorrow: 12,
      tenthsAfterBorrow: 3,
      hundredthsColumnDifference: 4,
      tenthsColumnDifference: 2,
    });
    expect(formatDecimalHundredths(result.differenceHundredths)).toBe('0.24');
  });

  it('支持十分位相同的有效边界借位，并保留前导零', () => {
    const result = calculateDecimalSubtraction({ tenthsA: 3, hundredthsA: 0, tenthsB: 1, hundredthsB: 8 });
    expect(result.differenceHundredths).toBe(12);
    expect(result.borrowHundredths).toBe(true);
    expect(result.tenthsColumnDifference).toBe(1);
    expect(formatDecimalHundredths(result.differenceHundredths)).toBe('0.12');
  });

  it('相同数相减得到并显示 0.00', () => {
    const result = calculateDecimalSubtraction({ tenthsA: 9, hundredthsA: 9, tenthsB: 9, hundredthsB: 9 });
    expect(result.differenceHundredths).toBe(0);
    expect(result.borrowHundredths).toBe(false);
    expect(formatDecimalHundredths(result.differenceHundredths)).toBe('0.00');
  });

  it('拒绝负差及超出数字范围的参数', () => {
    expect(() => calculateDecimalSubtraction({ tenthsA: 1, hundredthsA: 2, tenthsB: 1, hundredthsB: 3 })).toThrow(RangeError);
    expect(() => calculateDecimalSubtraction({ tenthsA: 10, hundredthsA: 0, tenthsB: 0, hundredthsB: 0 })).toThrow(RangeError);
    expect(() => formatDecimalHundredths(100)).toThrow(RangeError);
  });
});
