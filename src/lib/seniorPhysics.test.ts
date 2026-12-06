import { describe, expect, it } from 'vitest';
import { horizontalProjectileState, mechanicalEnergyDropState, newtonSecondLawState, perfectlyInelasticCollisionState, uniformCircularMotionState, uniformElectricFieldState } from './physics';

describe('阶段六高中物理数值模型', () => {
  it('平抛模型使用共同时间并保留竖直向上的正方向约定', () => {
    const atOneSecond = horizontalProjectileState(19.6, 10, 1);
    expect(atOneSecond.flightTime).toBeCloseTo(2, 12);
    expect(atOneSecond.range).toBeCloseTo(20, 12);
    expect(atOneSecond.x).toBeCloseTo(10, 12);
    expect(atOneSecond.y).toBeCloseTo(14.7, 12);
    expect(atOneSecond.verticalVelocity).toBeCloseTo(-9.8, 12);
    const atImpact = horizontalProjectileState(19.6, 10, 2);
    expect(atImpact.y).toBe(0);
    expect(atImpact.x).toBeCloseTo(20, 12);
    expect(horizontalProjectileState(4.9, 0, 1).range).toBe(0);
    expect(() => horizontalProjectileState(19.6, 10, 2.01)).toThrow(RangeError);
    expect(() => horizontalProjectileState(0, 10, 0)).toThrow(RangeError);
    expect(() => horizontalProjectileState(10, -1, 0)).toThrow(RangeError);
    expect(() => horizontalProjectileState(10, 1, Number.NaN)).toThrow(RangeError);
  });

  it('牛顿第二定律处理正负合力、零合力、静止起始与 SI 计算', () => {
    expect(newtonSecondLawState(2, 10, 3)).toEqual({ acceleration: 5, velocity: 15, displacement: 22.5 });
    expect(newtonSecondLawState(2, -10, 3)).toEqual({ acceleration: -5, velocity: -15, displacement: -22.5 });
    expect(newtonSecondLawState(4, 0, 5)).toEqual({ acceleration: 0, velocity: 0, displacement: 0 });
    expect(newtonSecondLawState(4, 12, 0)).toEqual({ acceleration: 3, velocity: 0, displacement: 0 });
    expect(() => newtonSecondLawState(0, 10, 1)).toThrow(RangeError);
    expect(() => newtonSecondLawState(2, 10, -1)).toThrow(RangeError);
    expect(() => newtonSecondLawState(2, Number.POSITIVE_INFINITY, 1)).toThrow(RangeError);
  });

  it('机械能模型在整个下落进度内守恒并将速度方向标为向下', () => {
    const quarterDrop = mechanicalEnergyDropState(2, 10, 0.25);
    expect(quarterDrop.height).toBeCloseTo(7.5, 12);
    expect(quarterDrop.potentialEnergy).toBeCloseTo(147, 12);
    expect(quarterDrop.kineticEnergy).toBeCloseTo(49, 12);
    expect(quarterDrop.speed).toBeCloseTo(7, 12);
    expect(quarterDrop.verticalVelocity).toBeCloseTo(-7, 12);
    expect(quarterDrop.potentialEnergy + quarterDrop.kineticEnergy).toBeCloseTo(quarterDrop.totalEnergy, 12);
    const released = mechanicalEnergyDropState(2, 10, 0);
    expect(released.kineticEnergy).toBe(0);
    expect(released.verticalVelocity).toBe(0);
    const atGround = mechanicalEnergyDropState(2, 10, 1);
    expect(atGround.height).toBe(0);
    expect(atGround.potentialEnergy).toBe(0);
    expect(atGround.kineticEnergy).toBeCloseTo(atGround.totalEnergy, 12);
    expect(atGround.verticalVelocity).toBeCloseTo(-Math.sqrt(196), 12);
    expect(() => mechanicalEnergyDropState(0, 10, 0.5)).toThrow(RangeError);
    expect(() => mechanicalEnergyDropState(2, 10, -0.01)).toThrow(RangeError);
    expect(() => mechanicalEnergyDropState(2, 10, 1.01)).toThrow(RangeError);
    expect(() => mechanicalEnergyDropState(2, 0, 0.5)).toThrow(RangeError);
  });

  it('完全非弹性碰撞保留带符号动量，并单独计算动能损失', () => {
    const collision = perfectlyInelasticCollisionState(2, 3, 6, 1);
    expect(collision.momentum1Before).toBe(12);
    expect(collision.momentum2Before).toBe(3);
    expect(collision.totalMomentumBefore).toBe(15);
    expect(collision.finalVelocity).toBe(3);
    expect(collision.totalMomentumAfter).toBe(15);
    expect(collision.initialKineticEnergy).toBe(37.5);
    expect(collision.finalKineticEnergy).toBe(22.5);
    expect(collision.kineticEnergyLoss).toBe(15);

    const headOn = perfectlyInelasticCollisionState(1, 1, 3, -1);
    expect(headOn.totalMomentumBefore).toBe(2);
    expect(headOn.finalVelocity).toBe(1);
    expect(headOn.kineticEnergyLoss).toBe(4);
    const equalVelocities = perfectlyInelasticCollisionState(2, 5, 2, 2);
    expect(equalVelocities.finalVelocity).toBe(2);
    expect(equalVelocities.kineticEnergyLoss).toBe(0);
    expect(() => perfectlyInelasticCollisionState(0, 1, 2, 0)).toThrow(RangeError);
    expect(() => perfectlyInelasticCollisionState(1, 1, Number.POSITIVE_INFINITY, 0)).toThrow(RangeError);
    expect(() => perfectlyInelasticCollisionState(Number.MAX_VALUE, Number.MAX_VALUE, 1, 0)).toThrow(RangeError);
  });
  it('完全非弹性碰撞覆盖总动量为零与共同速度反向边界', () => {
    const stationaryAfter = perfectlyInelasticCollisionState(2, 2, 4, -4);
    expect(stationaryAfter.totalMomentumBefore).toBe(0);
    expect(stationaryAfter.finalVelocity).toBe(0);
    expect(stationaryAfter.totalMomentumAfter).toBe(0);
    expect(stationaryAfter.kineticEnergyLoss).toBe(32);
    const reversedAfter = perfectlyInelasticCollisionState(1, 3, 4, -4);
    expect(reversedAfter.totalMomentumBefore).toBe(-8);
    expect(reversedAfter.finalVelocity).toBe(-2);
    expect(reversedAfter.totalMomentumAfter).toBe(-8);
  });

  it('匀速圆周模型给出切线速度、指向圆心的加速度及周期边界', () => {
    const quarterTurn = uniformCircularMotionState(2, 4, 6, 0.25);
    expect(quarterTurn.period).toBeCloseTo(4 * Math.PI / 3, 12);
    expect(quarterTurn.time).toBeCloseTo(Math.PI / 3, 12);
    expect(quarterTurn.angleRadians).toBeCloseTo(Math.PI / 2, 12);
    expect(quarterTurn.positionX).toBeCloseTo(0, 12);
    expect(quarterTurn.positionY).toBeCloseTo(4, 12);
    expect(quarterTurn.velocityX).toBeCloseTo(-6, 12);
    expect(quarterTurn.velocityY).toBeCloseTo(0, 12);
    expect(quarterTurn.angularSpeed).toBeCloseTo(1.5, 12);
    expect(quarterTurn.centripetalAcceleration).toBe(9);
    expect(quarterTurn.accelerationX).toBeCloseTo(0, 12);
    expect(quarterTurn.accelerationY).toBeCloseTo(-9, 12);
    expect(quarterTurn.centripetalForce).toBe(18);

    const stationary = uniformCircularMotionState(2, 4, 0, 0.75);
    expect(stationary.period).toBeNull();
    expect(stationary.angleRadians).toBe(0);
    expect(stationary.centripetalAcceleration).toBe(0);
    expect(stationary.centripetalForce).toBe(0);
    expect(() => uniformCircularMotionState(1, 0, 1, 0)).toThrow(RangeError);
    expect(() => uniformCircularMotionState(1, 2, -1, 0)).toThrow(RangeError);
    expect(() => uniformCircularMotionState(1, 2, 1, 1.01)).toThrow(RangeError);
    expect(() => uniformCircularMotionState(1, Number.MIN_VALUE, Number.MAX_VALUE, 0.5)).toThrow(RangeError);
  });

  it('匀强电场模型按 SI 计算正负电荷方向并停止在首次板碰或出场处', () => {
    const positive = uniformElectricFieldState(2e-6, 2e-9, 2000, 4, 0.5);
    expect(positive.electricForceY).toBeCloseTo(4e-6, 15);
    expect(positive.accelerationY).toBeCloseTo(2, 12);
    expect(positive.time).toBeCloseTo(0.05, 12);
    expect(positive.positionX).toBeCloseTo(0.2, 12);
    expect(positive.positionY).toBeCloseTo(0.0025, 12);
    expect(positive.horizontalVelocity).toBe(4);
    expect(positive.verticalVelocity).toBeCloseTo(0.1, 12);
    expect(positive.endpoint).toBe('right-edge');
    expect(positive.plateImpactTime).toBeCloseTo(0.2, 12);

    const negative = uniformElectricFieldState(2e-6, -2e-9, 2000, 4, 1);
    expect(negative.accelerationY).toBeCloseTo(-2, 12);
    expect(negative.positionY).toBeCloseTo(-0.01, 12);
    expect(negative.verticalVelocity).toBeCloseTo(-0.2, 12);
    expect(negative.endpoint).toBe('right-edge');

    const upperImpact = uniformElectricFieldState(0.5e-6, 4e-9, 5000, 4, 1);
    expect(upperImpact.endpoint).toBe('upper-plate');
    expect(upperImpact.positionY).toBe(0.04);
    expect(upperImpact.positionX).toBeLessThan(0.4);
    const lowerImpact = uniformElectricFieldState(0.5e-6, -4e-9, 5000, 4, 1);
    expect(lowerImpact.endpoint).toBe('lower-plate');
    expect(lowerImpact.positionY).toBe(-0.04);

    const neutral = uniformElectricFieldState(2e-6, 0, 2000, 4, 1);
    const zeroField = uniformElectricFieldState(2e-6, 2e-9, 0, 4, 1);
    for (const state of [neutral, zeroField]) {
      expect(state.electricForceY).toBe(0);
      expect(state.accelerationY).toBe(0);
      expect(state.positionY).toBe(0);
      expect(state.endpoint).toBe('right-edge');
      expect(state.plateImpactTime).toBeNull();
    }
  });

  it('匀强电场模型对角点、进度端点、参数范围和溢出作确定处理', () => {
    const corner = uniformElectricFieldState(1, 1, 1, 1, 1, 0.4, 0.16);
    expect(corner.exitTime).toBe(corner.plateImpactTime);
    expect(corner.endpoint).toBe('upper-plate');
    expect(corner.positionX).toBe(0.4);
    expect(corner.positionY).toBe(0.08);

    const initial = uniformElectricFieldState(2e-6, 2e-9, 2000, 4, 0);
    expect(initial.time).toBe(0);
    expect(initial.positionX).toBe(0);
    expect(initial.positionY).toBe(0);
    expect(() => uniformElectricFieldState(0, 1, 1, 1, 0)).toThrow(RangeError);
    expect(() => uniformElectricFieldState(1, 1, -1, 1, 0)).toThrow(RangeError);
    expect(() => uniformElectricFieldState(1, 1, 1, 0, 0)).toThrow(RangeError);
    expect(() => uniformElectricFieldState(1, 1, 1, 1, 1.01)).toThrow(RangeError);
    expect(() => uniformElectricFieldState(1, 1, 1, 1, 0, 0, 0.1)).toThrow(RangeError);
    expect(() => uniformElectricFieldState(1, 1, 1, 1, 0, 0.4, 0)).toThrow(RangeError);
    expect(() => uniformElectricFieldState(Number.MIN_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, 1, 0.5)).toThrow(RangeError);
  });
});

