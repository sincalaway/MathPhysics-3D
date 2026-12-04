import { describe, expect, it } from 'vitest';
import { archimedesBuoyancyState, cuboidVolume, densityGramsPerCubicCentimeter, leverBalanceState, linearValue, liquidPressureState, ohmicCurrent, perfectlyInelasticCollisionState, reflectionAngle, uniformDistance } from './physics';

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


describe('杠杆平衡条件数值模型', () => {
  it('按支点到竖直作用线的力臂计算两侧力矩，并判断平衡', () => {
    expect(leverBalanceState(20, 1.5, 30, 1)).toEqual({
      leftTorqueNm: 30,
      rightTorqueNm: 30,
      netTorqueNm: 0,
      pivotReactionN: 50,
      isBalanced: true,
    });
  });

  it('净力矩保留符号：左侧力矩为逆时针正，右侧为顺时针负', () => {
    const leftDominant = leverBalanceState(15, 2, 30, 0.5);
    expect(leftDominant.leftTorqueNm).toBe(30);
    expect(leftDominant.rightTorqueNm).toBe(15);
    expect(leftDominant.netTorqueNm).toBe(15);
    expect(leftDominant.isBalanced).toBe(false);

    const rightDominant = leverBalanceState(10, 0.5, 20, 1.5);
    expect(rightDominant.netTorqueNm).toBe(-25);
    expect(rightDominant.isBalanced).toBe(false);
  });

  it('接受零力但要求正力臂，并拒绝非法或溢出输入', () => {
    expect(leverBalanceState(0, 1, 0, 2)).toMatchObject({ netTorqueNm: 0, isBalanced: true, pivotReactionN: 0 });
    expect(leverBalanceState(0, 1, 10, 2)).toMatchObject({ netTorqueNm: -20, isBalanced: false });
    expect(() => leverBalanceState(-1, 1, 2, 1)).toThrow(RangeError);
    expect(() => leverBalanceState(1, 0, 2, 1)).toThrow(RangeError);
    expect(() => leverBalanceState(Number.NaN, 1, 2, 1)).toThrow(RangeError);
    expect(() => leverBalanceState(Number.MAX_VALUE, 2, 1, 1)).toThrow(RangeError);
  });
});

describe('完全非弹性碰撞数值模型', () => {
  it('计算共同速度以及两物体带符号动量变化和总变化', () => {
    const state = perfectlyInelasticCollisionState(2, 3, 6, 1);

    expect(state.finalVelocity).toBe(3);
    expect(state.momentumChange1).toBe(-6);
    expect(state.momentumChange2).toBe(6);
    expect(state.momentumChangeTotal).toBe(0);
    expect(state.totalMomentumAfter).toBeCloseTo(state.totalMomentumBefore, 12);
    expect(state.momentumChangeTotal).toBeCloseTo(state.totalMomentumAfter - state.totalMomentumBefore, 12);
    expect(state.reducedMassKg).toBeCloseTo(1.2, 12);
    expect(state.relativeVelocityDifferenceMPerS).toBe(5);
    expect(state.kineticEnergyLoss).toBe(15);
    expect(state.kineticEnergyLoss).toBeCloseTo(state.initialKineticEnergy - state.finalKineticEnergy, 12);
  });

  it('覆盖相向运动后静止、同速零变化和反向符号', () => {
    const opposing = perfectlyInelasticCollisionState(2, 2, 4, -4);
    expect(opposing.finalVelocity).toBe(0);
    expect(opposing.momentumChange1).toBe(-8);
    expect(opposing.momentumChange2).toBe(8);
    expect(opposing.momentumChangeTotal).toBe(0);

    const sameSpeed = perfectlyInelasticCollisionState(2, 3, -2, -2);
    expect(sameSpeed.finalVelocity).toBe(-2);
    expect(sameSpeed.momentumChange1).toBe(0);
    expect(sameSpeed.momentumChange2).toBe(0);
    expect(sameSpeed.momentumChangeTotal).toBe(0);
    expect(sameSpeed.relativeVelocityDifferenceMPerS).toBe(0);
    expect(sameSpeed.kineticEnergyLoss).toBe(0);

    const reversed = perfectlyInelasticCollisionState(2, 2, -4, 4);
    expect(reversed.finalVelocity).toBe(0);
    expect(reversed.momentumChange1).toBe(8);
    expect(reversed.momentumChange2).toBe(-8);
    expect(reversed.momentumChangeTotal).toBe(0);
  });

  it('正质量下动能损失非负，且同速时初末平动动能相等', () => {
    for (const [mass1, mass2, velocity1, velocity2] of [
      [1, 4, 6, 0],
      [2, 3, 6, 1],
      [2, 2, 4, -4],
      [0.5, 5, -8, 2],
    ]) {
      const state = perfectlyInelasticCollisionState(mass1, mass2, velocity1, velocity2);
      expect(state.kineticEnergyLoss).toBeGreaterThanOrEqual(0);
      expect(state.kineticEnergyLoss).toBeCloseTo(state.initialKineticEnergy - state.finalKineticEnergy, 10);
    }

    const equalVelocity = perfectlyInelasticCollisionState(2, 3, 2, 2);
    expect(equalVelocity.kineticEnergyLoss).toBe(0);
    expect(equalVelocity.initialKineticEnergy).toBe(equalVelocity.finalKineticEnergy);
  });

  it('拒绝非有限输入或溢出的动量变化结果', () => {
    expect(() => perfectlyInelasticCollisionState(0, 1, 1, 0)).toThrow(RangeError);
    expect(() => perfectlyInelasticCollisionState(1, 1, Number.NaN, 0)).toThrow(RangeError);
    expect(() => perfectlyInelasticCollisionState(Number.MAX_VALUE, Number.MAX_VALUE, 1, 0)).toThrow(RangeError);
    expect(() => perfectlyInelasticCollisionState(1, 1, Number.MAX_VALUE, -Number.MAX_VALUE)).toThrow(RangeError);
  });
});
