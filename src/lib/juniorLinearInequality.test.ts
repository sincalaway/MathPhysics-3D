import { describe, expect, it } from 'vitest';
import {
  computeJuniorLinearInequality,
  getJuniorLinearInequalityStep,
  JUNIOR_LINEAR_INEQUALITY_RELATIONS,
  type JuniorLinearInequalityRelation,
} from './juniorLinearInequality';

describe('computeJuniorLinearInequality', () => {
  it('默认负系数例正确反转不等号，并给出向右空心射线', () => {
    const state = computeJuniorLinearInequality(-2, 2, 6, '<');
    expect(state).toMatchObject({
      originalExpression: '−2x + 2 < 6',
      afterSubtractExpression: '−2x < 4',
      solutionExpression: 'x > −2',
      numerator: -2,
      denominator: 1,
      boundary: -2,
      boundaryLabel: '−2',
      finalRelation: '>',
      reversed: true,
      direction: 'right',
      endpoint: 'open',
      endpointIncluded: false,
    });
  });

  it('正系数保持关系方向，严格不等式使用空心端点', () => {
    const state = computeJuniorLinearInequality(2, 2, 6, '<');
    expect(state).toMatchObject({ finalRelation: '<', solutionExpression: 'x < 2', boundary: 2, direction: 'left', endpoint: 'open', reversed: false });
  });

  it('四种关系符在正系数时保持、负系数时逐一反转', () => {
    const expectedPositive: Record<JuniorLinearInequalityRelation, JuniorLinearInequalityRelation> = {
      '<': '<',
      '≤': '≤',
      '>': '>',
      '≥': '≥',
    };
    const expectedNegative: Record<JuniorLinearInequalityRelation, JuniorLinearInequalityRelation> = {
      '<': '>',
      '≤': '≥',
      '>': '<',
      '≥': '≤',
    };

    for (const relation of JUNIOR_LINEAR_INEQUALITY_RELATIONS) {
      expect(computeJuniorLinearInequality(3, 1, 7, relation).finalRelation).toBe(expectedPositive[relation]);
      expect(computeJuniorLinearInequality(-3, 1, 7, relation).finalRelation).toBe(expectedNegative[relation]);
    }
  });

  it('非严格关系保留实心端点，方向由化简后的关系决定', () => {
    expect(computeJuniorLinearInequality(2, 0, 4, '≤')).toMatchObject({ finalRelation: '≤', endpoint: 'closed', endpointIncluded: true, direction: 'left' });
    expect(computeJuniorLinearInequality(-2, 0, 4, '≤')).toMatchObject({ finalRelation: '≥', endpoint: 'closed', endpointIncluded: true, direction: 'right' });
    expect(computeJuniorLinearInequality(-2, 0, 4, '≥')).toMatchObject({ finalRelation: '≤', endpoint: 'closed', endpointIncluded: true, direction: 'left' });
  });

  it('约分有理数端点并统一使用正分母', () => {
    expect(computeJuniorLinearInequality(4, 0, 6, '<').solutionExpression).toBe('x < 3/2');
    expect(computeJuniorLinearInequality(-4, 0, 6, '<')).toMatchObject({
      numerator: -3,
      denominator: 2,
      boundary: -1.5,
      boundaryLabel: '−3/2',
      solutionExpression: 'x > −3/2',
    });
    expect(computeJuniorLinearInequality(3, 3, 3, '≥')).toMatchObject({ boundary: 0, numerator: 0, denominator: 1, solutionExpression: 'x ≥ 0' });
  });

  it('拒绝零系数、非整数/非有限输入、越界整数与无效关系符', () => {
    expect(() => computeJuniorLinearInequality(0, 1, 2, '<')).toThrow(/不能为 0/);
    expect(() => computeJuniorLinearInequality(1.5, 1, 2, '<')).toThrow(RangeError);
    expect(() => computeJuniorLinearInequality(Number.NaN, 1, 2, '<')).toThrow(RangeError);
    expect(() => computeJuniorLinearInequality(1, Number.POSITIVE_INFINITY, 2, '<')).toThrow(RangeError);
    expect(() => computeJuniorLinearInequality(Number.MAX_SAFE_INTEGER + 1, 1, 2, '<')).toThrow(RangeError);
    expect(() => computeJuniorLinearInequality(1, Number.MAX_SAFE_INTEGER, -Number.MAX_SAFE_INTEGER, '<')).toThrow(/安全整数范围/);
    expect(() => computeJuniorLinearInequality(1, 1, 2, '≠' as JuniorLinearInequalityRelation)).toThrow(/不等号必须/);
  });
});

describe('getJuniorLinearInequalityStep', () => {
  it.each([
    [-1, 0, '原不等式'],
    [0, 0, '原不等式'],
    [0.249, 0, '原不等式'],
    [0.25, 1, '两边同减常数项'],
    [0.5, 2, '两边同除系数'],
    [0.75, 3, '数轴表示解集'],
    [1, 3, '数轴表示解集'],
    [2, 3, '数轴表示解集'],
  ])('进度 %s 映射到第 %s 步', (progress, index, title) => {
    expect(getJuniorLinearInequalityStep(progress)).toMatchObject({ index, title });
  });

  it('非有限进度回退到起点', () => {
    expect(getJuniorLinearInequalityStep(Number.NaN)).toMatchObject({ index: 0, title: '原不等式', progress: 0 });
    expect(getJuniorLinearInequalityStep(Number.POSITIVE_INFINITY)).toMatchObject({ index: 0, title: '原不等式', progress: 0 });
  });
});
