export type JuniorPerpendicularChordPoint = { x: number; y: number };

export interface JuniorPerpendicularChordState {
  radius: number;
  distanceRatio: number;
  distance: number;
  halfChord: number;
  chordLength: number;
  center: JuniorPerpendicularChordPoint;
  foot: JuniorPerpendicularChordPoint;
  pointA: JuniorPerpendicularChordPoint;
  pointB: JuniorPerpendicularChordPoint;
}

const MIN_RADIUS = 3;
const MAX_RADIUS = 6;
const MIN_DISTANCE_RATIO = 0.1;
const MAX_DISTANCE_RATIO = 0.8;

function assertInRange(value: number, name: string, min: number, max: number): void {
  if (!Number.isFinite(value) || value < min || value > max) {
    throw new RangeError(`${name} must be a finite number in [${min}, ${max}]`);
  }
}

/**
 * Models a non-diameter chord AB at distance d from the center O. The diameter
 * through O meets the horizontal chord perpendicularly at M, so AM = MB.
 */
export function computeJuniorPerpendicularChordBisector(
  radius: number,
  distanceRatio: number,
): JuniorPerpendicularChordState {
  assertInRange(radius, 'radius', MIN_RADIUS, MAX_RADIUS);
  assertInRange(distanceRatio, 'distanceRatio', MIN_DISTANCE_RATIO, MAX_DISTANCE_RATIO);

  const distance = radius * distanceRatio;
  const halfChordSquared = radius * radius - distance * distance;
  const halfChord = Math.sqrt(halfChordSquared);
  const chordLength = 2 * halfChord;
  if (![distance, halfChord, chordLength].every(Number.isFinite) || halfChord <= 0) {
    throw new RangeError('computed chord geometry must be finite and non-degenerate');
  }

  const center = { x: 0, y: 0 };
  const foot = { x: 0, y: distance };
  const pointA = { x: -halfChord, y: distance };
  const pointB = { x: halfChord, y: distance };

  return { radius, distanceRatio, distance, halfChord, chordLength, center, foot, pointA, pointB };
}
