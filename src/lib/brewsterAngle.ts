export const BREWSTER_ANGLE_INPUT_STEP_DEG = 0.001;
export const BREWSTER_ANGLE_MATCH_TOLERANCE_DEG = BREWSTER_ANGLE_INPUT_STEP_DEG / 2;

export interface BrewsterAngleInput {
  incidentIndex: number;
  transmittedIndex: number;
  incidenceAngleDeg: number;
}

export interface BrewsterAngleState {
  incidentIndex: number;
  transmittedIndex: number;
  incidenceAngleDeg: number;
  reflectedAngleDeg: number;
  refractedAngleDeg: number | null;
  brewsterAngleDeg: number;
  offsetFromBrewsterDeg: number;
  hasInterfaceContrast: boolean;
  totalInternalReflection: boolean;
  isWithinBrewsterTolerance: boolean;
  raysApproximatelyPerpendicular: boolean;
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function positiveFinite(value: number, fallback: number): number {
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

export function calculateBrewsterAngleState(input: BrewsterAngleInput): BrewsterAngleState {
  const incidentIndex = positiveFinite(input.incidentIndex, 1);
  const transmittedIndex = positiveFinite(input.transmittedIndex, 1.52);
  const incidenceAngleDeg = clamp(Number.isFinite(input.incidenceAngleDeg) ? input.incidenceAngleDeg : 0, 0, 90);
  const radians = incidenceAngleDeg * Math.PI / 180;
  const brewsterAngleDeg = Math.atan2(transmittedIndex, incidentIndex) * 180 / Math.PI;
  const transmittedSine = incidentIndex / transmittedIndex * Math.sin(radians);
  const totalInternalReflection = transmittedSine > 1 + 1e-12;
  const refractedAngleDeg = totalInternalReflection
    ? null
    : Math.asin(clamp(transmittedSine, -1, 1)) * 180 / Math.PI;
  const hasInterfaceContrast = Math.abs(transmittedIndex - incidentIndex) > Number.EPSILON * Math.max(incidentIndex, transmittedIndex) * 8;
  const offsetFromBrewsterDeg = incidenceAngleDeg - brewsterAngleDeg;
  const isWithinBrewsterTolerance = hasInterfaceContrast
    && !totalInternalReflection
    && Math.abs(offsetFromBrewsterDeg) <= BREWSTER_ANGLE_MATCH_TOLERANCE_DEG;

  return {
    incidentIndex,
    transmittedIndex,
    incidenceAngleDeg,
    reflectedAngleDeg: incidenceAngleDeg,
    refractedAngleDeg,
    brewsterAngleDeg,
    offsetFromBrewsterDeg,
    hasInterfaceContrast,
    totalInternalReflection,
    isWithinBrewsterTolerance,
    raysApproximatelyPerpendicular: isWithinBrewsterTolerance
      && refractedAngleDeg !== null
      && Math.abs(incidenceAngleDeg + refractedAngleDeg - 90) <= BREWSTER_ANGLE_INPUT_STEP_DEG,
  };
}
