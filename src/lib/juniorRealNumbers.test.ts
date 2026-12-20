import { describe, expect, it } from 'vitest';
import {
  classifySquareRoot,
  formatRootApproximation,
  formatSquareRoot,
  normalizeRadicand,
} from './juniorRealNumbers';

describe('初中实数根号示例模型', () => {
  it('把非完全平方数的平方根分类为无理数，并给出严格夹逼整数', () => {
    const root = classifySquareRoot(2);
    expect(root).toMatchObject({ kind: 'irrational', exactValue: null, lowerInteger: 1, upperInteger: 2 });
    expect(formatSquareRoot(root)).toBe('√2 ≈ 1.414');
  });

  it('把完全平方数的平方根分类为有理数并给出精确值', () => {
    expect(classifySquareRoot(4)).toMatchObject({ kind: 'rational', exactValue: 2, lowerInteger: 2, upperInteger: 2 });
    expect(formatSquareRoot(classifySquareRoot(9))).toBe('√9 = 3');
  });

  it('对范围内非完全平方数给出正确上下界', () => {
    expect(classifySquareRoot(10)).toMatchObject({ kind: 'irrational', lowerInteger: 3, upperInteger: 4 });
  });

  it('把交互参数吸附到 2 至 10 的整数范围，异常值回退到默认示例', () => {
    expect(normalizeRadicand(4.6)).toBe(5);
    expect(normalizeRadicand(-8)).toBe(2);
    expect(normalizeRadicand(99)).toBe(10);
    expect(normalizeRadicand(Number.NaN)).toBe(2);
    expect(normalizeRadicand(undefined)).toBe(2);
  });

  it('近似读数最多保留三位小数且不留下无意义尾零', () => {
    expect(formatRootApproximation(Math.sqrt(2))).toBe('1.414');
    expect(formatRootApproximation(1.5)).toBe('1.5');
  });

  it('拒绝负数与非整数根号输入，避免误把未定义示例画成实数', () => {
    expect(() => classifySquareRoot(-1)).toThrow(RangeError);
    expect(() => classifySquareRoot(2.5)).toThrow(RangeError);
  });
});
