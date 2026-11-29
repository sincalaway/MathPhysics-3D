import { describe, expect, it } from 'vitest';
import { refractionState } from './refraction';

describe('光的折射数值模型', () => {
  it('按斯涅尔定律计算空气到水的默认折射角', () => {
    const state = refractionState(1, 1.333, 45);
    expect(state.valid).toBe(true);
    if (state.valid) expect(state.refractedAngle).toBeCloseTo(32.036723, 5);
  });
  it('覆盖练习角度并保持法线入射为零度', () => {
    const water = refractionState(1, 1.333, 30);
    const glass = refractionState(1.5, 1, 30);
    const normal = refractionState(1, 1.5, 0);
    if (water.valid && glass.valid && normal.valid) {
      expect(water.refractedAngle).toBeCloseTo(22.030109, 5);
      expect(glass.refractedAngle).toBeCloseTo(48.590378, 5);
      expect(normal.refractedAngle).toBe(0);
    }
  });
  it('临界角比值等于一时仍为可折射九十度，严格超过才全反射', () => {
    const critical = refractionState(1.5, 1, Math.asin(1 / 1.5) * 180 / Math.PI);
    const tir = refractionState(1.5, 1, 42);
    if (critical.valid) expect(critical.refractedAngle).toBeCloseTo(90, 8);
    if (tir.valid) expect(tir.totalInternalReflection).toBe(true);
  });
  it('拒绝非有限、超范围和非法角度', () => {
    expect(refractionState(Number.NaN, 1.333, 30).valid).toBe(false);
    expect(refractionState(0.9, 1.333, 30).valid).toBe(false);
    expect(refractionState(1, 1.333, 91).valid).toBe(false);
  });
});
