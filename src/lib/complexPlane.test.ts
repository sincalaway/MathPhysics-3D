import { describe, expect, it } from 'vitest';
import { classifyComplex, conjugate, formatComplex, magnitude } from './complexPlane';

describe('复数基础运算', () => {
  it('计算共轭并保持实部不变、变号虚部', () => {
    expect(conjugate({ real: 3, imaginary: 4 })).toEqual({ real: 3, imaginary: -4 });
    expect(conjugate({ real: -2, imaginary: -5 })).toEqual({ real: -2, imaginary: 5 });
    expect(conjugate({ real: 0, imaginary: 0 })).toEqual({ real: 0, imaginary: -0 });
  });

  it('计算多象限复数的模长，并处理零复数', () => {
    expect(magnitude({ real: 3, imaginary: 4 })).toBe(5);
    expect(magnitude({ real: -3, imaginary: 4 })).toBe(5);
    expect(magnitude({ real: -3, imaginary: -4 })).toBe(5);
    expect(magnitude({ real: 0, imaginary: -5 })).toBe(5);
    expect(magnitude({ real: 0, imaginary: 0 })).toBe(0);
  });

  it('格式化零、纯实数和纯虚数', () => {
    expect(formatComplex({ real: 0, imaginary: 0 })).toBe('0');
    expect(formatComplex({ real: 5, imaginary: 0 })).toBe('5');
    expect(formatComplex({ real: -5, imaginary: 0 })).toBe('-5');
    expect(formatComplex({ real: 0, imaginary: 1 })).toBe('i');
    expect(formatComplex({ real: 0, imaginary: -1 })).toBe('-i');
    expect(formatComplex({ real: 0, imaginary: 3 })).toBe('3i');
    expect(formatComplex({ real: 0, imaginary: -3 })).toBe('-3i');
  });

  it('格式化一般复数的正负号和正负虚部系数', () => {
    expect(formatComplex({ real: 3, imaginary: 4 })).toBe('3+4i');
    expect(formatComplex({ real: 3, imaginary: -4 })).toBe('3-4i');
    expect(formatComplex({ real: -3, imaginary: 4 })).toBe('-3+4i');
    expect(formatComplex({ real: -3, imaginary: -4 })).toBe('-3-4i');
    expect(formatComplex({ real: 2, imaginary: 1 })).toBe('2+i');
    expect(formatComplex({ real: -2, imaginary: -1 })).toBe('-2-i');
  });

  it('分类时将零单独处理，并区分纯实、纯虚和一般复数', () => {
    expect(classifyComplex({ real: 0, imaginary: 0 })).toBe('零');
    expect(classifyComplex({ real: 5, imaginary: 0 })).toBe('纯实数');
    expect(classifyComplex({ real: -5, imaginary: 0 })).toBe('纯实数');
    expect(classifyComplex({ real: 0, imaginary: 5 })).toBe('纯虚数');
    expect(classifyComplex({ real: 0, imaginary: -5 })).toBe('纯虚数');
    expect(classifyComplex({ real: 3, imaginary: 4 })).toBe('一般复数');
    expect(classifyComplex({ real: -3, imaginary: -4 })).toBe('一般复数');
  });
});
