export interface ThinDivergingLensImageSuccess {
  valid: true;
  focalLength: number;
  objectDistance: number;
  objectHeight: number;
  imageDistance: number;
  magnification: number;
  imageHeight: number;
  real: false;
  upright: true;
  reduced: true;
  description: '虚像、正立、缩小';
}

export interface ThinDivergingLensImageFailure {
  valid: false;
  reason: string;
}

export type ThinDivergingLensImageResult =
  | ThinDivergingLensImageSuccess
  | ThinDivergingLensImageFailure;

/** Ideal thin diverging lens: signed f < 0, real object do > 0, upright object ho > 0. */
export function thinDivergingLensImage(
  focalLength: number,
  objectDistance: number,
  objectHeight: number,
): ThinDivergingLensImageResult {
  if (![focalLength, objectDistance, objectHeight].every(Number.isFinite)) {
    return { valid: false, reason: '焦距、物距和物高必须是有限数值。' };
  }
  if (focalLength >= 0) {
    return { valid: false, reason: '发散透镜的带符号焦距必须小于 0。' };
  }
  if (objectDistance <= 0) {
    return { valid: false, reason: '实物距必须大于 0。' };
  }
  if (objectHeight <= 0) {
    return { valid: false, reason: '直立物体的物高必须大于 0。' };
  }

  const focalMagnitude = -focalLength;
  // Stable form of di = -|f|·do/(do+|f|), avoiding an overflowing product or sum.
  const imageDistance = objectDistance <= focalMagnitude
    ? -objectDistance / (1 + objectDistance / focalMagnitude)
    : -focalMagnitude / (1 + focalMagnitude / objectDistance);
  const magnification = -imageDistance / objectDistance;
  const imageHeight = magnification * objectHeight;

  if (![imageDistance, magnification, imageHeight].every(Number.isFinite)) {
    return { valid: false, reason: '计算结果超出可表示范围。' };
  }
  if (!(imageDistance < 0 && magnification > 0 && magnification < 1 && imageHeight > 0)) {
    return { valid: false, reason: '数值精度不足以表示严格位于透镜与焦点之间的缩小虚像。' };
  }

  return {
    valid: true,
    focalLength,
    objectDistance,
    objectHeight,
    imageDistance,
    magnification,
    imageHeight,
    real: false,
    upright: true,
    reduced: true,
    description: '虚像、正立、缩小',
  };
}
