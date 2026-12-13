export type PhotoelectricState = {
  workFunctionEv: number;
  wavelengthNm: number;
  photonEnergyEv: number;
  thresholdWavelengthNm: number;
  thresholdFrequencyHz: number;
  photonFrequencyHz: number;
  emitted: boolean;
  atThreshold: boolean;
  maxKineticEnergyEv: number | null;
  stoppingVoltageV: number | null;
};

const HC_EV_NM = 1239.841984;
const PLANCK_EV_S = 4.135667696e-15;

/** Single-frequency photons incident on one metal; no intensity/current model. */
export function photoelectricState(workFunctionEv: number, wavelengthNm: number): PhotoelectricState {
  if (![workFunctionEv, wavelengthNm].every(Number.isFinite) || workFunctionEv <= 0 || wavelengthNm <= 0) {
    throw new RangeError('逸出功和波长必须为有限正数');
  }
  const photonEnergyEv = HC_EV_NM / wavelengthNm;
  const thresholdWavelengthNm = HC_EV_NM / workFunctionEv;
  const thresholdFrequencyHz = workFunctionEv / PLANCK_EV_S;
  const photonFrequencyHz = 299792458 / (wavelengthNm * 1e-9);
  // Compare the physical wavelength boundary directly, not rounded display values.
  const emitted = wavelengthNm <= thresholdWavelengthNm;
  const atThreshold = emitted && wavelengthNm === thresholdWavelengthNm;
  const maxKineticEnergyEv = emitted ? Math.max(0, photonEnergyEv - workFunctionEv) : null;
  const stoppingVoltageV = maxKineticEnergyEv === null ? null : maxKineticEnergyEv;
  return {
    workFunctionEv,
    wavelengthNm,
    photonEnergyEv,
    thresholdWavelengthNm,
    thresholdFrequencyHz,
    photonFrequencyHz,
    emitted,
    atThreshold,
    maxKineticEnergyEv,
    stoppingVoltageV,
  };
}

export const PHOTOELECTRIC_CONSTANTS = { hcEvNm: HC_EV_NM, hEvS: PLANCK_EV_S, cMs: 299792458 } as const;
