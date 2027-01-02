import { describe, expect, it } from 'vitest';
import {
  classifyPrimaryAngleSumRelation,
  getPrimaryAngleRelationPair,
  normalizePrimaryAngleRelationDegrees,
  normalizePrimaryAngleRelationDemoDegrees,
} from './primaryAngleComplementarySupplementary';

describe('primary angle complementary and supplementary relations', () => {
  it('keeps whole-angle inputs in the positive 1°–179° range and falls back safely', () => {
    expect(normalizePrimaryAngleRelationDegrees(1)).toBe(1);
    expect(normalizePrimaryAngleRelationDegrees(179)).toBe(179);
    expect(normalizePrimaryAngleRelationDegrees(0)).toBe(30);
    expect(normalizePrimaryAngleRelationDegrees(180)).toBe(30);
    expect(normalizePrimaryAngleRelationDegrees(45.5)).toBe(30);
    expect(normalizePrimaryAngleRelationDegrees(Number.NaN)).toBe(30);
    expect(normalizePrimaryAngleRelationDegrees(Number.POSITIVE_INFINITY)).toBe(30);
    expect(normalizePrimaryAngleRelationDegrees(0, 60)).toBe(60);
    expect(normalizePrimaryAngleRelationDegrees(0, 180)).toBe(30);
  });

  it('limits the shared demonstration angle to 1°–89° so both displayed pairs stay positive', () => {
    expect(normalizePrimaryAngleRelationDemoDegrees(1)).toBe(1);
    expect(normalizePrimaryAngleRelationDemoDegrees(89)).toBe(89);
    expect(normalizePrimaryAngleRelationDemoDegrees(0)).toBe(30);
    expect(normalizePrimaryAngleRelationDemoDegrees(90)).toBe(30);
    expect(normalizePrimaryAngleRelationDemoDegrees(1.5)).toBe(30);
  });

  it('finds complementary angles by subtracting the known angle from 90°', () => {
    expect(getPrimaryAngleRelationPair(30, 'complementary')).toEqual({
      relation: 'complementary', label: '互余', targetSumDegrees: 90,
      knownAngleDegrees: 30, otherAngleDegrees: 60, isValid: true,
    });
    expect(getPrimaryAngleRelationPair(45, 'complementary').otherAngleDegrees).toBe(45);
    expect(getPrimaryAngleRelationPair(89, 'complementary').otherAngleDegrees).toBe(1);
  });

  it('does not treat a zero-degree remainder as a positive complementary angle', () => {
    expect(getPrimaryAngleRelationPair(90, 'complementary')).toMatchObject({
      targetSumDegrees: 90, knownAngleDegrees: 90, otherAngleDegrees: null, isValid: false,
    });
    expect(getPrimaryAngleRelationPair(179, 'complementary').isValid).toBe(false);
  });

  it('finds supplementary angles by subtracting the known angle from 180°', () => {
    expect(getPrimaryAngleRelationPair(30, 'supplementary')).toEqual({
      relation: 'supplementary', label: '互补', targetSumDegrees: 180,
      knownAngleDegrees: 30, otherAngleDegrees: 150, isValid: true,
    });
    expect(getPrimaryAngleRelationPair(90, 'supplementary').otherAngleDegrees).toBe(90);
    expect(getPrimaryAngleRelationPair(179, 'supplementary').otherAngleDegrees).toBe(1);
  });

  it('identifies the relation from the sum of two positive whole-degree angles only', () => {
    expect(classifyPrimaryAngleSumRelation(30, 60)).toBe('complementary');
    expect(classifyPrimaryAngleSumRelation(45, 45)).toBe('complementary');
    expect(classifyPrimaryAngleSumRelation(30, 150)).toBe('supplementary');
    expect(classifyPrimaryAngleSumRelation(90, 90)).toBe('supplementary');
    expect(classifyPrimaryAngleSumRelation(30, 149)).toBe('neither');
    expect(classifyPrimaryAngleSumRelation(0, 90)).toBe('neither');
    expect(classifyPrimaryAngleSumRelation(30.5, 59.5)).toBe('neither');
    expect(classifyPrimaryAngleSumRelation(180, 0)).toBe('neither');
  });
});
