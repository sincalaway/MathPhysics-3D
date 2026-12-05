import { describe, expect, it } from 'vitest';
import { FAIR_DIE_UNION_PRESETS, fairDieUnionProbability } from './fairDieUnion';

describe('公平六面骰两事件并集概率', () => {
  it.each([
    [0, '偶数或点数为 3', [2, 4, 6], [3], [], [2, 3, 4, 6], '1/2', '1/6', '0/1', '2/3', true],
    [1, '偶数或奇数', [2, 4, 6], [1, 3, 5], [], [1, 2, 3, 4, 5, 6], '1/2', '1/2', '0/1', '1/1', true],
    [2, '偶数或点数至少为 4', [2, 4, 6], [4, 5, 6], [4, 6], [2, 4, 5, 6], '1/2', '1/2', '1/3', '2/3', false],
    [3, '空事件或点数为 1', [], [1], [], [1], '0/1', '1/6', '0/1', '1/6', true],
  ])('预设 %s 按集合计数并输出并集分数', (index, label, a, b, intersection, union, aFraction, bFraction, intersectionFraction, unionFraction, mutuallyExclusive) => {
    const result = fairDieUnionProbability(Number(index));

    expect(FAIR_DIE_UNION_PRESETS[Number(index)].label).toBe(label);
    expect(result).toMatchObject({
      sampleSpace: [1, 2, 3, 4, 5, 6],
      a,
      b,
      intersection,
      union,
      aCount: a.length,
      bCount: b.length,
      intersectionCount: intersection.length,
      unionCount: union.length,
      totalCount: 6,
      aReducedFraction: aFraction,
      bReducedFraction: bFraction,
      intersectionReducedFraction: intersectionFraction,
      unionReducedFraction: unionFraction,
      mutuallyExclusive,
    });
  });

  it.each([-1, 4, 1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])('拒绝非法预设索引 %s', (index) => {
    expect(() => fairDieUnionProbability(index)).toThrow(RangeError);
  });

  it('返回数组是副本，不会修改预设或影响后续结果', () => {
    const result = fairDieUnionProbability(2);
    (result.sampleSpace as number[])[0] = 99;
    result.a.push(99);
    result.b.splice(0, 1);
    result.intersection.length = 0;
    result.union.push(99);

    expect(FAIR_DIE_UNION_PRESETS[2]).toEqual({
      label: '偶数或点数至少为 4',
      a: [2, 4, 6],
      b: [4, 5, 6],
    });
    expect(fairDieUnionProbability(2)).toMatchObject({
      sampleSpace: [1, 2, 3, 4, 5, 6],
      a: [2, 4, 6],
      b: [4, 5, 6],
      intersection: [4, 6],
      union: [2, 4, 5, 6],
    });
  });

  it('预设数组本身不可通过运行时修改', () => {
    expect(() => (FAIR_DIE_UNION_PRESETS[0].a as number[]).push(99)).toThrow(TypeError);
    expect(FAIR_DIE_UNION_PRESETS[0].a).toEqual([2, 4, 6]);
  });
});