describe('匀强电场电势模型', () => {
  it('按 V=-E_y y、U=qV、W=-U、F_y=qE_y 计算并完成单位换算', async () => {
    const { uniformElectricPotentialState } = await import('./physics');
    const state = uniformElectricPotentialState(0.08, 500, 2, 0.5);
    expect(state.y).toBeCloseTo(0.04, 12);
    expect(state.potentialV).toBe(-20);
    expect(state.deltaVAB).toBe(-40);
    expect(state.potentialEnergyMicroJ).toBe(-40);
    expect(state.workMicroJ).toBe(40);
    expect(state.forceMilliN).toBe(1);
  });
  it('覆盖 E、q、位置端点的零值和负号边界', async () => {
    const { uniformElectricPotentialState } = await import('./physics');
    const lower = uniformElectricPotentialState(0.08, -1000, -2, 0);
    expect(lower.y).toBe(0); expect(lower.potentialV).toBe(0); expect(lower.forceMilliN).toBe(2);
    const upper = uniformElectricPotentialState(0.08, -1000, -2, 1);
    expect(upper.potentialV).toBe(80); expect(upper.potentialEnergyMicroJ).toBe(-160); expect(upper.workMicroJ).toBe(160);
    const zeroField = uniformElectricPotentialState(0.08, 0, 2, 1);
    const neutral = uniformElectricPotentialState(0.08, 500, 0, 0.5);
    expect(zeroField.deltaVAB).toBeCloseTo(0); expect(zeroField.potentialV).toBeCloseTo(0); expect(zeroField.forceMilliN).toBeCloseTo(0);
    expect(neutral.potentialEnergyMicroJ).toBeCloseTo(0); expect(neutral.forceMilliN).toBeCloseTo(0); expect(neutral.potentialV).toBe(-20);
    expect(() => uniformElectricPotentialState(0, 1, 1, 0)).toThrow(RangeError);
    expect(() => uniformElectricPotentialState(0.08, 1, 1, -0.01)).toThrow(RangeError);
    expect(() => uniformElectricPotentialState(0.08, 1, 1, 1.01)).toThrow(RangeError);
  });
});
