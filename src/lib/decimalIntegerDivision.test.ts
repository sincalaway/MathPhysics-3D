import { describe, expect, it } from 'vitest';
import { calculateDecimalIntegerDivision } from './decimalIntegerDivision';

describe('calculateDecimalIntegerDivision', () => {
  it('把默认 6.48÷3 精确表示为 216 个百分之一', () => {
    expect(calculateDecimalIntegerDivision({})).toMatchObject({
      precisionMode: 0,
      dividendHundredths: 648,
      divisor: 3,
      dividendText: '6.48',
      paddedDividendText: '6.48',
      wholeQuotientHundredths: 216,
      remainderHundredths: 0,
      thirdDecimalDigit: 0,
      quotientThroughThousandthsText: '2.160',
      roundedQuotientHundredths: 216,
      quotientText: '2.16',
      isExactToHundredth: true,
      roundsUp: false,
    });
  });

  it('把十分位被除数补成百分位后精确除法', () => {
    expect(calculateDecimalIntegerDivision({ precisionMode: 1, dividendTenths: 64, divisor: 2 })).toMatchObject({
      precisionMode: 1,
      dividendHundredths: 640,
      dividendText: '6.4',
      paddedDividendText: '6.40',
      wholeQuotientHundredths: 320,
      remainderHundredths: 0,
      quotientText: '3.20',
      isExactToHundredth: true,
    });
  });

  it('十分位被除数补零后仍按百分位规则近似舍入', () => {
    expect(calculateDecimalIntegerDivision({ precisionMode: 1, dividendTenths: 64, divisor: 3 })).toMatchObject({
      dividendHundredths: 640,
      dividendText: '6.4',
      paddedDividendText: '6.40',
      wholeQuotientHundredths: 213,
      remainderHundredths: 1,
      thirdDecimalDigit: 3,
      quotientText: '2.13',
      isExactToHundredth: false,
    });
  });

  it('保留带整数部分、精确整除和末尾零的商', () => {
    expect(calculateDecimalIntegerDivision({ dividendHundredths: 12, divisor: 3 }).quotientText).toBe('0.04');
    expect(calculateDecimalIntegerDivision({ dividendHundredths: 999, divisor: 9 }).quotientText).toBe('1.11');
    expect(calculateDecimalIntegerDivision({ dividendHundredths: 999, divisor: 1 }).quotientText).toBe('9.99');
  });

  it('余数补零读取第三位并按百分位四舍五入', () => {
    expect(calculateDecimalIntegerDivision({ dividendHundredths: 399, divisor: 8 })).toMatchObject({
      wholeQuotientHundredths: 49,
      remainderHundredths: 7,
      thirdDecimalDigit: 8,
      remainderAfterThousandths: 6,
      quotientThroughThousandthsText: '0.498',
      roundedQuotientHundredths: 50,
      quotientText: '0.50',
      isExactToHundredth: false,
      roundsUp: true,
    });
    expect(calculateDecimalIntegerDivision({ dividendHundredths: 123, divisor: 4 })).toMatchObject({
      quotientThroughThousandthsText: '0.307',
      quotientText: '0.31',
      isExactToHundredth: false,
      roundsUp: true,
    });
  });

  it('半個百分之一按本批规则向上舍入，且不会把小于半个百分之一的正商当作精确零', () => {
    expect(calculateDecimalIntegerDivision({ dividendHundredths: 1, divisor: 2 })).toMatchObject({
      thirdDecimalDigit: 5,
      quotientText: '0.01',
      isExactToHundredth: false,
      roundsUp: true,
    });
    expect(calculateDecimalIntegerDivision({ dividendHundredths: 1, divisor: 9 })).toMatchObject({
      quotientText: '0.00',
      isExactToHundredth: false,
      roundsUp: false,
    });
  });

  it('零被除数商精确为零，并夹回不合法或越界参数', () => {
    expect(calculateDecimalIntegerDivision({ dividendHundredths: 0, divisor: 9 })).toMatchObject({
      dividendText: '0.00',
      quotientText: '0.00',
      isExactToHundredth: true,
    });
    expect(calculateDecimalIntegerDivision({ dividendHundredths: -5, divisor: 0 })).toMatchObject({
      dividendHundredths: 0,
      divisor: 1,
      quotientText: '0.00',
    });
    expect(calculateDecimalIntegerDivision({ dividendHundredths: 1200, divisor: 99 })).toMatchObject({
      dividendHundredths: 999,
      divisor: 9,
      quotientText: '1.11',
    });
  });

  it('将非整数参数四舍五入为整数并对非有限值使用默认值', () => {
    expect(calculateDecimalIntegerDivision({ dividendHundredths: 12.7, divisor: 3.6 })).toMatchObject({
      dividendHundredths: 13,
      divisor: 4,
      quotientText: '0.03',
    });
    expect(calculateDecimalIntegerDivision({ dividendHundredths: Number.NaN, divisor: Number.POSITIVE_INFINITY })).toMatchObject({
      dividendHundredths: 648,
      divisor: 3,
      quotientText: '2.16',
    });
  });
});
