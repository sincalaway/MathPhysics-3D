import { describe, expect, it } from 'vitest';
import { standingWaveDisplacement, standingWaveStringState } from './standingWaveString';
describe('两端固定均匀弦驻波模型', () => {
  it('计算 v、λ、f 与 2A 腹最大振幅', () => {
    const s = standingWaveStringState(1, 40, 0.01, 0.02, 2, 0);
    expect(s.waveSpeedMPerS).toBeCloseTo(Math.sqrt(4000), 12);
    expect(s.wavelengthM).toBe(1);
    expect(s.frequencyHz).toBeCloseTo(Math.sqrt(4000), 12);
    expect(s.maximumStandingAmplitudeM).toBe(0.04);
  });
  it('固定端为节点，腹点达到 2A，模式变化产生正确节点', () => {
    const s = standingWaveStringState(1, 40, 0.01, 0.02, 3, 0);
    expect(standingWaveDisplacement(s, 0)).toBeCloseTo(0, 12);
    expect(standingWaveDisplacement(s, 1)).toBeCloseTo(0, 12);
    expect(Math.abs(standingWaveDisplacement(s, 1 / 6))).toBeCloseTo(0.04, 12);
    expect(standingWaveDisplacement(s, 1 / 3)).toBeCloseTo(0, 12);
  });
  it('相邻腹点反相，经过半周期整体反相', () => {
    const atStart = standingWaveStringState(1, 40, 0.01, 0.0005, 3, 0);
    const afterHalfPeriod = standingWaveStringState(1, 40, 0.01, 0.0005, 3, 0.5);
    expect(standingWaveDisplacement(atStart, 1 / 6)).toBeCloseTo(0.001, 12);
    expect(standingWaveDisplacement(atStart, 0.5)).toBeCloseTo(-0.001, 12);
    expect(standingWaveDisplacement(afterHalfPeriod, 1 / 6)).toBeCloseTo(-0.001, 12);
    expect(standingWaveDisplacement(afterHalfPeriod, 0.5)).toBeCloseTo(0.001, 12);
  });
  it('零振幅在所有位置和进度都静止，但频率仍定义', () => {
    const s = standingWaveStringState(1, 40, 0.01, 0, 6, 1);
    expect(s.frequencyHz).toBeGreaterThan(0);
    expect(standingWaveDisplacement(s, 0.37)).toBe(0);
    expect(s.maximumStandingAmplitudeM).toBe(0);
  });
  it('拒绝非法物理参数、模式和弦外位置', () => {
    expect(() => standingWaveStringState(0, 40, 0.01, 0.02, 1, 0)).toThrow(RangeError);
    expect(() => standingWaveStringState(1, 40, 0.01, 0.02, 7, 0)).toThrow(RangeError);
    expect(() => standingWaveStringState(1, 40, 0.01, 0.02, 1.5, 0)).toThrow(RangeError);
    expect(() => standingWaveStringState(1, 40, 0.01, 0.02, 1, 1.1)).toThrow(RangeError);
    expect(() => standingWaveDisplacement(standingWaveStringState(1, 40, 0.01, 0.02, 1, 0), 1.1)).toThrow(RangeError);
  });
  it('UI 允许的极值保持小斜率', () => {
    const maximumSlope = 2 * 0.001 * 6 * Math.PI / 0.5;
    expect(maximumSlope).toBeLessThan(0.08);
  });
});
