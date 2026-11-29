import { describe, expect, it } from 'vitest';
import { calculateDecimalIntegerMultiplication } from './decimalIntegerMultiplication';

describe('小数乘整数的百分之一模型', () => {
  it('使用整数个百分之一精确计算默认例 0.24×3=0.72', () => {
    expect(calculateDecimalIntegerMultiplication({})).toMatchObject({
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

  it('把超过 100 个百分之一重组为整单位并保留两位小数', () => {
    expect(calculateDecimalIntegerMultiplication({ tenths: 3, hundredths: 8, multiplier: 4 })).toMatchObject({
      multiplicandHundredths: 38,
      productHundredths: 152,
      wholeUnits: 1,
      remainderHundredths: 52,
      productText: '1.52',
    });
    expect(calculateDecimalIntegerMultiplication({ tenths: 9, hundredths: 9, multiplier: 9 })).toMatchObject({
      productHundredths: 891,
      wholeUnits: 8,
      remainderHundredths: 91,
      productText: '8.91',
    });
  });

  it('保留百分位末尾零，且零乘数得到 0.00', () => {
    expect(calculateDecimalIntegerMultiplication({ tenths: 1, hundredths: 5, multiplier: 2 }).productText).toBe('0.30');
    expect(calculateDecimalIntegerMultiplication({ tenths: 9, hundredths: 9, multiplier: 0 })).toMatchObject({
      productHundredths: 0,
      wholeUnits: 0,
      remainderHundredths: 0,
      productText: '0.00',
    });
  });

  it('将缺失、非有限与越界参数安全归一化为演示范围内的整数数字', () => {
    expect(calculateDecimalIntegerMultiplication({ tenths: Number.NaN, hundredths: Number.POSITIVE_INFINITY, multiplier: 99 })).toMatchObject({
      tenths: 2,
      hundredths: 4,
      multiplier: 9,
      productText: '2.16',
    });
    expect(calculateDecimalIntegerMultiplication({ tenths: -4, hundredths: 10, multiplier: -1 })).toMatchObject({
      tenths: 0,
      hundredths: 9,
      multiplier: 0,
      productText: '0.00',
    });
  });
});
