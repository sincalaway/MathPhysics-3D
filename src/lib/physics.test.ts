import { describe, expect, it } from 'vitest';
import { archimedesBuoyancyState, cuboidVolume, densityGramsPerCubicCentimeter, linearValue, liquidPressureState, ohmicCurrent, reflectionAngle, uniformDistance } from './physics';

describe('阶段一数值模型', () => {
  it('计算长方体体积，且正方体是三条棱相等的特例', () => {
    expect(cuboidVolume(4, 3, 2)).toBe(24);
    expect(cuboidVolume(3, 3, 3)).toBe(27);
    expect(cuboidVolume(6, 2, 1.5)).toBe(18);
    expect(cuboidVolume(0, 3, 2)).toBe(0);
    expect(() => cuboidVolume(-1, 2, 3)).toThrow(RangeError);
    expect(() => cuboidVolume(Number.NaN, 2, 3)).toThrow(RangeError);
  });

  it('计算一次函数值', () => {
    expect(linearValue(2, 1, 3)).toBe(7);
    expect(linearValue(0, -2, 10)).toBe(-2);
    expect(() => linearValue(1, Number.POSITIVE_INFINITY, 2)).toThrow(RangeError);
  });

  it('计算匀速运动路程，拒绝负速度或负时间', () => {
    expect(uniformDistance(6, 6)).toBe(36);
    expect(uniformDistance(0, 6)).toBe(0);
    expect(() => uniformDistance(-1, 2)).toThrow(RangeError);
    expect(() => uniformDistance(1, -2)).toThrow(RangeError);
  });

  it('按质量除以体积计算密度，并拒绝零体积或非法质量', () => {
    expect(densityGramsPerCubicCentimeter(270, 100)).toBe(2.7);
    expect(densityGramsPerCubicCentimeter(0, 10)).toBe(0);
    expect(() => densityGramsPerCubicCentimeter(1, 0)).toThrow(RangeError);
    expect(() => densityGramsPerCubicCentimeter(-1, 10)).toThrow(RangeError);
    expect(() => densityGramsPerCubicCentimeter(1, Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });

  it('按阿基米德原理计算排液质量与浮力，并把升换算为立方米', () => {
    const freshwater = archimedesBuoyancyState(1000, 2);
    expect(freshwater.displacedVolumeM3).toBe(0.002);
    expect(freshwater.displacedFluidMassKg).toBe(2);
    expect(freshwater.displacedFluidWeightN).toBeCloseTo(19.6);
    expect(freshwater.buoyantForceN).toBeCloseTo(19.6);
    expect(archimedesBuoyancyState(800, 2.5).buoyantForceN).toBeCloseTo(19.6);
    expect(archimedesBuoyancyState(1000, 0).buoyantForceN).toBe(0);
    expect(() => archimedesBuoyancyState(0, 1)).toThrow(RangeError);
    expect(() => archimedesBuoyancyState(1000, -1)).toThrow(RangeError);
    expect(() => archimedesBuoyancyState(1000, 1, 0)).toThrow(RangeError);
    expect(() => archimedesBuoyancyState(Number.NaN, 1)).toThrow(RangeError);
  });

  it('按液柱关系计算相对自由液面的压强增量并校验边界', () => {
    expect(liquidPressureState(1000, 5).pressurePa).toBe(49000);
    expect(liquidPressureState(800, 5).pressurePa).toBeCloseTo(39200, 8);
    expect(liquidPressureState(1200, 2).pressurePa).toBeCloseTo(23520, 8);
    expect(liquidPressureState(1000, 0).pressurePa).toBe(0);
    expect(liquidPressureState(1000, 5, 10).pressurePa).toBe(50000);
    expect(() => liquidPressureState(0, 5)).toThrow(RangeError);
    expect(() => liquidPressureState(1000, -1)).toThrow(RangeError);
    expect(() => liquidPressureState(1000, 5, 0)).toThrow(RangeError);
    expect(() => liquidPressureState(Number.NaN, 5)).toThrow(RangeError);
    expect(() => liquidPressureState(1000, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => liquidPressureState(Number.MAX_VALUE, Number.MAX_VALUE)).toThrow(RangeError);
  });

  it('平面镜反射角等于相对法线测量的入射角，并限制有效角度', () => {
    expect(reflectionAngle(0)).toBe(0);
    expect(reflectionAngle(45)).toBe(45);
    expect(reflectionAngle(90)).toBe(90);
    expect(() => reflectionAngle(-1)).toThrow(RangeError);
    expect(() => reflectionAngle(91)).toThrow(RangeError);
  });

  it('用欧姆定律 I=U/R 计算电流并拒绝零电阻', () => {
    expect(ohmicCurrent(6, 20)).toBe(0.3);
    expect(ohmicCurrent(0, 20)).toBe(0);
    expect(() => ohmicCurrent(-1, 20)).toThrow(RangeError);
    expect(() => ohmicCurrent(6, 0)).toThrow(RangeError);
    expect(() => ohmicCurrent(Number.NaN, 20)).toThrow(RangeError);
  });
});
