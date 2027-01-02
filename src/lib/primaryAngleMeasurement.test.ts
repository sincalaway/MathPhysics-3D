import { describe, expect, it } from 'vitest';
import {
  getPrimaryAngleArcPath,
  getPrimaryAnglePoint,
  normalizePrimaryAngleDegrees,
  PRIMARY_ANGLE_DEFAULT_DEGREES,
} from './primaryAngleMeasurement';

describe('小学量角器角度模型', () => {
  it('只接受 0°–180° 范围内的整度数，并为无效值使用安全默认值', () => {
    expect(normalizePrimaryAngleDegrees(0)).toBe(0);
    expect(normalizePrimaryAngleDegrees(75)).toBe(75);
    expect(normalizePrimaryAngleDegrees(180)).toBe(180);
    expect(normalizePrimaryAngleDegrees(-1)).toBe(PRIMARY_ANGLE_DEFAULT_DEGREES);
    expect(normalizePrimaryAngleDegrees(181)).toBe(PRIMARY_ANGLE_DEFAULT_DEGREES);
    expect(normalizePrimaryAngleDegrees(12.5)).toBe(PRIMARY_ANGLE_DEFAULT_DEGREES);
    expect(normalizePrimaryAngleDegrees(Number.NaN)).toBe(PRIMARY_ANGLE_DEFAULT_DEGREES);
    expect(normalizePrimaryAngleDegrees(181, 181)).toBe(PRIMARY_ANGLE_DEFAULT_DEGREES);
  });

  it('把 0°、90°、180°射线放在半圆刻度对应的方向', () => {
    const center = { x: 100, y: 200 };
    expect(getPrimaryAnglePoint(0, 50, center)).toEqual({ x: 150, y: 200 });
    const rightAngle = getPrimaryAnglePoint(90, 50, center);
    expect(rightAngle.x).toBeCloseTo(100, 10);
    expect(rightAngle.y).toBeCloseTo(150, 10);
    const straightAngle = getPrimaryAnglePoint(180, 50, center);
    expect(straightAngle.x).toBeCloseTo(50, 10);
    expect(straightAngle.y).toBeCloseTo(200, 10);
    expect(getPrimaryAnglePoint(37.5, 50, center).y).toBeLessThan(center.y);
  });

  it('为 0°返回空弧，为其他整度角生成位于上半平面的平滑路径', () => {
    const center = { x: 100, y: 200 };
    expect(getPrimaryAngleArcPath(0, 50, center)).toBe('');
    const rightAnglePath = getPrimaryAngleArcPath(90, 50, center);
    expect(rightAnglePath.startsWith('M 150.00 200.00 L ')).toBe(true);
    expect(rightAnglePath.endsWith('L 100.00 150.00')).toBe(true);
    expect(getPrimaryAngleArcPath(180, 50, center).endsWith('L 50.00 200.00')).toBe(true);
    expect(getPrimaryAngleArcPath(60, 0, center)).toBe('');
  });
});
