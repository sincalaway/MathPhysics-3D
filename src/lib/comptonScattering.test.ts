import { describe, expect, it } from 'vitest';
import { COMPTON_SCATTERING_CONSTANTS, comptonScatteringState } from './comptonScattering';

const DEFAULT = { incidentWavelengthPm: 71, scatteringAngleDeg: 90 };

describe('康普顿散射模型（初始静止的自由电子）', () => {
  it('默认值计算波长位移、光子能量和电子反冲状态', () => {
    const state = comptonScatteringState(DEFAULT);
    expect(state.wavelengthShiftPm).toBeCloseTo(2.42631023538, 10);
    expect(state.scatteredWavelengthPm).toBeCloseTo(73.42631023538, 10);
    expect(state.incidentPhotonEnergyKeV).toBeCloseTo(17.46256315, 7);
    expect(state.scatteredPhotonEnergyKeV).toBeCloseTo(16.88552754, 7);
    expect(state.electronKineticEnergyKeV).toBeCloseTo(0.57703561, 7);
    expect(state.electronRecoilMomentumKeVc).toBeCloseTo(24.29119496, 7);
    expect(state.electronRecoilAngleDeg).toBeCloseTo(-44.03754, 4);
    expect(state.electronMomentumYKeVc).toBeLessThan(0);
  });

  it('前向散射没有波长位移、能量转移或电子反冲', () => {
    const state = comptonScatteringState({ incidentWavelengthPm: 71, scatteringAngleDeg: 0 });
    expect(state.wavelengthShiftPm).toBe(0);
    expect(state.scatteredWavelengthPm).toBe(71);
    expect(state.electronKineticEnergyKeV).toBe(0);
    expect(state.electronRecoilMomentumKeVc).toBe(0);
    expect(state.electronRecoilAngleDeg).toBe(0);
  });

  it('背散射给出最大位移，电子沿入射方向反冲', () => {
    const state = comptonScatteringState({ incidentWavelengthPm: 71, scatteringAngleDeg: 180 });
    expect(state.wavelengthShiftPm).toBeCloseTo(2 * COMPTON_SCATTERING_CONSTANTS.comptonWavelengthPm, 10);
    expect(state.scatteredWavelengthPm).toBeCloseTo(75.85262047076, 10);
    expect(state.electronKineticEnergyKeV).toBeCloseTo(1.11715575, 7);
    expect(state.electronRecoilMomentumKeVc).toBeGreaterThan(0);
    expect(state.electronRecoilAngleDeg).toBeCloseTo(0, 8);
  });

  it('矢量光子动量差与电子相对论能量-动量关系一致', () => {
    const state = comptonScatteringState(DEFAULT);
    const electronRestEnergyKeV = 510.99895;
    const momentumFromEnergy = Math.sqrt(state.electronKineticEnergyKeV * (state.electronKineticEnergyKeV + 2 * electronRestEnergyKeV));
    expect(state.electronRecoilMomentumKeVc).toBeCloseTo(momentumFromEnergy, 7);
    expect(state.electronMomentumXKeVc).toBeCloseTo(state.electronRecoilMomentumKeVc * Math.cos(state.electronRecoilAngleDeg * Math.PI / 180), 9);
    expect(state.electronMomentumYKeVc).toBeCloseTo(state.electronRecoilMomentumKeVc * Math.sin(state.electronRecoilAngleDeg * Math.PI / 180), 9);
  });

  it('拒绝非正或非有限波长，以及范围外的散射角', () => {
    for (const incidentWavelengthPm of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => comptonScatteringState({ incidentWavelengthPm, scatteringAngleDeg: 90 })).toThrow(RangeError);
    }
    for (const scatteringAngleDeg of [-1, 181, Number.NaN, Number.NEGATIVE_INFINITY]) {
      expect(() => comptonScatteringState({ incidentWavelengthPm: 71, scatteringAngleDeg })).toThrow(RangeError);
    }
  });
});
