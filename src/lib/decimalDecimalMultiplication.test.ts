import { describe, expect, it } from 'vitest';
import { calculateDecimalDecimalMultiplication } from './decimalDecimalMultiplication';

describe('小数乘小数的十分位整数模型', () => {
  it('以整数十分位计算默认面积例 0.4×0.6=0.24', () => {
    expect(calculateDecimalDecimalMultiplication({})).toEqual({
      tenthsA: 4,
      tenthsB: 6,
      productHundredths: 24,
      factorAText: '0.4',
      factorBText: '0.6',
      productText: '0.24',
    });
  });

  it('交换因数不改变积，并把 1.0×1.0 显示为 1.00', () => {
    expect(calculateDecimalDecimalMultiplication({ tenthsA: 6, tenthsB: 4 }).productHundredths).toBe(24);
    expect(calculateDecimalDecimalMultiplication({ tenthsA: 10, tenthsB: 10 })).toMatchObject({
      factorAText: '1.0',
      factorBText: '1.0',
      productHundredths: 100,
      productText: '1.00',
    });
  });

  it('任一因数为零时积为 0.00，且不产生百分之一面积格', () => {
    expect(calculateDecimalDecimalMultiplication({ tenthsA: 0, tenthsB: 9 })).toMatchObject({
      productHundredths: 0,
      productText: '0.00',
    });
    expect(calculateDecimalDecimalMultiplication({ tenthsA: 8, tenthsB: 0 })).toMatchObject({
      productHundredths: 0,
      productText: '0.00',
    });
  });

  it('将缺失、非有限、小数和越界输入安全归一化为演示范围内的整数十分位', () => {
    expect(calculateDecimalDecimalMultiplication({ tenthsA: Number.NaN, tenthsB: 99 })).toMatchObject({
      tenthsA: 4,
      tenthsB: 10,
      productHundredths: 40,
      factorBText: '1.0',
      productText: '0.40',
    });
    expect(calculateDecimalDecimalMultiplication({ tenthsA: -4, tenthsB: 0.6 })).toMatchObject({
      tenthsA: 0,
      tenthsB: 1,
      productHundredths: 0,
      productText: '0.00',
    });
  });
});
