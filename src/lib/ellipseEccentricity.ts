import { ellipseFocalDistance } from './ellipse';

export type EllipseEccentricityModel = {
  majorAxis: number;
  minorAxis: number;
  axisRatio: number;
  focalDistance: number;
  eccentricity: number;
};

export function ellipseEccentricityModel(majorAxis: number, axisRatio: number): EllipseEccentricityModel {
  if (!Number.isFinite(majorAxis) || majorAxis <= 0) {
    throw new RangeError('椭圆半长轴必须是有限正数');
  }
  if (!Number.isFinite(axisRatio) || axisRatio <= 0 || axisRatio > 1) {
    throw new RangeError('椭圆短半轴比必须满足 0 < b/a ≤ 1');
  }

  const minorAxis = majorAxis * axisRatio;
  const focalDistance = ellipseFocalDistance(majorAxis, minorAxis);
  return {
    majorAxis,
    minorAxis,
    axisRatio,
    focalDistance,
    eccentricity: focalDistance / majorAxis,
  };
}
