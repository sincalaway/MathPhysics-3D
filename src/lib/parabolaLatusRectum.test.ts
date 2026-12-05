import { describe, expect, it } from 'vitest';
import { parabolaLatusRectumModel } from './parabolaLatusRectum';

describe('parabolaLatusRectumModel', () => {
  it('由水平右开口标准式得到通过焦点的通径端点和长度', () => {
    const model = parabolaLatusRectumModel(3, 'horizontal');

    expect(model.equation).toBe('y² = 12x');
    expect(model.focus).toEqual({ x: 3, y: 0 });
    expect(model.directrix).toEqual({ axis: 'x', value: -3 });
    expect(model.latusRectumLine).toEqual({ axis: 'x', value: 3 });
    expect(model.endpoints).toEqual([{ x: 3, y: -6 }, { x: 3, y: 6 }]);
    expect(model.length).toBe(12);
    expect(Math.hypot(model.endpoints[0].x - model.focus.x, model.endpoints[0].y - model.focus.y)).toBe(6);
    expect(Math.hypot(model.endpoints[1].x - model.focus.x, model.endpoints[1].y - model.focus.y)).toBe(6);
  });

  it('由竖直上开口标准式得到对称端点且通径长度仍为 4p', () => {
    const model = parabolaLatusRectumModel(5, 'vertical');

    expect(model.equation).toBe('x² = 20y');
    expect(model.focus).toEqual({ x: 0, y: 5 });
    expect(model.directrix).toEqual({ axis: 'y', value: -5 });
    expect(model.latusRectumLine).toEqual({ axis: 'y', value: 5 });
    expect(model.endpoints).toEqual([{ x: -10, y: 5 }, { x: 10, y: 5 }]);
    expect(model.length).toBe(20);
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])('拒绝非正或非有限参数 p=%s', (p) => {
    expect(() => parabolaLatusRectumModel(p, 'horizontal')).toThrow(RangeError);
  });

  it('拒绝不在本专题范围内的开口方向', () => {
    expect(() => parabolaLatusRectumModel(2, 'left' as never)).toThrow(RangeError);
  });
});
