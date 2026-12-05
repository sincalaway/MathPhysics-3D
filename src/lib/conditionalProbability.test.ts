import { describe, expect, it } from 'vitest';
import { conditionalUrnProbability, enumerateUrnOutcomes } from './conditionalProbability';

describe('无放回抽球的条件概率', () => {
  it('枚举 20 个有序且球身份可区分的结果，不包含同一球连续抽取', () => {
    const outcomes = enumerateUrnOutcomes();
    expect(outcomes).toHaveLength(20);
    expect(new Set(outcomes.map((outcome) => outcome.key)).size).toBe(20);
    expect(outcomes.every((outcome) => outcome.firstBall !== outcome.secondBall)).toBe(true);
    expect(outcomes.filter((outcome) => outcome.firstColor === 'red')).toHaveLength(12);
    expect(outcomes.filter((outcome) => outcome.firstColor === 'blue')).toHaveLength(8);
  });

  it('给定第一球为红时，将 20 项缩小为 12 项，6 项成功，条件概率为 1/2', () => {
    const result = conditionalUrnProbability('red');
    expect(result).toMatchObject({
      givenFirstColor: 'red',
      totalOutcomeCount: 20,
      conditionOutcomeCount: 12,
      successCount: 6,
      conditionProbability: '12/20 = 3/5',
      intersectionProbability: '6/20 = 3/10',
      conditionalProbability: '6/12 = 1/2',
      conditionalValue: 0.5,
    });
    expect(result.conditionedOutcomes.every((outcome) => outcome.firstColor === 'red')).toBe(true);
    expect(result.successfulOutcomes.every((outcome) => outcome.secondColor === 'blue')).toBe(true);
  });

  it('给定第一球为蓝时，重算缩小后的样本空间，条件概率为 1/4', () => {
    const result = conditionalUrnProbability('blue');
    expect(result).toMatchObject({
      givenFirstColor: 'blue',
      totalOutcomeCount: 20,
      conditionOutcomeCount: 8,
      successCount: 2,
      conditionProbability: '8/20 = 2/5',
      intersectionProbability: '2/20 = 1/10',
      conditionalProbability: '2/8 = 1/4',
      conditionalValue: 0.25,
    });
    expect(result.conditionedOutcomes.every((outcome) => outcome.firstColor === 'blue')).toBe(true);
    expect(result.successfulOutcomes.every((outcome) => outcome.secondColor === 'blue')).toBe(true);
  });
});
