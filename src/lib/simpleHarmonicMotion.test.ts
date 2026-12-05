import { describe, expect, it } from 'vitest';
import { simpleHarmonicMotionState } from './simpleHarmonicMotion';

describe('一维理想简谐运动模型', () => {
  it('覆盖 0、1/4、1/2、3/4、1 周期相位', () => {
    const at = (p: number) => simpleHarmonicMotionState(0.05, 1, 40, p);
    expect(at(0).positionM).toBeCloseTo(0.05); expect(at(0).velocityMPerS).toBe(0); expect(at(0).accelerationMPerS2).toBeCloseTo(-2);
    expect(at(0.25).positionM).toBeCloseTo(0); expect(at(0.25).velocityMPerS).toBeCloseTo(-Math.sqrt(40) * 0.05); expect(at(0.25).accelerationMPerS2).toBeCloseTo(0);
    expect(at(0.5).positionM).toBeCloseTo(-0.05); expect(at(0.5).velocityMPerS).toBe(0); expect(at(0.5).accelerationMPerS2).toBeCloseTo(2);
    expect(at(0.75).positionM).toBeCloseTo(0); expect(at(0.75).velocityMPerS).toBeCloseTo(Math.sqrt(40) * 0.05); expect(at(0.75).accelerationMPerS2).toBeCloseTo(0);
    expect(at(1).positionM).toBeCloseTo(0.05); expect(at(1).velocityMPerS).toBe(0);
  });
  it('相对清理三角函数零点，不抹掉很小但有效的物理量', () => {
    const small = simpleHarmonicMotionState(1e-200, 1, 1, 0.5);
    expect(small.positionM).toBe(-1e-200);
    expect(small.accelerationMPerS2).toBe(1e-200);
    expect(simpleHarmonicMotionState(1e-200, 1, 1, 0.25).velocityMPerS).toBe(-1e-200);
  });
  it('拒绝非正参数、非有限值及越界进度', () => {
    const invalid = [[0,1,40,0], [0.05,0,40,0], [0.05,1,0,0], [0.05,1,40,-.01], [0.05,1,40,1.01], [NaN,1,40,0], [0.05,Infinity,40,0]];
    for (const args of invalid) expect(() => simpleHarmonicMotionState(...args as [number,number,number,number])).toThrow(RangeError);
  });
  it('拒绝中间计算超出有限数值范围的输入', () => {
    expect(() => simpleHarmonicMotionState(1, Number.MIN_VALUE, Number.MAX_VALUE, 0.5)).toThrow(RangeError);
  });
});
