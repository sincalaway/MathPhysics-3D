export type MagneticWireForceState = {
  currentA: number;
  wireLengthM: number;
  magneticFieldT: number;
  /** Geometric angle of B from fixed +x, in degrees. */
  angleDeg: number;
  currentDirection: 1 | -1;
  angleRad: number;
  /** Actual angle between directed current and B; undefined when either vector has zero magnitude. */
  actualAngleDeg: number | null;
  actualAngleRad: number | null;
  forceMagnitudeN: number;
  forceZ_N: number;
  forceDirection: 'out-of-screen' | 'into-screen' | 'none';
};

/** Force on a straight wire segment entirely inside a constant uniform magnetic field.
 * angleDeg is the fixed-field geometry angle α from +x; currentDirection reverses ℓ.
 */
export function magneticWireForceState(
  currentA: number,
  wireLengthM: number,
  magneticFieldT: number,
  angleDeg: number,
  currentDirection: 1 | -1 = 1,
): MagneticWireForceState {
  if (![currentA, wireLengthM, magneticFieldT, angleDeg, currentDirection].every(Number.isFinite)
    || currentA < 0 || wireLengthM <= 0 || magneticFieldT < 0 || angleDeg < 0 || angleDeg > 180
    || (currentDirection !== 1 && currentDirection !== -1)) {
    throw new RangeError('电流和磁场大小必须非负，导线长度必须为正，磁场几何角必须在 0° 到 180°，方向符号必须为 ±1');
  }
  const angleRad = angleDeg * Math.PI / 180;
  const actualAngleDeg = currentA === 0 || magneticFieldT === 0 ? null : currentDirection === 1 ? angleDeg : 180 - angleDeg;
  const actualAngleRad = actualAngleDeg === null ? null : actualAngleDeg * Math.PI / 180;
  // Keep exact parallel/anti-parallel boundaries exact; do not erase small valid forces.
  const sine = angleDeg === 0 || angleDeg === 180 ? 0 : Math.sin(angleRad);
  const forceZ_N = currentDirection * currentA * wireLengthM * magneticFieldT * sine;
  const forceMagnitudeN = Math.abs(forceZ_N);
  if (![angleRad, forceZ_N, forceMagnitudeN].every(Number.isFinite) || (actualAngleRad !== null && !Number.isFinite(actualAngleRad))) throw new RangeError('安培力计算结果超出有限数值范围');
  return {
    currentA, wireLengthM, magneticFieldT, angleDeg, currentDirection, angleRad,
    actualAngleDeg, actualAngleRad, forceMagnitudeN, forceZ_N,
    forceDirection: forceZ_N === 0 ? 'none' : forceZ_N > 0 ? 'out-of-screen' : 'into-screen',
  };
}
