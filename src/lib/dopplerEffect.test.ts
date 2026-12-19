import { describe, expect, it } from 'vitest';
import { dopplerEffectState, type DopplerEffectInput } from './dopplerEffect';

const defaults: DopplerEffectInput = {
  soundSpeedMPerS: 343,
  sourceFrequencyHz: 440,
  sourceVelocityMPerS: 30,
  observerVelocityMPerS: -10,
};

describe('一维声波多普勒效应模型', () => {
  it('从前方波长与观察者相对波速计算接收频率', () => {
    const state = dopplerEffectState(defaults);
    expect(state.stationarySourceWavelengthM).toBeCloseTo(0.779545454545, 10);
    expect(state.forwardWavelengthM).toBeCloseTo(0.711363636364, 10);
    expect(state.observerRelativeWaveSpeedMPerS).toBe(353);
    expect(state.observedFrequencyHz).toBeCloseTo(496.2300319489, 8);
    expect(state.frequencyShiftHz).toBeCloseTo(56.2300319489, 8);
    expect(state.frequencyRatio).toBeCloseTo(1.1277955272, 8);
  });

  it.each([
    ['声源静止、观察者静止', 0, 0, 440],
    ['声源接近观察者', 30, 0, 482.1725239617],
    ['声源远离观察者', -30, 0, 404.6112600536],
    ['观察者接近声源', 0, -30, 478.4839650146],
    ['观察者远离声源', 0, 30, 401.5160349854],
    ['声源和观察者同速同向', 30, 30, 440],
  ])('%s时符合符号约定', (_label, sourceVelocityMPerS, observerVelocityMPerS, expectedHz) => {
    const state = dopplerEffectState({ ...defaults, sourceVelocityMPerS, observerVelocityMPerS });
    expect(state.observedFrequencyHz).toBeCloseTo(expectedHz, 8);
  });

  it.each([
    ['零声速', { soundSpeedMPerS: 0 }],
    ['负声速', { soundSpeedMPerS: -343 }],
    ['零声源频率', { sourceFrequencyHz: 0 }],
    ['声源达到声速', { sourceVelocityMPerS: 343 }],
    ['声源超过声速', { sourceVelocityMPerS: -344 }],
    ['观察者达到声速', { observerVelocityMPerS: -343 }],
    ['观察者超过声速', { observerVelocityMPerS: 344 }],
    ['非有限观察者速度', { observerVelocityMPerS: Number.POSITIVE_INFINITY }],
    ['非数声源频率', { sourceFrequencyHz: Number.NaN }],
  ])('拒绝%s输入', (_label, patch) => {
    expect(() => dopplerEffectState({ ...defaults, ...patch })).toThrow(RangeError);
  });
});
