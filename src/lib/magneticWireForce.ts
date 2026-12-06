export type MagneticWireForceState = {
  currentA: number;
  wireLengthM: number;
  magneticFieldT: number;
  angleDeg: number;
  currentDirection: 1 | -1;
  angleRad: number;
  forceMagnitudeN: number;
  forceZ_N: number;
  forceDirection: 'out-of-screen' | 'into-screen' | 'none';
};

/** Force on a straight wire segment entirely inside a constant uniform magnetic field. */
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
    throw new RangeError('电流和磁场大小必须非负，导线长度必须为正，夹角必须在 0° 到 180°，方向符号必须为 ±1');
  }
  const angleRad = angleDeg * Math.PI / 180;
  const forceZ_N = currentDirection * currentA * wireLengthM * magneticFieldT * Math.sin(angleRad);
  const forceMagnitudeN = Math.abs(forceZ_N);
  const clean = (value: number) => Math.abs(value) <= Number.EPSILON * Math.max(1, Math.abs(currentA * wireLengthM * magneticFieldT)) * 16 ? 0 : value;
  const signedForce = clean(forceZ_N);
  if (![angleRad, signedForce, forceMagnitudeN].every(Number.isFinite)) throw new RangeError('安培力计算结果超出有限数值范围');
  return {
    currentA, wireLengthM, magneticFieldT, angleDeg, currentDirection, angleRad,
    forceMagnitudeN: Math.abs(signedForce), forceZ_N: signedForce,
    forceDirection: signedForce === 0 ? 'none' : signedForce > 0 ? 'out-of-screen' : 'into-screen',
  };
}
