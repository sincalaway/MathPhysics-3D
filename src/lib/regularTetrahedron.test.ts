import { describe, expect, it } from 'vitest';
import { regularTetrahedron } from './regularTetrahedron';

describe('regularTetrahedron', () => {
  it('按正四面体公式计算默认边长 a=4 的几何量', () => {
    const result = regularTetrahedron(4);

    expect(result.side).toBe(4);
    expect(result.faceArea).toBeCloseTo(4 * Math.sqrt(3), 12);
    expect(result.totalArea).toBeCloseTo(16 * Math.sqrt(3), 12);
    expect(result.height).toBeCloseTo((4 * Math.sqrt(6)) / 3, 12);
    expect(result.volume).toBeCloseTo((16 * Math.sqrt(2)) / 3, 12);
    expect(result.progress).toBe(1);
    expect(result.currentVolume).toBeCloseTo((16 * Math.sqrt(2)) / 3, 12);
  });

  it.each([0, 0.5, 1])('在进度 p=%s 时，当前体积按 p³ 缩放', (progress) => {
    const result = regularTetrahedron(4, progress);

    expect(result.progress).toBe(progress);
    expect(result.currentVolume).toBeCloseTo(result.volume * progress ** 3, 12);
  });

  it('将越界进度钳制到 [0, 1]', () => {
    expect(regularTetrahedron(4, -1).progress).toBe(0);
    expect(regularTetrahedron(4, -1).currentVolume).toBe(0);
    expect(regularTetrahedron(4, 2).progress).toBe(1);
    expect(regularTetrahedron(4, 2).currentVolume).toBeCloseTo(regularTetrahedron(4).volume, 12);
  });

  it('将非有限进度置为 0', () => {
    for (const progress of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      const result = regularTetrahedron(4, progress);
      expect(result.progress).toBe(0);
      expect(result.currentVolume).toBe(0);
    }
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    '拒绝非法边长 side=%s',
    (side) => expect(() => regularTetrahedron(side)).toThrow(RangeError),
  );

  it('体现从顶点截取相似小正四面体的正确线性比', () => {
    const result = regularTetrahedron(6, 0.5);

    expect(result.currentVolume / result.volume).toBeCloseTo(0.5 ** 3, 12);
  });
});
