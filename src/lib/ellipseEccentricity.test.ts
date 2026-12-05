import { describe, expect, it } from 'vitest';
import { ellipseEccentricityModel } from './ellipseEccentricity';

describe('ellipseEccentricityModel', () => {
  it('从标准椭圆半轴比推出焦距和离心率', () => {
    expect(ellipseEccentricityModel(5, 0.6)).toMatchObject({
      majorAxis: 5,
      minorAxis: 3,
      axisRatio: 0.6,
      focalDistance: 4,
      eccentricity: 0.8,
    });
  });

  it('圆的两个焦点重合，离心率为零', () => {
    expect(ellipseEccentricityModel(5, 1)).toMatchObject({
      minorAxis: 5,
      focalDistance: 0,
      eccentricity: 0,
    });
  });

  it('合法非退化椭圆满足 0≤e<1，短半轴比越小离心率越大', () => {
    const round = ellipseEccentricityModel(5, 0.8);
    const narrow = ellipseEccentricityModel(5, 0.2);
    expect(round.eccentricity).toBeCloseTo(0.6, 12);
    expect(narrow.eccentricity).toBeCloseTo(Math.sqrt(0.96), 12);
    expect(narrow.eccentricity).toBeGreaterThan(round.eccentricity);
    expect(narrow.eccentricity).toBeLessThan(1);
  });

  it('相同 b/a 下按比例缩放椭圆不会改变离心率', () => {
    const small = ellipseEccentricityModel(3, 0.6);
    const large = ellipseEccentricityModel(10, 0.6);
    expect(small.eccentricity).toBeCloseTo(large.eccentricity, 12);
    expect(small.focalDistance / small.majorAxis).toBeCloseTo(large.focalDistance / large.majorAxis, 12);
  });

  it('拒绝非正或非有限半长轴以及退化/非法短半轴比', () => {
    for (const major of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => ellipseEccentricityModel(major, 0.6)).toThrow(RangeError);
    }
    for (const ratio of [0, -0.1, 1.01, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => ellipseEccentricityModel(5, ratio)).toThrow(RangeError);
    }
  });
});
