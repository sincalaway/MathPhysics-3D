import { describe, expect, it } from 'vitest';
import { calculateDecimalIntegerMultiplication } from './decimalIntegerMultiplication';

describe('小数乘整数的百分之一模型', () => {
  it('使用整数个百分之一精确计算默认例 0.24×3=0.72', () => {
    expect(calculateDecimalIntegerMultiplication({})).toMatchObject({
      precisionMode: 0,
      wholePart: 0,
      tenths: 2,
      hundredths: 4,
      multiplier: 3,
      multiplicandHundredths: 24,
      productHundredths: 72,
      wholeUnits: 0,
      remainderHundredths: 72,
      multiplicandText: '0.24',
      productText: '0.72',
    });
  });

  it('十分位模式将 1.3 视作 1.30，并将隐藏百分位归零计算为 5.20', () => {
    expect(calculateDecimalIntegerMultiplication({ precisionMode: 1, wholePart: 1, tenths: 3, hundredths: 8, multiplier: 4 })).toMatchObject({
      precisionMode: 1,
      wholePart: 1,
      tenths: 3,
      hundredths: 0,
      multiplicandHundredths: 130,
      productHundredths: 520,
      productText: '5.20',
    });
  });

  it('把带整数部分的因数视作百分之一数精确相乘并重组', () => {
    expect(calculateDecimalIntegerMultiplication({ wholePart: 1, tenths: 3, hundredths: 8, multiplier: 4 })).toMatchObject({
      multiplicandHundredths: 138,
      productHundredths: 552,
      wholeUnits: 5,
      remainderHundredths: 52,
      multiplicandText: '1.38',
      productText: '5.52',
    });
    expect(calculateDecimalIntegerMultiplication({ wholePart: 2, tenths: 3, hundredths: 8, multiplier: 4 })).toMatchObject({
      multiplicandHundredths: 238,
      productHundredths: 952,
      wholeUnits: 9,
      remainderHundredths: 52,
      multiplicandText: '2.38',
      productText: '9.52',
    });
  });

  it('覆盖最大演示端点 9.99×9=89.91，且整数部分格式精确', () => {
    expect(calculateDecimalIntegerMultiplication({ wholePart: 9, tenths: 9, hundredths: 9, multiplier: 9 })).toMatchObject({
      multiplicandHundredths: 999,
      productHundredths: 8991,
      wholeUnits: 89,
      remainderHundredths: 91,
      multiplicandText: '9.99',
      productText: '89.91',
    });
  });

  it('十分位模式最大端点 9.9×9=89.10 将百分位归零', () => {
    expect(calculateDecimalIntegerMultiplication({ precisionMode: 1, wholePart: 9, tenths: 9, hundredths: 9, multiplier: 9 })).toMatchObject({
      hundredths: 0,
      multiplicandHundredths: 990,
      productHundredths: 8910,
      wholeUnits: 89,
      remainderHundredths: 10,
      multiplicandText: '9.90',
      productText: '89.10',
    });
  });

  it('保留百分位末尾零，且零乘数得到 0.00', () => {
    expect(calculateDecimalIntegerMultiplication({ tenths: 1, hundredths: 5, multiplier: 2 }).productText).toBe('0.30');
    expect(calculateDecimalIntegerMultiplication({ wholePart: 9, tenths: 9, hundredths: 9, multiplier: 0 })).toMatchObject({
      productHundredths: 0,
      wholeUnits: 0,
      remainderHundredths: 0,
      productText: '0.00',
    });
  });

  it('将缺失、非有限与越界参数安全归一化为演示范围内的整数数字', () => {
    expect(calculateDecimalIntegerMultiplication({ wholePart: Number.NaN, tenths: Number.POSITIVE_INFINITY, hundredths: 10, multiplier: 99 })).toMatchObject({
      wholePart: 0,
      tenths: 2,
      hundredths: 9,
      multiplier: 9,
      multiplicandHundredths: 29,
      productHundredths: 261,
      productText: '2.61',
    });
    expect(calculateDecimalIntegerMultiplication({ wholePart: -4, tenths: -4, hundredths: 10, multiplier: -1 })).toMatchObject({
      wholePart: 0,
      tenths: 0,
      hundredths: 9,
      multiplier: 0,
      productHundredths: 0,
      productText: '0.00',
    });
  });
});
