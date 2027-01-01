import { describe, expect, it } from 'vitest';
import { calculateDecimalIntegerMultiplicationThousandths } from './decimalIntegerMultiplicationThousandths';

describe('千分位小数乘整数的整数千分之一模型', () => {
  it('默认以 2037 个千分之一精确计算 2.037×4=8.148', () => {
    expect(calculateDecimalIntegerMultiplicationThousandths({})).toMatchObject({
      wholePart: 2,
      tenths: 0,
      hundredths: 3,
      thousandths: 7,
      multiplier: 4,
      multiplicandThousandths: 2037,
      productThousandths: 8148,
      wholeUnits: 8,
      remainderThousandths: 148,
      multiplicandText: '2.037',
      productText: '8.148',
    });
  });

  it('从千分位连续进位至十位并给出每列乘积', () => {
    expect(calculateDecimalIntegerMultiplicationThousandths({
      wholePart: 1, tenths: 9, hundredths: 9, thousandths: 9, multiplier: 9,
    })).toMatchObject({
      multiplicandThousandths: 1999,
      productThousandths: 17991,
      thousandthsColumnProduct: 81,
      thousandthsDigit: 1,
      carryToHundredths: 8,
      hundredthsColumnProduct: 89,
      hundredthsDigit: 9,
      carryToTenths: 8,
      tenthsColumnProduct: 89,
      tenthsDigit: 9,
      carryToOnes: 8,
      onesColumnProduct: 17,
      onesDigit: 7,
      carryToTens: 1,
      tensDigit: 1,
      productText: '17.991',
    });
  });

  it('覆盖最大输入端点 9.999×9=89.991', () => {
    expect(calculateDecimalIntegerMultiplicationThousandths({
      wholePart: 9, tenths: 9, hundredths: 9, thousandths: 9, multiplier: 9,
    })).toMatchObject({
      multiplicandThousandths: 9999,
      productThousandths: 89991,
      wholeUnits: 89,
      remainderThousandths: 991,
      tensDigit: 8,
      onesDigit: 9,
      productText: '89.991',
    });
  });

  it('保留末尾零并让零乘数得到 0.000', () => {
    expect(calculateDecimalIntegerMultiplicationThousandths({
      wholePart: 1, tenths: 2, hundredths: 5, thousandths: 0, multiplier: 2,
    }).productText).toBe('2.500');
    expect(calculateDecimalIntegerMultiplicationThousandths({ multiplier: 0 })).toMatchObject({
      multiplicandThousandths: 2037,
      productThousandths: 0,
      wholeUnits: 0,
      remainderThousandths: 0,
      productText: '0.000',
    });
  });

  it('将缺失、非有限和越界参数限制在定义的演示位数内', () => {
    expect(calculateDecimalIntegerMultiplicationThousandths({
      wholePart: Number.NaN,
      tenths: Number.POSITIVE_INFINITY,
      hundredths: 12,
      thousandths: -2,
      multiplier: 99,
    })).toMatchObject({
      wholePart: 2,
      tenths: 0,
      hundredths: 9,
      thousandths: 0,
      multiplier: 9,
      multiplicandThousandths: 2090,
      productThousandths: 18810,
      productText: '18.810',
    });
    expect(calculateDecimalIntegerMultiplicationThousandths({ wholePart: 0, multiplier: -4 })).toMatchObject({
      wholePart: 1,
      multiplier: 0,
      productText: '0.000',
    });
  });
});
