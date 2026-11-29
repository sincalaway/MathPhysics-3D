import { describe, expect, it } from 'vitest';
import { accumulatedMechanicalWork, mechanicalWorkState } from './mechanicalWork';

describe('同向恒力机械功模型', () => {
  it('按 W=Fs 计算默认值和端点', () => {
    expect(mechanicalWorkState(20, 5)).toEqual({ forceN: 20, displacementM: 5, workJ: 100 });
    expect(mechanicalWorkState(0, 10).workJ).toBe(0);
    expect(mechanicalWorkState(50, 0).workJ).toBe(0);
    expect(mechanicalWorkState(50, 10).workJ).toBe(500);
  });

  it('按位移进度返回当前位置与从起点累积的功', () => {
    expect(accumulatedMechanicalWork(20, 5, 0)).toMatchObject({ displacementM: 0, workJ: 0 });
    expect(accumulatedMechanicalWork(20, 5, 0.5)).toMatchObject({ displacementM: 2.5, workJ: 50 });
    expect(accumulatedMechanicalWork(20, 5, 1)).toMatchObject({ displacementM: 5, workJ: 100 });
  });

  it('拒绝非法值、越界进度和溢出结果', () => {
    const invalidInputs: Array<[number, number]> = [[-1, 2], [1, -2], [Number.NaN, 2], [1, Number.POSITIVE_INFINITY]];
    for (const [force, displacement] of invalidInputs) {
      expect(() => mechanicalWorkState(force, displacement)).toThrow(RangeError);
    }
    expect(() => accumulatedMechanicalWork(1, 2, -0.01)).toThrow(RangeError);
    expect(() => accumulatedMechanicalWork(1, 2, 1.01)).toThrow(RangeError);
    expect(() => accumulatedMechanicalWork(Number.MAX_VALUE, Number.MAX_VALUE, 1)).toThrow(RangeError);
  });
});
