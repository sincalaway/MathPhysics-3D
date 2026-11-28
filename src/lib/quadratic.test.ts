import { describe, expect, it } from 'vitest';
import { quadraticModel, quadraticValue } from './quadratic';

describe('二次函数模型', () => {
  it('计算顶点、对称轴、判别式和两个零点', () => {
    const model = quadraticModel(1, -2, -3);
    expect(model.classification).toBe('quadratic');
    expect(model.vertex).toEqual({ x: 1, y: -4 });
    expect(model.axisOfSymmetry).toBe(1);
    expect(model.discriminant).toBe(16);
    expect(model.realRoots).toEqual([-1, 3]);
    expect(quadraticValue(1, -2, -3, 3)).toBe(0);
  });

  it('按 Δ=0 和 Δ<0 区分一个或零个实数零点', () => {
    expect(quadraticModel(1, -2, 1).realRoots).toEqual([1]);
    expect(quadraticModel(1, 0, 1).realRoots).toEqual([]);
    expect(quadraticModel(1, 0, 1).discriminant).toBe(-4);
  });

  it('a=0 时退化为一次函数或常值函数，不显示二次特征', () => {
    const linear = quadraticModel(0, 2, -6);
    expect(linear.classification).toBe('linear');
    expect(linear.realRoots).toEqual([3]);
    expect(linear.vertex).toBeNull();
    expect(linear.axisOfSymmetry).toBeNull();
    expect(linear.discriminant).toBeNull();

    const constantZero = quadraticModel(0, 0, 0);
    expect(constantZero.classification).toBe('constant');
    expect(constantZero.realRoots).toEqual([]);
    expect(constantZero.rootSet).toBe('all-real');
    expect(quadraticModel(0, 0, 2).rootSet).toBe('none');
  });
});
