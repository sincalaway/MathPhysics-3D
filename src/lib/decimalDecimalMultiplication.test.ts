import { describe, expect, it } from 'vitest';
import { calculateDecimalDecimalMultiplication } from './decimalDecimalMultiplication';

describe('小数乘小数的百分位整数模型', () => {
  it('以整数百分之一计算默认面积例 0.24×0.36=0.0864', () => {
    expect(calculateDecimalDecimalMultiplication({})).toEqual({
      precisionMode: 0,
      tenthsA: 6,
      hundredthsA: 24,
      tenthsB: 3,
      hundredthsB: 36,
      productTenThousandths: 864,
      factorAInputText: '0.24',
      factorAText: '0.24',
      factorBInputText: '0.36',
      factorBText: '0.36',
      productText: '0.0864',
    });
  });

  it('在混合模式中把十分位因数 A 补成百分位后再计算面积格', () => {
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 1, tenthsA: 6, hundredthsA: 99, hundredthsB: 36 })).toEqual({
      precisionMode: 1,
      tenthsA: 6,
      hundredthsA: 60,
      tenthsB: 3,
      hundredthsB: 36,
      productTenThousandths: 2160,
      factorAInputText: '0.6',
      factorAText: '0.60',
      factorBInputText: '0.36',
      factorBText: '0.36',
      productText: '0.2160',
    });
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 1, tenthsA: 10, hundredthsB: 99 })).toMatchObject({
      factorAInputText: '1.0',
      factorAText: '1.00',
      productTenThousandths: 9_900,
      productText: '0.9900',
    });
  });

  it('在 A 百分位、B 十分位模式中把 B 补成百分位并显示原值与补零值', () => {
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 2, hundredthsA: 24, tenthsB: 3, hundredthsB: 99 })).toMatchObject({
      precisionMode: 2,
      hundredthsA: 24,
      tenthsB: 3,
      hundredthsB: 30,
      factorBInputText: '0.3',
      factorBText: '0.30',
      productTenThousandths: 720,
      productText: '0.0720',
    });
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 2, hundredthsA: 0, tenthsB: 10 })).toMatchObject({ productText: '0.0000', hundredthsB: 100 });
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 2, hundredthsA: 100, tenthsB: 0 })).toMatchObject({ productText: '0.0000', hundredthsB: 0 });
  });

  it('在双十分位模式中把两个原值都补成百分位并显示四位积', () => {
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 3, tenthsA: 6, tenthsB: 3, hundredthsA: 99, hundredthsB: 99 })).toMatchObject({
      precisionMode: 3,
      tenthsA: 6,
      hundredthsA: 60,
      tenthsB: 3,
      hundredthsB: 30,
      factorAInputText: '0.6',
      factorAText: '0.60',
      factorBInputText: '0.3',
      factorBText: '0.30',
      productTenThousandths: 1_800,
      productText: '0.1800',
    });
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 3, tenthsA: 0, tenthsB: 10 })).toMatchObject({ hundredthsA: 0, hundredthsB: 100, productText: '0.0000' });
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 3, tenthsA: 10, tenthsB: 10 })).toMatchObject({ hundredthsA: 100, hundredthsB: 100, productTenThousandths: 10_000, productText: '1.0000' });
  });

  it('交换百分位因数不改变积，并把 1.00×1.00 显示为 1.0000', () => {
    expect(calculateDecimalDecimalMultiplication({ hundredthsA: 36, hundredthsB: 24 }).productTenThousandths).toBe(864);
    expect(calculateDecimalDecimalMultiplication({ hundredthsA: 100, hundredthsB: 100 })).toMatchObject({
      factorAText: '1.00',
      factorBText: '1.00',
      productTenThousandths: 10_000,
      productText: '1.0000',
    });
  });

  it('百分位因数相乘保留可见的末尾零', () => {
    expect(calculateDecimalDecimalMultiplication({ hundredthsA: 5, hundredthsB: 20 })).toMatchObject({
      factorAText: '0.05',
      factorBText: '0.20',
      productTenThousandths: 100,
      productText: '0.0100',
    });
    expect(calculateDecimalDecimalMultiplication({ hundredthsA: 75, hundredthsB: 80 }).productText).toBe('0.6000');
  });

  it('任一因数为零时积为 0.0000，且不产生万分之一面积格', () => {
    expect(calculateDecimalDecimalMultiplication({ hundredthsA: 0, hundredthsB: 90 })).toMatchObject({ productTenThousandths: 0, productText: '0.0000' });
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 1, tenthsA: 0, hundredthsB: 90 })).toMatchObject({ hundredthsA: 0, productTenThousandths: 0, productText: '0.0000' });
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 2, hundredthsA: 100, tenthsB: 0 })).toMatchObject({ hundredthsB: 0, productTenThousandths: 0, productText: '0.0000' });
    expect(calculateDecimalDecimalMultiplication({ hundredthsA: 80, hundredthsB: 0 })).toMatchObject({ productTenThousandths: 0, productText: '0.0000' });
  });

  it('将缺失、非有限、小数和越界输入安全归一化为演示范围内的整数份数', () => {
    expect(calculateDecimalDecimalMultiplication({ hundredthsA: Number.NaN, hundredthsB: 999 })).toMatchObject({ hundredthsA: 24, hundredthsB: 100, productTenThousandths: 2_400, factorBText: '1.00', productText: '0.2400' });
    expect(calculateDecimalDecimalMultiplication({ hundredthsA: -4, hundredthsB: 0.6 })).toMatchObject({ hundredthsA: 0, hundredthsB: 1, productTenThousandths: 0, factorBText: '0.01', productText: '0.0000' });
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 1, tenthsA: 999, hundredthsB: Number.NaN })).toMatchObject({ tenthsA: 10, hundredthsA: 100, hundredthsB: 36, factorAInputText: '1.0', factorAText: '1.00', productTenThousandths: 3_600 });
    expect(calculateDecimalDecimalMultiplication({ precisionMode: 2, hundredthsA: 100, tenthsB: 999 })).toMatchObject({ tenthsB: 10, hundredthsB: 100, factorBInputText: '1.0', factorBText: '1.00', productTenThousandths: 10_000 });
  });
});
