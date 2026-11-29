import { describe, expect, it } from 'vitest';
import { seriesParallelCircuitState } from './physics';

describe('两只电阻的理想直流串并联模型', () => {
  it('串联等效电阻相加、电流相同、电压降相加', () => {
    const state = seriesParallelCircuitState('series', 6, 20, 30);
    expect(state.equivalentResistance).toBe(50);
    expect(state.sourceCurrent).toBeCloseTo(0.12);
    expect(state.current1).toBe(state.sourceCurrent);
    expect(state.current2).toBe(state.sourceCurrent);
    expect(state.voltage1).toBeCloseTo(2.4);
    expect(state.voltage2).toBeCloseTo(3.6);
    expect(state.voltage1 + state.voltage2).toBeCloseTo(6);
  });

  it('并联各支路电压相同、电流相加，等效电阻小于最小支路电阻', () => {
    const state = seriesParallelCircuitState('parallel', 6, 20, 30);
    expect(state.equivalentResistance).toBeCloseTo(12);
    expect(state.voltage1).toBe(6);
    expect(state.voltage2).toBe(6);
    expect(state.current1).toBeCloseTo(0.3);
    expect(state.current2).toBeCloseTo(0.2);
    expect(state.sourceCurrent).toBeCloseTo(0.5);
    expect(state.equivalentResistance).toBeLessThan(20);
  });

  it('零电源电压给出零电流和零电阻电压', () => {
    expect(seriesParallelCircuitState('series', 0, 20, 30)).toMatchObject({
      sourceCurrent: 0, current1: 0, current2: 0, voltage1: 0, voltage2: 0,
    });
    expect(seriesParallelCircuitState('parallel', 0, 20, 30)).toMatchObject({
      sourceCurrent: 0, current1: 0, current2: 0, voltage1: 0, voltage2: 0,
    });
  });

  it('拒绝非法模式、负电压、非正电阻及非有限输入', () => {
    expect(() => seriesParallelCircuitState('mixed' as never, 6, 20, 30)).toThrow(RangeError);
    expect(() => seriesParallelCircuitState('series', -1, 20, 30)).toThrow(RangeError);
    expect(() => seriesParallelCircuitState('series', 6, 0, 30)).toThrow(RangeError);
    expect(() => seriesParallelCircuitState('parallel', 6, 20, -1)).toThrow(RangeError);
    expect(() => seriesParallelCircuitState('parallel', Number.NaN, 20, 30)).toThrow(RangeError);
    expect(() => seriesParallelCircuitState('series', Number.POSITIVE_INFINITY, 20, 30)).toThrow(RangeError);
  });

  it('拒绝因极端有限输入而溢出的计算结果', () => {
    expect(() => seriesParallelCircuitState('series', 1, Number.MAX_VALUE, Number.MAX_VALUE)).toThrow(RangeError);
    expect(() => seriesParallelCircuitState('parallel', Number.MAX_VALUE, Number.MIN_VALUE, Number.MIN_VALUE)).toThrow(RangeError);
  });
});
