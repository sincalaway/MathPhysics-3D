import { describe, expect, it } from 'vitest';
import { seniorAcGeneratorState as state } from './seniorAcGenerator';

const defaults = [20, 0.5, 0.02, 10, 5] as const;

describe('高中物理理想交流发电机模型', () => {
  it('初始法向与磁场同向，磁通为正峰值且电动势为零', () => {
    const result = state(...defaults, 0);
    expect(result.angleRad).toBe(0);
    expect(result.timeS).toBe(0);
    expect(result.periodS).toBeCloseTo(0.6283185307);
    expect(result.frequencyHz).toBeCloseTo(1.591549431);
    expect(result.fluxWbPerTurn).toBeCloseTo(0.01);
    expect(result.fluxLinkageWbTurn).toBeCloseTo(0.2);
    expect(result.emfPeakV).toBeCloseTo(2);
    expect(result.emfV).toBeCloseTo(0);
    expect(result.currentA).toBeCloseTo(0);
    expect(result.currentDirection).toBe('none');
  });

  it('四分之一周期时磁通为零，电动势与负载电流达到正峰值', () => {
    const result = state(...defaults, 0.25);
    expect(result.angleRad).toBeCloseTo(Math.PI / 2);
    expect(result.timeS).toBeCloseTo(Math.PI / 20);
    expect(result.fluxWbPerTurn).toBe(0);
    expect(result.emfV).toBeCloseTo(2);
    expect(result.currentA).toBeCloseTo(0.4);
    expect(result.currentDirection).toBe('positive');
    expect(result.loadPowerW).toBeCloseTo(0.8);
  });

  it('半周期时磁通为负峰值，电动势过零', () => {
    const result = state(...defaults, 0.5);
    expect(result.angleRad).toBeCloseTo(Math.PI);
    expect(result.timeS).toBeCloseTo(Math.PI / 10);
    expect(result.fluxWbPerTurn).toBeCloseTo(-0.01);
    expect(result.emfV).toBeCloseTo(0);
    expect(result.currentDirection).toBe('none');
  });

  it('四分之三周期时电动势和负载电流反向并达到负峰值', () => {
    const result = state(...defaults, 0.75);
    expect(result.angleRad).toBeCloseTo(3 * Math.PI / 2);
    expect(result.fluxWbPerTurn).toBe(0);
    expect(result.emfV).toBeCloseTo(-2);
    expect(result.currentA).toBeCloseTo(-0.4);
    expect(result.currentDirection).toBe('negative');
  });

  it('整周回到初态；改变匝数、磁场、面积或角速度会线性改变峰值', () => {
    const fullTurn = state(...defaults, 1);
    expect(fullTurn.fluxWbPerTurn).toBeCloseTo(0.01);
    expect(fullTurn.emfV).toBeCloseTo(0);
    const doubledTurns = state(40, 0.5, 0.02, 10, 5, 0.25);
    const doubledField = state(20, 1, 0.02, 10, 5, 0.25);
    const doubledSpeed = state(20, 0.5, 0.02, 20, 5, 0.25);
    expect(doubledTurns.emfPeakV).toBeCloseTo(4);
    expect(doubledField.emfPeakV).toBeCloseTo(4);
    expect(doubledSpeed.emfPeakV).toBeCloseTo(4);
  });

  it('负载电阻只改变电流与耗散功率，不改变发电机电动势', () => {
    const fiveOhm = state(...defaults, 0.25);
    const tenOhm = state(20, 0.5, 0.02, 10, 10, 0.25);
    expect(tenOhm.emfV).toBeCloseTo(fiveOhm.emfV);
    expect(tenOhm.currentA).toBeCloseTo(fiveOhm.currentA / 2);
    expect(tenOhm.loadPowerW).toBeCloseTo(0.4);
  });

  it('零磁场无磁通和感应；零角速度时线圈保持初始磁通且无时间周期映射', () => {
    const zeroField = state(20, 0, 0.02, 10, 5, 0.25);
    expect(zeroField.fluxWbPerTurn).toBe(0);
    expect(zeroField.emfV).toBe(0);
    expect(zeroField.currentA).toBe(0);
    const stationary = state(20, 0.5, 0.02, 0, 5, 0.75);
    expect(stationary.angleRad).toBe(0);
    expect(stationary.timeS).toBeNull();
    expect(stationary.periodS).toBeNull();
    expect(stationary.frequencyHz).toBe(0);
    expect(stationary.fluxWbPerTurn).toBeCloseTo(0.01);
    expect(stationary.emfV).toBe(0);
    expect(stationary.currentA).toBe(0);
  });

  it('拒绝无效参数、越界进度和溢出结果', () => {
    expect(() => state(0, 0.5, 0.02, 10, 5, 0)).toThrow(RangeError);
    expect(() => state(1.5, 0.5, 0.02, 10, 5, 0)).toThrow(RangeError);
    expect(() => state(20, -0.1, 0.02, 10, 5, 0)).toThrow(RangeError);
    expect(() => state(20, 0.5, 0, 10, 5, 0)).toThrow(RangeError);
    expect(() => state(20, 0.5, 0.02, -1, 5, 0)).toThrow(RangeError);
    expect(() => state(20, 0.5, 0.02, 10, 0, 0)).toThrow(RangeError);
    expect(() => state(20, 0.5, 0.02, 10, 5, 1.1)).toThrow(RangeError);
    expect(() => state(20, Number.NaN, 0.02, 10, 5, 0)).toThrow(RangeError);
    expect(() => state(1e200, 1e200, 1e200, 1e200, 1e-200, 0.25)).toThrow(RangeError);
  });
});
