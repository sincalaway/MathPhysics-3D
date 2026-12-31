import { describe, expect, it } from 'vitest';
import { calculateDecimalSubtractionThousandths, formatDecimalThousandths } from './decimalSubtractionThousandths';

describe('千分位小数减法模型', () => {
  it('把整数千分之一作为精确单位，并分解从个位到千分位的连续借位', () => {
    const result = calculateDecimalSubtractionThousandths({
      wholeA: 5, tenthsA: 0, hundredthsA: 0, thousandthsA: 3,
      wholeB: 2, tenthsB: 6, hundredthsB: 7, thousandthsB: 8,
    });

    expect(result).toMatchObject({
      valid: true,
      minuendThousandths: 5003,
      subtrahendThousandths: 2678,
      differenceThousandths: 2325,
      borrowThousandths: true,
      thousandthsAfterBorrow: 13,
      hundredthsBeforeBorrow: -1,
      borrowHundredths: true,
      hundredthsAfterBorrow: 9,
      tenthsBeforeBorrow: -1,
      borrowTenths: true,
      tenthsAfterBorrow: 9,
      wholeAAfterBorrow: 4,
      thousandthsColumnDifference: 5,
      hundredthsColumnDifference: 2,
      tenthsColumnDifference: 3,
      onesColumnDifference: 2,
    });
    expect(formatDecimalThousandths(result.valid ? result.differenceThousandths : 0)).toBe('2.325');
  });

  it('从 6.000 借位经过零百位和零十分位后得到 3.655', () => {
    const result = calculateDecimalSubtractionThousandths({
      wholeA: 6, tenthsA: 0, hundredthsA: 0, thousandthsA: 0,
      wholeB: 2, tenthsB: 3, hundredthsB: 4, thousandthsB: 5,
    });

    expect(result).toMatchObject({ valid: true, borrowThousandths: true, borrowHundredths: true, borrowTenths: true, differenceThousandths: 3655 });
    expect(formatDecimalThousandths(result.valid ? result.differenceThousandths : 0)).toBe('3.655');
  });

  it('各列均够减时不标借位', () => {
    const result = calculateDecimalSubtractionThousandths({
      wholeA: 6, tenthsA: 7, hundredthsA: 8, thousandthsA: 9,
      wholeB: 2, tenthsB: 3, hundredthsB: 4, thousandthsB: 5,
    });

    expect(result).toMatchObject({ valid: true, differenceThousandths: 4444, borrowThousandths: false, borrowHundredths: false, borrowTenths: false });
  });

  it('相同数相减得到精确零', () => {
    const result = calculateDecimalSubtractionThousandths({
      wholeA: 3, tenthsA: 0, hundredthsA: 0, thousandthsA: 0,
      wholeB: 3, tenthsB: 0, hundredthsB: 0, thousandthsB: 0,
    });

    expect(result).toMatchObject({ valid: true, differenceThousandths: 0, onesColumnDifference: 0, tenthsColumnDifference: 0, hundredthsColumnDifference: 0, thousandthsColumnDifference: 0 });
    expect(formatDecimalThousandths(0)).toBe('0.000');
  });

  it('A 小于 B 时返回范围提示而不计算负差', () => {
    expect(calculateDecimalSubtractionThousandths({
      wholeA: 2, tenthsA: 6, hundredthsA: 7, thousandthsA: 8,
      wholeB: 5, tenthsB: 0, hundredthsB: 0, thousandthsB: 3,
    })).toEqual({ valid: false, reason: 'minuend-smaller', minuendThousandths: 2678, subtrahendThousandths: 5003 });
  });

  it('拒绝整数位为零、非整数或超出十进制数字范围的参数', () => {
    expect(() => calculateDecimalSubtractionThousandths({
      wholeA: 0, tenthsA: 0, hundredthsA: 0, thousandthsA: 0,
      wholeB: 1, tenthsB: 0, hundredthsB: 0, thousandthsB: 0,
    })).toThrow(RangeError);
    expect(() => calculateDecimalSubtractionThousandths({
      wholeA: 1, tenthsA: 1.2, hundredthsA: 0, thousandthsA: 0,
      wholeB: 1, tenthsB: 0, hundredthsB: 0, thousandthsB: 0,
    })).toThrow(RangeError);
    expect(() => calculateDecimalSubtractionThousandths({
      wholeA: 1, tenthsA: 0, hundredthsA: 0, thousandthsA: 10,
      wholeB: 1, tenthsB: 0, hundredthsB: 0, thousandthsB: 0,
    })).toThrow(RangeError);
  });

  it('固定保留三位小数并拒绝超出本专题差值范围的格式输入', () => {
    expect(formatDecimalThousandths(2)).toBe('0.002');
    expect(formatDecimalThousandths(25)).toBe('0.025');
    expect(formatDecimalThousandths(900)).toBe('0.900');
    expect(formatDecimalThousandths(8999)).toBe('8.999');
    expect(() => formatDecimalThousandths(-1)).toThrow(RangeError);
    expect(() => formatDecimalThousandths(9000)).toThrow(RangeError);
    expect(() => formatDecimalThousandths(1.5)).toThrow(RangeError);
  });
});
