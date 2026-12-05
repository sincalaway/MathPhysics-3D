import { describe, expect, it } from 'vitest';
import { rightCylinderVolume } from './rightCylinderVolume';

describe('rightCylinderVolume', () => {
  it('按 B=πr²、V=Bh 计算总体积和当前填充体积', () => {
    const result = rightCylinderVolume(2, 6, 0.5);
    expect(result.baseArea).toBeCloseTo(4 * Math.PI);
    expect(result.volume).toBeCloseTo(24 * Math.PI);
    expect(result.currentHeight).toBe(3);
    expect(result.currentVolume).toBeCloseTo(12 * Math.PI);
  });
  it('将进度限制在 0 到 1', () => {
    expect(rightCylinderVolume(1, 4, -1).currentVolume).toBe(0);
    expect(rightCylinderVolume(1, 4, 2).currentVolume).toBeCloseTo(4 * Math.PI);
  });
  it.each([[0, 2], [-1, 2], [2, 0], [2, Infinity]])('拒绝非法 r=%s,h=%s', (radius, height) => expect(() => rightCylinderVolume(radius, height)).toThrow(RangeError));
});
