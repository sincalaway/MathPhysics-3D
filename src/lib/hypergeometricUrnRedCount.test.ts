import { describe, expect, it } from 'vitest';
import { hypergeometricUrnRedCountDistribution } from './hypergeometricUrnRedCount';

describe('3 红 2 蓝无放回抽 2 球的超几何红球数分布', () => {
  it('列出十个等可能无序球对，且按红球数分组的组合计数为 1、6、3', () => {
    const model = hypergeometricUrnRedCountDistribution();
    expect(model.totalOutcomeCount).toBe(10);
    expect(model.sampleSpace.map((sample) => sample.id)).toEqual([
      'R1-R2', 'R1-R3', 'R1-B1', 'R1-B2', 'R2-R3', 'R2-B1', 'R2-B2', 'R3-B1', 'R3-B2', 'B1-B2',
    ]);
    expect(model.outcomes.map(({ value, favorableCount }) => [value, favorableCount])).toEqual([[0, 1], [1, 6], [2, 3]]);
    expect(model.outcomes.map(({ combinatorialLabel }) => combinatorialLabel)).toEqual([
      'C(3,0) × C(2,2) / C(5,2) = 1/10',
      'C(3,1) × C(2,1) / C(5,2) = 6/10',
      'C(3,2) × C(2,0) / C(5,2) = 3/10',
    ]);
  });

  it('保留题目要求的未约分概率标签，且概率总和为 1', () => {
    const model = hypergeometricUrnRedCountDistribution();
    expect(model.outcomes.map(({ probabilityLabel }) => probabilityLabel)).toEqual(['1/10', '6/10', '3/10']);
    expect(model.outcomes.reduce((sum, outcome) => sum + outcome.probability, 0)).toBe(1);
    expect(model.totalProbabilityLabel).toBe('1/10 + 6/10 + 3/10 = 10/10 = 1');
  });

  it('每个无序球对恰有两个有序抽取次序，身份可区分且不会重复抽取', () => {
    const model = hypergeometricUrnRedCountDistribution();
    expect(model.sampleSpace.every(({ balls }) => balls[0].id !== balls[1].id)).toBe(true);
    expect(new Set(model.sampleSpace.map(({ id }) => id)).size).toBe(10);
    const orderedResults = model.sampleSpace.flatMap(({ balls }) => [
      `${balls[0].id}-${balls[1].id}`,
      `${balls[1].id}-${balls[0].id}`,
    ]);
    expect(orderedResults).toHaveLength(20);
    expect(new Set(orderedResults).size).toBe(20);
  });
});
