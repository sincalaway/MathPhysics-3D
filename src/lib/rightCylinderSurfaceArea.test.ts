import { describe, expect, it } from 'vitest';
import { rightCylinderSurfaceArea } from './rightCylinderSurfaceArea';

describe('rightCylinderSurfaceArea', () => {
  it('按侧面长方形面积与两个圆底面计算，进度只产生已展开侧面积', () => {
    const result = rightCylinderSurfaceArea(2, 6, 0.5);
    expect(result.circumference).toBeCloseTo(4 * Math.PI);
    expect(result.baseArea).toBeCloseTo(4 * Math.PI);
    expect(result.lateralArea).toBeCloseTo(24 * Math.PI);
    expect(result.totalArea).toBeCloseTo(32 * Math.PI);
    expect(result.currentLateralArea).toBeCloseTo(12 * Math.PI);
    expect(result).not.toHaveProperty('currentTotalArea');
  });

  it.each([0, 0.5, 1])('将进度 p=%s 限制并用于侧面积', (progress) => {
    const result = rightCylinderSurfaceArea(1, 4, progress);
    expect(result.currentLateralArea).toBeCloseTo(8 * Math.PI * progress);
  });

  it('将超出范围的进度限制在 0 到 1', () => {
    expect(rightCylinderSurfaceArea(1, 4, -1).currentLateralArea).toBe(0);
    expect(rightCylinderSurfaceArea(1, 4, 2).currentLateralArea).toBeCloseTo(8 * Math.PI);
  });

  it.each([[0, 2], [-1, 2], [2, 0], [2, Infinity]])('拒绝非法 r=%s,h=%s', (radius, height) => {
    expect(() => rightCylinderSurfaceArea(radius, height)).toThrow(RangeError);
  });
});
