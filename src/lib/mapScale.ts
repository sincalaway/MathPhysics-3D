export type MapScaleInput = {
  mapDistanceCm: number;
  denominator: number;
};

export type MapScaleResult = MapScaleInput & {
  scaleLabel: string;
  oneCmGroundCm: number;
  oneCmGroundMeters: number;
  groundDistanceCm: number;
  groundDistanceMeters: number;
  groundDistanceKm: number;
  groundDistanceText: string;
};

export const MAP_DISTANCE_MIN_CM = 1;
export const MAP_DISTANCE_MAX_CM = 10;
export const MAP_DISTANCE_STEP_CM = 0.5;
export const SCALE_DENOMINATOR_MIN = 10_000;
export const SCALE_DENOMINATOR_MAX = 100_000;
export const SCALE_DENOMINATOR_STEP = 10_000;

function assertMapDistance(value: number): void {
  const stepsFromMinimum = (value - MAP_DISTANCE_MIN_CM) / MAP_DISTANCE_STEP_CM;
  if (!Number.isFinite(value)
    || value < MAP_DISTANCE_MIN_CM
    || value > MAP_DISTANCE_MAX_CM
    || Math.abs(stepsFromMinimum - Math.round(stepsFromMinimum)) > 1e-9) {
    throw new RangeError('mapDistanceCm must be from 1 to 10 cm in 0.5 cm steps');
  }
}

function assertScaleDenominator(value: number): void {
  const stepsFromMinimum = (value - SCALE_DENOMINATOR_MIN) / SCALE_DENOMINATOR_STEP;
  if (!Number.isSafeInteger(value)
    || value < SCALE_DENOMINATOR_MIN
    || value > SCALE_DENOMINATOR_MAX
    || !Number.isInteger(stepsFromMinimum)) {
    throw new RangeError('denominator must be 1:10,000 through 1:100,000 in 10,000 steps');
  }
}

function formatNumber(value: number, maxFractionDigits: number): string {
  return value.toFixed(maxFractionDigits)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

/**
 * Converts a map measurement using a representative 1:n scale.
 * Both sides of 1:n use the same length unit; inputs are centimeters,
 * then the ground distance is converted to meters or kilometers.
 * Input limits are animation examples, not restrictions on scale formulas.
 */
export function calculateMapScale({ mapDistanceCm, denominator }: MapScaleInput): MapScaleResult {
  assertMapDistance(mapDistanceCm);
  assertScaleDenominator(denominator);

  const groundDistanceCm = mapDistanceCm * denominator;
  const groundDistanceMeters = groundDistanceCm / 100;
  const groundDistanceKm = groundDistanceCm / 100_000;
  const groundDistanceText = groundDistanceMeters >= 1_000
    ? `${formatNumber(groundDistanceKm, 3)} km`
    : `${formatNumber(groundDistanceMeters, 2)} m`;

  return {
    mapDistanceCm,
    denominator,
    scaleLabel: `1:${denominator.toLocaleString('en-US')}`,
    oneCmGroundCm: denominator,
    oneCmGroundMeters: denominator / 100,
    groundDistanceCm,
    groundDistanceMeters,
    groundDistanceKm,
    groundDistanceText,
  };
}
