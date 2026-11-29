export const STANDARD_ATMOSPHERIC_PRESSURE_PA = 101_325;
export const MERCURY_DENSITY_KG_PER_M3 = 13_600;
export const WATER_DENSITY_KG_PER_M3 = 1_000;
export const STANDARD_GRAVITY_M_PER_S2 = 9.81;

export type AtmosphericPressureBarometerState = {
  atmosphericPressurePa: number;
  mercuryColumnHeightM: number;
  waterEquivalentHeightM: number;
  mercuryToWaterDensityRatio: number;
};

/**
 * Ideal Torricelli barometer model. The tube's upper pressure is treated as zero,
 * so atmospheric absolute pressure is balanced by the hydrostatic liquid column.
 */
export function atmosphericPressureBarometerState(
  atmosphericPressurePa: number,
  mercuryDensityKgPerM3 = MERCURY_DENSITY_KG_PER_M3,
  waterDensityKgPerM3 = WATER_DENSITY_KG_PER_M3,
  gravityMPerS2 = STANDARD_GRAVITY_M_PER_S2,
): AtmosphericPressureBarometerState {
  const inputs = [atmosphericPressurePa, mercuryDensityKgPerM3, waterDensityKgPerM3, gravityMPerS2];
  if (inputs.some((value) => !Number.isFinite(value) || value <= 0)) {
    throw new RangeError('Pressure, densities, and gravity must be finite positive numbers');
  }

  return {
    atmosphericPressurePa,
    mercuryColumnHeightM: atmosphericPressurePa / (mercuryDensityKgPerM3 * gravityMPerS2),
    waterEquivalentHeightM: atmosphericPressurePa / (waterDensityKgPerM3 * gravityMPerS2),
    mercuryToWaterDensityRatio: mercuryDensityKgPerM3 / waterDensityKgPerM3,
  };
}
