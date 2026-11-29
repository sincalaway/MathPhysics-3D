import { describe, expect, it } from 'vitest';
import { mixedSeriesParallelCircuitState } from './mixedSeriesParallelCircuit';

describe('R₁ 串联 (R₂∥R₃) 理想直流混联模型', () => {
  it('默认值正确逐层化简并满足支路电流和回路电压关系', () => {
    const state = mixedSeriesParallelCircuitState(12, 20, 30, 60);
    expect(state.parallelResistance).toBeCloseTo(20, 12);
    expect(state.equivalentResistance).toBeCloseTo(40, 12);
    expect(state.sourceCurrent).toBeCloseTo(0.3, 12);
    expect(state.currentR1).toBeCloseTo(0.3, 12);
    expect(state.voltageR1).toBeCloseTo(6, 12);
    expect(state.parallelVoltage).toBeCloseTo(6, 12);
    expect(state.currentR2).toBeCloseTo(0.2, 12);
    expect(state.currentR3).toBeCloseTo(0.1, 12);
    expect(state.currentR1).toBeCloseTo(state.currentR2 + state.currentR3, 12);
    expect(state.voltageR1 + state.parallelVoltage).toBeCloseTo(12, 12);
    expect(state.parallelVoltage / 30).toBeCloseTo(state.currentR2, 12);
    expect(state.parallelVoltage / 60).toBeCloseTo(state.currentR3, 12);
  });

  it('相同支路电阻时电流相等，且并联等效电阻小于任一支路', () => {
    const state = mixedSeriesParallelCircuitState(18, 10, 40, 40);
    expect(state.parallelResistance).toBeCloseTo(20, 12);
    expect(state.equivalentResistance).toBeCloseTo(30, 12);
    expect(state.sourceCurrent).toBeCloseTo(0.6, 12);
    expect(state.currentR2).toBeCloseTo(state.currentR3, 12);
    expect(state.parallelResistance).toBeLessThan(40);
  });

  it('零电源电压产生零电流而等效电阻保持有效', () => {
    const state = mixedSeriesParallelCircuitState(0, 20, 30, 60);
    expect(state.equivalentResistance).toBeCloseTo(40, 12);
    expect(state.sourceCurrent).toBe(0);
    expect(state.currentR2).toBe(0);
    expect(state.currentR3).toBe(0);
    expect(state.voltageR1 + state.parallelVoltage).toBe(0);
  });

  it.each([
    [-1, 20, 30, 60],
    [12, 0, 30, 60],
    [12, 20, -1, 60],
    [12, 20, 30, 0],
    [Number.NaN, 20, 30, 60],
    [12, Number.POSITIVE_INFINITY, 30, 60],
  ])('拒绝负电压、非正电阻或非有限输入：%s', (...args) => {
    expect(() => mixedSeriesParallelCircuitState(
      args[0] as number,
      args[1] as number,
      args[2] as number,
      args[3] as number,
    )).toThrow(RangeError);
  });

  it('拒绝等效电阻溢出', () => {
    expect(() => mixedSeriesParallelCircuitState(12, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE))
      .toThrow(RangeError);
  });
});
