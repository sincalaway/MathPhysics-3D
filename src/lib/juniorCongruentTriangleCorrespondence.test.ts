import { describe, expect, it } from 'vitest';
import { computeJuniorCongruentTriangleCorrespondence } from './juniorCongruentTriangleCorrespondence';

describe('computeJuniorCongruentTriangleCorrespondence', () => {
  it('按给定顶点顺序建立 ABC 与 DEF 的对应关系', () => {
    const state = computeJuniorCongruentTriangleCorrespondence('ABC', 'DEF');

    expect(state.vertices).toEqual([
      { first: 'A', second: 'D' },
      { first: 'B', second: 'E' },
      { first: 'C', second: 'F' },
    ]);
    expect(state.sides).toEqual([
      { first: 'AB', second: 'DE' },
      { first: 'BC', second: 'EF' },
      { first: 'AC', second: 'DF' },
    ]);
    expect(state.angles).toEqual([
      { first: '∠A', second: '∠D' },
      { first: '∠B', second: '∠E' },
      { first: '∠C', second: '∠F' },
    ]);
  });

  it('对非 ABC/DEF 的顺序仍按位置对应', () => {
    const state = computeJuniorCongruentTriangleCorrespondence('XYZ', 'LMN');

    expect(state.vertices).toEqual([
      { first: 'X', second: 'L' },
      { first: 'Y', second: 'M' },
      { first: 'Z', second: 'N' },
    ]);
    expect(state.sides).toEqual([
      { first: 'XY', second: 'LM' },
      { first: 'YZ', second: 'MN' },
      { first: 'XZ', second: 'LN' },
    ]);
    expect(state.angles).toEqual([
      { first: '∠X', second: '∠L' },
      { first: '∠Y', second: '∠M' },
      { first: '∠Z', second: '∠N' },
    ]);
  });

  it('精确保留三组各三个对应对', () => {
    const state = computeJuniorCongruentTriangleCorrespondence('PQR', 'STU');

    expect(state.vertices.map(({ first, second }) => `${first}↔${second}`)).toEqual(['P↔S', 'Q↔T', 'R↔U']);
    expect(state.sides.map(({ first, second }) => `${first}↔${second}`)).toEqual(['PQ↔ST', 'QR↔TU', 'PR↔SU']);
    expect(state.angles.map(({ first, second }) => `${first}↔${second}`)).toEqual(['∠P↔∠S', '∠Q↔∠T', '∠R↔∠U']);
  });

  it('拒绝不是三个不同大写英文字母的输入', () => {
    const invalidInputs: unknown[] = [
      '',
      'A',
      'AB',
      'ABCD',
      'AbC',
      'abC',
      'A1C',
      'A C',
      'AAB',
      'AAA',
      'ＡBC',
      null,
      undefined,
      123,
    ];

    for (const invalid of invalidInputs) {
      expect(() => computeJuniorCongruentTriangleCorrespondence(invalid as string, 'DEF')).toThrow(RangeError);
      expect(() => computeJuniorCongruentTriangleCorrespondence('ABC', invalid as string)).toThrow(RangeError);
    }
  });
});
