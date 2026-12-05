import { describe, expect, it } from 'vitest';
import { hyperbolaAxisRatioFromEccentricity, hyperbolaEccentricityModel } from './hyperbolaEccentricity';

describe('双曲线离心率与半轴比关系', () => {
  it('由 3-4-5 半轴三角形得到 b/a=4/3、c=5、e=5/3', () => {
    const model = hyperbolaEccentricityModel(3, 4 / 3);
    expect(model).toMatchObject({
      transverseSemiAxis: 3,
      conjugateSemiAxis: 4,
      axisRatio: 4 / 3,
      focalDistance: 5,
    });
    expect(model.eccentricity).toBeCloseTo(5 / 3, 12);
  });

  it('合法双曲线恒有 e>1，且 b/a 越大 e 越大', () => {
    const ratios = [0.25, 0.5, 1, 1.5, 2];
    const models = ratios.map((ratio) => hyperbolaEccentricityModel(3, ratio));
    models.forEach((model, index) => {
      expect(model.eccentricity).toBeCloseTo(Math.sqrt(1 + ratios[index] ** 2), 12);
      expect(model.eccentricity).toBeGreaterThan(1);
      if (index > 0) expect(model.eccentricity).toBeGreaterThan(models[index - 1].eccentricity);
    });
  });

  it('整体缩放半轴不改变 e，且 e 可反求唯一正轴比', () => {
    const small = hyperbolaEccentricityModel(3, Math.sqrt(3));
    const large = hyperbolaEccentricityModel(10, Math.sqrt(3));
    expect(small.eccentricity).toBeCloseTo(2, 12);
    expect(large.eccentricity).toBeCloseTo(small.eccentricity, 12);
    expect(large.focalDistance / large.transverseSemiAxis).toBeCloseTo(2, 12);
    expect(hyperbolaAxisRatioFromEccentricity(2)).toBeCloseTo(Math.sqrt(3), 12);
    expect(hyperbolaEccentricityModel(4, hyperbolaAxisRatioFromEccentricity(5 / 3)).eccentricity).toBeCloseTo(5 / 3, 12);
  });

  it('拒绝非正/非有限半实轴、轴比和不大于 1 的离心率', () => {
    for (const axis of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => hyperbolaEccentricityModel(axis, 1)).toThrow(RangeError);
    }
    for (const ratio of [0, -0.1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => hyperbolaEccentricityModel(3, ratio)).toThrow(RangeError);
    }
    for (const eccentricity of [0, 1, 0.999, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => hyperbolaAxisRatioFromEccentricity(eccentricity)).toThrow(RangeError);
    }
  });

  it('拒绝有限输入导致的不可表示半轴或焦距', () => {
    expect(() => hyperbolaEccentricityModel(Number.MAX_VALUE, 2)).toThrow(RangeError);
    expect(() => hyperbolaEccentricityModel(3, Number.MAX_VALUE)).toThrow(RangeError);
  });
});
