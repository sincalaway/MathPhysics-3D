export type ComptonScatteringInput = {
  incidentWavelengthPm: number;
  scatteringAngleDeg: number;
};

export type ComptonScatteringState = ComptonScatteringInput & {
  comptonWavelengthPm: number;
  wavelengthShiftPm: number;
  scatteredWavelengthPm: number;
  incidentPhotonEnergyKeV: number;
  scatteredPhotonEnergyKeV: number;
  electronKineticEnergyKeV: number;
  electronMomentumXKeVc: number;
  electronMomentumYKeVc: number;
  electronRecoilMomentumKeVc: number;
  electronRecoilAngleDeg: number;
};

const COMPTON_WAVELENGTH_PM = 2.42631023538;
const HC_KEV_PM = 1239.841984;
const DEG_TO_RAD = Math.PI / 180;

/** Free, initially stationary electron; photon scattering angle is measured from the incident direction. */
export function comptonScatteringState({ incidentWavelengthPm, scatteringAngleDeg }: ComptonScatteringInput): ComptonScatteringState {
  if (!Number.isFinite(incidentWavelengthPm) || incidentWavelengthPm <= 0) {
    throw new RangeError('入射波长必须为有限正数');
  }
  if (!Number.isFinite(scatteringAngleDeg) || scatteringAngleDeg < 0 || scatteringAngleDeg > 180) {
    throw new RangeError('光子散射角必须在 0° 至 180° 之间');
  }

  const angleRad = scatteringAngleDeg * DEG_TO_RAD;
  const wavelengthShiftPm = COMPTON_WAVELENGTH_PM * (1 - Math.cos(angleRad));
  const scatteredWavelengthPm = incidentWavelengthPm + wavelengthShiftPm;
  const incidentPhotonEnergyKeV = HC_KEV_PM / incidentWavelengthPm;
  const scatteredPhotonEnergyKeV = HC_KEV_PM / scatteredWavelengthPm;
  const electronKineticEnergyKeV = incidentPhotonEnergyKeV - scatteredPhotonEnergyKeV;
  const electronMomentumXKeVc = incidentPhotonEnergyKeV - scatteredPhotonEnergyKeV * Math.cos(angleRad);
  // The scattered photon is defined above the incident +x axis; the electron recoils on the opposite side.
  const electronMomentumYKeVc = -scatteredPhotonEnergyKeV * Math.sin(angleRad);
  const electronRecoilMomentumKeVc = Math.hypot(electronMomentumXKeVc, electronMomentumYKeVc);
  const rawRecoilAngleDeg = Math.atan2(electronMomentumYKeVc, electronMomentumXKeVc) / DEG_TO_RAD;
  const electronRecoilAngleDeg = electronRecoilMomentumKeVc < 1e-12 || Math.abs(rawRecoilAngleDeg) < 1e-12
    ? 0
    : rawRecoilAngleDeg;

  return {
    incidentWavelengthPm,
    scatteringAngleDeg,
    comptonWavelengthPm: COMPTON_WAVELENGTH_PM,
    wavelengthShiftPm,
    scatteredWavelengthPm,
    incidentPhotonEnergyKeV,
    scatteredPhotonEnergyKeV,
    electronKineticEnergyKeV,
    electronMomentumXKeVc,
    electronMomentumYKeVc,
    electronRecoilMomentumKeVc,
    electronRecoilAngleDeg,
  };
}

export const COMPTON_SCATTERING_CONSTANTS = {
  comptonWavelengthPm: COMPTON_WAVELENGTH_PM,
  hcKeVPm: HC_KEV_PM,
} as const;
