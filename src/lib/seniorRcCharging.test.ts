import { describe, expect, it } from 'vitest';
import { seniorRcChargingState } from './seniorRcCharging';

describe('senior RC 充电模型', () => {
  it('在 t=0 给出零电荷/零电容电压和初始电流 ε/R', () => {
    const state = seniorRcChargingState(1000, 0.001, 10, 0);
    expect(state.timeConstantS).toBe(1);
    expect(state.timeS).toBe(0);
    expect(state.chargeC).toBe(0);
    expect(state.capacitorVoltageV).toBe(0);
    expect(state.currentA).toBe(0.01);
    expect(state.resistorVoltageV).toBe(10);
  });
  it('在 1τ 满足指数公式和 KVL', () => {
    const state = seniorRcChargingState(1000, 0.001, 10, 0.2);
    expect(state.timeS).toBeCloseTo(1);
    expect(state.capacitorVoltageV).toBeCloseTo(10 * (1 - Math.exp(-1)));
    expect(state.currentA).toBeCloseTo(0.01 * Math.exp(-1));
    expect(state.capacitorVoltageV + state.resistorVoltageV).toBeCloseTo(10);
  });
  it('在 5τ 约 99.326% 而非完全充满', () => {
    const state = seniorRcChargingState(1000, 0.001, 10, 1);
    expect(state.timeS).toBe(5);
    expect(state.chargeFraction).toBeCloseTo(1 - Math.exp(-5));
    expect(state.chargeFraction).toBeCloseTo(0.993262053, 8);
    expect(state.capacitorVoltageV).not.toBe(10);
    expect(state.currentA).toBeCloseTo(0.01 * Math.exp(-5));
  });
  it('R 或 C 改变时 τ 和同一 progress 对应的物理时间改变', () => {
    const first = seniorRcChargingState(1000, 0.001, 10, 0.5);
    const second = seniorRcChargingState(2000, 0.001, 10, 0.5);
    expect(second.timeConstantS).toBe(2);
    expect(second.timeS).toBe(5);
    expect(first.chargeFraction).toBeCloseTo(second.chargeFraction);
    expect(second.currentA).toBeCloseTo(0.005 * Math.exp(-2.5));
  });
  it('严格拒绝非正、非有限输入和越界进度', () => {
    expect(() => seniorRcChargingState(0, 0.001, 10, 0)).toThrow(RangeError);
    expect(() => seniorRcChargingState(1000, -0.001, 10, 0)).toThrow(RangeError);
    expect(() => seniorRcChargingState(1000, 0.001, 0, 0)).toThrow(RangeError);
    expect(() => seniorRcChargingState(1000, 0.001, 10, Number.NaN)).toThrow(RangeError);
    expect(() => seniorRcChargingState(1000, 0.001, 10, 1.01)).toThrow(RangeError);
  });
});
