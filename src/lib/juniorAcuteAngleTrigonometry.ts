export interface JuniorAcuteAngleTrigonometryState {
  angleDeg: number;
  hypotenuseCm: number;
  oppositeCm: number;
  adjacentCm: number;
  sin: number;
  cos: number;
  tan: number;
}

/**
 * Compute the side lengths and the first three trigonometric ratios for one
 * acute angle in a right triangle. All displayed lengths use the same unit.
 */
export function computeJuniorAcuteAngleTrigonometry(
  angleDeg: number,
  hypotenuseCm: number,
): JuniorAcuteAngleTrigonometryState {
  if (!Number.isFinite(angleDeg) || angleDeg <= 0 || angleDeg >= 90) {
    throw new RangeError('angleDeg must be a finite acute angle between 0 and 90 degrees');
  }
  if (!Number.isFinite(hypotenuseCm) || hypotenuseCm <= 0) {
    throw new RangeError('hypotenuseCm must be a positive finite length');
  }

  const radians = angleDeg * Math.PI / 180;
  const oppositeCm = hypotenuseCm * Math.sin(radians);
  const adjacentCm = hypotenuseCm * Math.cos(radians);
  if (!Number.isFinite(oppositeCm) || !Number.isFinite(adjacentCm) || oppositeCm <= 0 || adjacentCm <= 0) {
    throw new RangeError('computed side lengths must be positive and finite');
  }

  const sin = oppositeCm / hypotenuseCm;
  const cos = adjacentCm / hypotenuseCm;
  const tan = oppositeCm / adjacentCm;
  if (![sin, cos, tan].every(Number.isFinite) || sin <= 0 || cos <= 0 || tan <= 0) {
    throw new RangeError('computed trigonometric ratios must be positive and finite');
  }

  return { angleDeg, hypotenuseCm, oppositeCm, adjacentCm, sin, cos, tan };
}
