import { describe, expect, it } from 'vitest';
import { electricPowerEnergyState } from './electricPowerEnergy';

describe('electricPowerEnergyState', () => {
  it('计算默认直流欧姆负载的电流、功率和单位换算后的电能', () => {
    const state = electricPowerEnergyState(6, 20, 60);
    expect(state).toMatchObject({ voltageV: 6, resistanceOhm: 20, durationSeconds: 60 });
    expect(state.currentA).toBeCloseTo(0.3, 12);
    expect(state.powerW).toBeCloseTo(1.8, 12);
    expect(state.energyJ).toBeCloseTo(108, 10);
    expect(state.energyWh).toBeCloseTo(0.03, 12);
    expect(state.energyKWh).toBeCloseTo(0.00003, 12);
  });

  it('复算练习一和三并验证焦耳、瓦时、千瓦时换算', () => {
    const first = electricPowerEnergyState(12, 30, 120);
    expect(first.currentA).toBeCloseTo(0.4, 12);
    expect(first.powerW).toBeCloseTo(4.8, 12);
    expect(first.energyJ).toBeCloseTo(576, 10);
    expect(first.energyWh).toBeCloseTo(0.16, 12);
    expect(first.energyKWh).toBeCloseTo(0.00016, 12);

    const third = electricPowerEnergyState(6, 20, 600);
    expect(third.currentA).toBeCloseTo(0.3, 12);
    expect(third.powerW).toBeCloseTo(1.8, 12);
    expect(third.energyJ).toBeCloseTo(1080, 10);
    expect(third.energyWh).toBeCloseTo(0.3, 12);
    expect(third.energyKWh).toBeCloseTo(0.0003, 12);

    const exerciseTwoEnergyJ = 24 * 5 * 60;
    expect(exerciseTwoEnergyJ).toBe(7200);
    expect(exerciseTwoEnergyJ / 3600).toBe(2);
    expect(exerciseTwoEnergyJ / 3_600_000).toBe(0.002);
  });

  it('允许零持续时间，电能为零但电流与功率仍按工作点计算', () => {
    const state = electricPowerEnergyState(6, 20, 0);
    expect(state.currentA).toBeCloseTo(0.3, 12);
    expect(state.powerW).toBeCloseTo(1.8, 12);
    expect(state.energyJ).toBe(0);
    expect(state.energyWh).toBe(0);
    expect(state.energyKWh).toBe(0);
  });

  it.each([
    [0, 20, 60],
    [-1, 20, 60],
    [6, 0, 60],
    [6, -1, 60],
    [6, 20, -1],
    [Number.NaN, 20, 60],
    [6, Number.POSITIVE_INFINITY, 60],
    [6, 20, Number.POSITIVE_INFINITY],
  ])('拒绝无效输入 %s V、%s Ω、%s s', (voltage, resistance, duration) => {
    expect(() => electricPowerEnergyState(voltage, resistance, duration)).toThrow(RangeError);
  });

  it('拒绝电流、功率或电能溢出', () => {
    expect(() => electricPowerEnergyState(Number.MAX_VALUE, Number.MIN_VALUE, 1)).toThrow(RangeError);
    expect(() => electricPowerEnergyState(1e200, 1, 1)).toThrow(RangeError);
    expect(() => electricPowerEnergyState(1e100, 1, 1e210)).toThrow(RangeError);
  });
});
