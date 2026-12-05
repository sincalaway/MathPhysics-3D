import { describe, expect, it } from 'vitest';
import { regularTriangularPrism } from './regularTriangularPrism';
describe('regularTriangularPrism', () => {
  it('计算默认 s=4,h=6 的四个量', () => { const m = regularTriangularPrism(4, 6); expect(m.baseArea).toBeCloseTo(4 * Math.sqrt(3)); expect(m.volume).toBeCloseTo(24 * Math.sqrt(3)); expect(m.lateralArea).toBe(72); expect(m.totalArea).toBeCloseTo(72 + 8 * Math.sqrt(3)); });
  it.each([0, .5, 1])('进度 %s 只按高度比例显示当前讲解体积和侧面积', (p) => { const m = regularTriangularPrism(4, 6, p); expect(m.currentVolume).toBeCloseTo(m.volume * p); expect(m.currentLateralArea).toBeCloseTo(m.lateralArea * p); });
  it('拒绝非正参数并限制进度', () => { expect(() => regularTriangularPrism(0, 1)).toThrow(RangeError); expect(() => regularTriangularPrism(1, -1)).toThrow(RangeError); expect(regularTriangularPrism(1, 1, -1).progress).toBe(0); expect(regularTriangularPrism(1, 1, 2).progress).toBe(1); });
});
