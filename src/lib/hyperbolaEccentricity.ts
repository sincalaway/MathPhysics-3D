export type HyperbolaEccentricityModel = {
  transverseSemiAxis: number;
  conjugateSemiAxis: number;
  axisRatio: number;
  focalDistance: number;
  eccentricity: number;
};

/**
 * Model an origin-centered, axis-aligned standard hyperbola.
 * axisRatio is b/a > 0; unlike an ellipse, it is not restricted to <= 1.
 */
export function hyperbolaEccentricityModel(
  transverseSemiAxis: number,
  axisRatio: number,
): HyperbolaEccentricityModel {
  if (!Number.isFinite(transverseSemiAxis) || transverseSemiAxis <= 0) {
    throw new RangeError('双曲线半实轴 a 必须是有限正数');
  }
  if (!Number.isFinite(axisRatio) || axisRatio <= 0) {
    throw new RangeError('双曲线半共轭轴比 b/a 必须是有限正数');
  }

  const conjugateSemiAxis = transverseSemiAxis * axisRatio;
  const eccentricity = Math.hypot(1, axisRatio);
  const focalDistance = transverseSemiAxis * eccentricity;
  if (!Number.isFinite(conjugateSemiAxis) || conjugateSemiAxis <= 0
    || !Number.isFinite(eccentricity) || eccentricity <= 1
    || !Number.isFinite(focalDistance) || focalDistance <= 0) {
    throw new RangeError('双曲线半轴或焦距超出当前数值精度可表示范围');
  }

  return {
    transverseSemiAxis,
    conjugateSemiAxis,
    axisRatio,
    focalDistance,
    eccentricity,
  };
}

/** Invert e = sqrt(1 + (b/a)^2) for the positive axis ratio b/a. */
export function hyperbolaAxisRatioFromEccentricity(eccentricity: number): number {
  if (!Number.isFinite(eccentricity) || eccentricity <= 1) {
    throw new RangeError('双曲线离心率 e 必须是大于 1 的有限数');
  }
  const axisRatio = Math.sqrt(eccentricity - 1) * Math.sqrt(eccentricity + 1);
  if (!Number.isFinite(axisRatio) || axisRatio <= 0) {
    throw new RangeError('由离心率反求的半轴比超出当前数值精度可表示范围');
  }
  return axisRatio;
}
