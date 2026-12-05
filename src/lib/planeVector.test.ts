import { describe, expect, it } from 'vitest';
import { arePerpendicular, dotProduct, vectorAngleDegrees, vectorMagnitude } from './planeVector';

describe('平面向量数量积', () => {
  it('计算点积、长度和正交判定', () => {
    expect(dotProduct({ x: 3, y: 2 }, { x: -2, y: 3 })).toBe(0);
    expect(vectorMagnitude({ x: 3, y: 4 })).toBe(5);
    expect(vectorAngleDegrees({ x: 3, y: 2 }, { x: -2, y: 3 })).toBeCloseTo(90, 12);
    expect(arePerpendicular({ x: 3, y: 2 }, { x: -2, y: 3 })).toBe(true);
  });
  it('区分同向、反向和正负点积', () => {
    expect(dotProduct({ x: 1, y: 0 }, { x: 2, y: 0 })).toBe(2);
    expect(vectorAngleDegrees({ x: 1, y: 0 }, { x: 2, y: 0 })).toBeCloseTo(0, 12);
    expect(dotProduct({ x: 1, y: 0 }, { x: -2, y: 0 })).toBe(-2);
    expect(vectorAngleDegrees({ x: 1, y: 0 }, { x: -2, y: 0 })).toBeCloseTo(180, 12);
    expect(arePerpendicular({ x: 1, y: 0 }, { x: -2, y: 0 })).toBe(false);
    expect(vectorAngleDegrees({ x: 1, y: 1 }, { x: 1, y: 1 })).toBe(0);
    expect(vectorAngleDegrees({ x: 1, y: 1 }, { x: -1, y: -1 })).toBe(180);
  });
  it('允许零向量参与点积但不定义夹角且不判定垂直', () => {
    expect(dotProduct({ x: 0, y: 0 }, { x: 4, y: -3 })).toBe(0);
    expect(vectorAngleDegrees({ x: 0, y: 0 }, { x: 4, y: -3 })).toBeNull();
    expect(arePerpendicular({ x: 0, y: 0 }, { x: 4, y: -3 })).toBe(false);
  });
});
