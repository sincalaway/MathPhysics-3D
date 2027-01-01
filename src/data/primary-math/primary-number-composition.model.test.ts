import { describe, expect, it } from 'vitest';
import { composePrimaryNumber, getPrimaryNumberComposition } from './primary-number-composition.model';

describe('20 以内数的十位与个位组成模型', () => {
  it.each([
    [0, 0, 0],
    [7, 0, 7],
    [9, 0, 9],
    [10, 1, 0],
    [14, 1, 4],
    [19, 1, 9],
    [20, 2, 0],
  ])('把 %s 拆成 %s 个十和 %s 个一', (value, tens, ones) => {
    expect(getPrimaryNumberComposition(value)).toEqual({ value, tens, ones });
  });

  it.each([
    [0, 0, 0],
    [0, 7, 7],
    [1, 0, 10],
    [1, 4, 14],
    [1, 9, 19],
    [2, 0, 20],
  ])('把 %s 个十和 %s 个一合成为 %s', (tens, ones, value) => {
    expect(composePrimaryNumber(tens, ones)).toBe(value);
  });

  it.each([
    [-1],
    [21],
    [0.5],
    [Number.NaN],
    [Number.POSITIVE_INFINITY],
    [Number.NEGATIVE_INFINITY],
  ])('拒绝超出范围、非整数或非有限数的输入 %s', (value) => {
    expect(getPrimaryNumberComposition(value)).toBeNull();
  });

  it.each([
    [-1, 0],
    [0, -1],
    [0, 10],
    [1, 10],
    [2, 1],
    [3, 0],
    [0.5, 2],
    [1, 2.5],
    [Number.NaN, 0],
    [1, Number.POSITIVE_INFINITY],
  ])('拒绝无效十位/个位组合 %s 个十、%s 个一', (tens, ones) => {
    expect(composePrimaryNumber(tens, ones)).toBeNull();
  });

  it.each([0, 1, 8, 9, 10, 11, 19, 20])('拆分再合成可还原 %s', (value) => {
    const parts = getPrimaryNumberComposition(value);
    expect(parts).not.toBeNull();
    expect(composePrimaryNumber(parts!.tens, parts!.ones)).toBe(value);
  });
});
