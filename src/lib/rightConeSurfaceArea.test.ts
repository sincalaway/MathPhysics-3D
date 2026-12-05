import { describe, expect, it } from 'vitest';
import { rightConeSurfaceArea } from './rightConeSurfaceArea';

describe('rightConeSurfaceArea', () => {
  it('按 l=sqrt(r²+h²) 计算 3-4-5 直圆锥的三类面积和扇形角', () => {
    const result = rightConeSurfaceArea(3, 4);
    expect(result.slantHeight).toBeCloseTo(5);
    expect(result.lateralArea).toBeCloseTo(15 * Math.PI);
    expect(result.baseArea).toBeCloseTo(9 * Math.PI);
    expect(result.totalArea).toBeCloseTo(24 * Math.PI);
    expect(result.arcLength).toBeCloseTo(6 * Math.PI);
    expect(result.sectorAngleDegrees).toBeCloseTo(216);
    expect(result.sectorAngleRadians).toBeCloseTo(6 * Math.PI / 5);
  });
  it.each([0, 0.25, 0.5, 1])('进度 p=%s 同时表示扇形角、弧长和侧面积的比例', (progress) => {
    const result = rightConeSurfaceArea(3, 4, progress);
    expect(result.currentSectorAngleRadians).toBeCloseTo(result.sectorAngleRadians * progress);
    expect(result.currentArcLength).toBeCloseTo(result.arcLength * progress);
    expect(result.currentLateralArea).toBeCloseTo(result.lateralArea * progress);
  });
  it('将进度限制在 0 到 1，且非有限进度从 0 开始', () => {
    expect(rightConeSurfaceArea(3, 4, -1).currentLateralArea).toBe(0);
    expect(rightConeSurfaceArea(3, 4, 2).currentLateralArea).toBeCloseTo(15 * Math.PI);
    expect(rightConeSurfaceArea(3, 4, Number.NaN).currentArcLength).toBe(0);
  });
  it.each([[0, 4], [-1, 4], [3, 0], [3, Infinity]])('拒绝非法 r=%s,h=%s', (radius, height) => {
    expect(() => rightConeSurfaceArea(radius, height)).toThrow(RangeError);
  });
});
