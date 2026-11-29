export interface ThinConvergingLensVirtualImageSuccess {
  valid: true;
  focalLength: number;
  objectDistance: number;
  objectHeight: number;
  imageDistance: number;
  magnification: number;
  imageHeight: number;
  real: false;
  upright: true;
  enlarged: true;
  description: '虚像、正立、放大';
}

export interface ThinConvergingLensVirtualImageFailure {
  valid: false;
  reason: string;
}

export type ThinConvergingLensVirtualImageResult =
  | ThinConvergingLensVirtualImageSuccess
  | ThinConvergingLensVirtualImageFailure;

/** Ideal thin converging lens with a virtual image: f > 0, 0 < do < f, and ho > 0. */
export function thinConvergingLensVirtualImage(
  focalLength: number,
  objectDistance: number,
  objectHeight: number,
): ThinConvergingLensVirtualImageResult {
  if (![focalLength, objectDistance, objectHeight].every(Number.isFinite)) {
    return { valid: false, reason: '焦距、物距和物高必须是有限数值。' };
  }
  if (focalLength <= 0) {
    return { valid: false, reason: '会聚透镜的焦距必须大于 0。' };
  }
  if (objectDistance <= 0) {
    return { valid: false, reason: '物距必须大于 0。' };
  }
  if (objectDistance >= focalLength) {
    return { valid: false, reason: '本主题只讨论严格位于焦距以内的虚像情形。' };
  }
  if (objectHeight <= 0) {
    return { valid: false, reason: '物高必须大于 0。' };
  }

  // Algebraically equivalent to f·do/(do−f), written this way to avoid
  // overflowing the intermediate product when finite inputs are very large.
  const imageDistance = objectDistance / (objectDistance / focalLength - 1);
  const magnification = -imageDistance / objectDistance;
  const imageHeight = magnification * objectHeight;
  if (![imageDistance, magnification, imageHeight].every(Number.isFinite)) {
    return { valid: false, reason: '计算结果超出可表示范围。' };
  }
  if (!(imageDistance < 0 && magnification > 1 && imageHeight > 0)) {
    return { valid: false, reason: '计算结果不满足焦距内成像的虚像边界。' };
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
    enlarged: true,
    description: '虚像、正立、放大',
  };
}
