import { describe, expect, it } from 'vitest';
import { solidPressureState } from './solidPressure';

describe('固体接触面的平均压强', () => {
  it('把 cm² 换成 m² 后按 p=F⊥/S 计算帕', () => {
    expect(solidPressureState(60, 20)).toEqual({
      normalForceN: 60,
      contactAreaCm2: 20,
      contactAreaM2: 0.002,
      pressurePa: 30000,
    });
    expect(solidPressureState(40, 20).pressurePa).toBe(20000);
    expect(solidPressureState(60, 40).pressurePa).toBe(15000);
  });

  it('同一面积下压强随垂直受力成正比，同一受力下随面积成反比', () => {
    const baseline = solidPressureState(60, 20).pressurePa;
    expect(solidPressureState(120, 20).pressurePa).toBe(2 * baseline);
    expect(solidPressureState(60, 40).pressurePa).toBe(baseline / 2);
  });

  it('零垂直受力给出零压强，面积仍须为正', () => {
    expect(solidPressureState(0, 20).pressurePa).toBe(0);
    expect(() => solidPressureState(60, 0)).toThrow(RangeError);
  });

  it('拒绝负值、非有限输入、面积换算下溢和压强溢出', () => {
    expect(() => solidPressureState(-1, 20)).toThrow(RangeError);
    expect(() => solidPressureState(60, -1)).toThrow(RangeError);
    expect(() => solidPressureState(Number.NaN, 20)).toThrow(RangeError);
    expect(() => solidPressureState(60, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => solidPressureState(60, Number.MIN_VALUE)).toThrow(RangeError);
    expect(() => solidPressureState(Number.MAX_VALUE, 1e-4)).toThrow(RangeError);
  });
});
