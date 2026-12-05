import { describe, expect, it } from 'vitest';
import { rightConeVolume } from './rightConeVolume';

describe('rightConeVolume', () => {
  it('按 V=πr²h/3 计算直圆锥总体积', () => {
    const result = rightConeVolume(3, 4);
    expect(result.baseArea).toBeCloseTo(9 * Math.PI);
    expect(result.volume).toBeCloseTo(12 * Math.PI);
    expect(result.currentVolume).toBeCloseTo(12 * Math.PI);
  });
  it('从顶点起高度比例 p 的相似小圆锥体积按 p³ 缩放', () => {
    const result = rightConeVolume(4, 9, 0.5);
    expect(result.currentHeight).toBe(4.5);
    expect(result.currentRadius).toBe(2);
    expect(result.currentVolume).toBeCloseTo(result.volume / 8);
  });
  it('将进度限制在 0 到 1', () => {
    expect(rightConeVolume(1, 4, -1).currentVolume).toBe(0);
    expect(rightConeVolume(1, 4, 2).currentVolume).toBeCloseTo(Math.PI * 4 / 3);
  });
  it.each([[0, 2], [-1, 2], [2, 0], [2, Infinity]])('拒绝非法 r=%s,h=%s', (radius, height) => expect(() => rightConeVolume(radius, height)).toThrow(RangeError));
});
