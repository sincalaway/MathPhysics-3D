export type MalusLawInput = {
  incidentIntensity: number;
  relativeAngleDeg: number;
};

export type MalusLawState = MalusLawInput & {
  angleDeg: number;
  transmittedIntensity: number;
  transmissionFraction: number;
  amplitudeFraction: number;
};

function finite(value: number, fallback: number): number {
  return Number.isFinite(value) ? value : fallback;
}

export function malusLawState({ incidentIntensity, relativeAngleDeg }: MalusLawInput): MalusLawState {
  const intensity = Math.max(0, finite(incidentIntensity, 1));
  const angleDeg = Math.max(0, Math.min(90, finite(relativeAngleDeg, 45)));
  const angleRad = angleDeg * Math.PI / 180;
  const amplitudeFraction = Math.cos(angleRad);
  const transmissionFraction = Math.abs(amplitudeFraction) < 1e-12 ? 0 : amplitudeFraction ** 2;
  return {
    incidentIntensity: intensity,
    relativeAngleDeg: angleDeg,
    angleDeg,
    amplitudeFraction,
    transmissionFraction,
    transmittedIntensity: intensity * transmissionFraction,
  };
}

export const MALUS_LAW_CONSTANTS = { minAngleDeg: 0, maxAngleDeg: 90 } as const;
