import { describe, expect, it } from 'vitest';
import { transverseStringTravelingWaveDisplacement, transverseStringTravelingWaveState } from './transverseStringTravelingWave';

const base = { amplitudeM: 0.01, wavelengthM: 1, frequencyHz: 2, linearDensityKgPerM: 0.005, direction: 1 as const, progress: 0, positionM: 1 };

describe('均匀弦横向正弦行波模型', () => {
  it('默认参数满足 v=λf=√(T/μ)，并区分相速与横向质点速度', () => {
    const state = transverseStringTravelingWaveState(base);
    expect(state.timeS).toBe(0);
    expect(state.phaseSpeedMPerS).toBe(2);
    expect(state.signedPhaseSpeedMPerS).toBe(2);
    expect(state.stringTensionN).toBe(0.02);
    expect(Math.sqrt(state.stringTensionN / state.linearDensityKgPerM)).toBeCloseTo(state.phaseSpeedMPerS, 12);
    expect(state.displacementM).toBeCloseTo(0, 12);
    expect(state.transverseVelocityMPerS).toBeCloseTo(-0.01 * 4 * Math.PI, 12);
    expect(state.transverseAccelerationMPerS2).toBeCloseTo(0, 12);
  });

  it('进度四分之一周期时，波形平移而指定坐标处的质点只横向运动', () => {
    const state = transverseStringTravelingWaveState({ ...base, progress: 0.25 });
    expect(state.timeS).toBeCloseTo(0.125, 12);
    expect(state.displacementM).toBeCloseTo(-0.01, 12);
    expect(state.transverseVelocityMPerS).toBeCloseTo(0, 12);
    expect(state.transverseAccelerationMPerS2).toBeCloseTo(0.01 * (4 * Math.PI) ** 2, 10);
    expect(state.spatialSlope).toBeCloseTo(0, 12);
    expect(transverseStringTravelingWaveDisplacement(0.01, 1, 2, 1, 0.25, 1)).toBeCloseTo(-0.01, 12);
  });

  it('反向传播时相速和同一坐标处的横向速度改变符号', () => {
    const state = transverseStringTravelingWaveState({ ...base, direction: -1, progress: 0 });
    expect(state.signedPhaseSpeedMPerS).toBe(-2);
    expect(state.transverseVelocityMPerS).toBeCloseTo(0.01 * 4 * Math.PI, 12);
    const quarter = transverseStringTravelingWaveState({ ...base, direction: -1, progress: 0.25 });
    expect(quarter.displacementM).toBeCloseTo(0.01, 12);
  });

  it('零振幅没有横向位移、速度或加速度，但波的相速仍存在', () => {
    const state = transverseStringTravelingWaveState({ ...base, amplitudeM: 0, progress: 0.37 });
    expect(state.displacementM).toBe(0);
    expect(state.transverseVelocityMPerS).toBe(0);
    expect(state.transverseAccelerationMPerS2).toBe(0);
    expect(state.phaseSpeedMPerS).toBe(2);
  });

  it('拒绝非物理参数、非法方向、超出进度或弦段的空间坐标', () => {
    expect(() => transverseStringTravelingWaveState({ ...base, amplitudeM: -1 })).toThrow(RangeError);
    expect(() => transverseStringTravelingWaveState({ ...base, frequencyHz: 0 })).toThrow(RangeError);
    expect(() => transverseStringTravelingWaveState({ ...base, direction: 0 as 1 })).toThrow(RangeError);
    expect(() => transverseStringTravelingWaveState({ ...base, progress: 1.01 })).toThrow(RangeError);
    expect(() => transverseStringTravelingWaveState({ ...base, positionM: 3.01 })).toThrow(RangeError);
    expect(() => transverseStringTravelingWaveDisplacement(0.01, 1, 2, 1, 0, Number.NaN)).toThrow(RangeError);
  });
});
