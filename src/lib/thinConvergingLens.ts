export interface ThinConvergingLensSuccess {
  valid: true;
  focalLength: number;
  objectDistance: number;
  objectHeight: number;
  imageDistance: number;
  magnification: number;
  imageHeight: number;
  real: true;
  inverted: true;
  description: '实像、倒立';
}

export interface ThinConvergingLensFailure {
  valid: false;
  reason: string;
}

export type ThinConvergingLensResult = ThinConvergingLensSuccess | ThinConvergingLensFailure;

/** Ideal thin converging lens with a real image: f > 0, do > f, and ho > 0. */
export function thinConvergingLensImage(
  focalLength: number,
  objectDistance: number,
  objectHeight: number,
): ThinConvergingLensResult {
  if (![focalLength, objectDistance, objectHeight].every(Number.isFinite)) {
    return { valid: false, reason: '焦距、物距和物高必须是有限数值。' };
  }
  if (focalLength <= 0) {
    return { valid: false, reason: '会聚透镜的焦距必须大于 0。' };
  }
  if (objectDistance <= focalLength) {
    return { valid: false, reason: '本主题只讨论物距大于焦距的实像情形。' };
  }
  if (objectHeight <= 0) {
    return { valid: false, reason: '物高必须大于 0。' };
  }

  const imageDistance = focalLength / (1 - focalLength / objectDistance);
  const magnification = -imageDistance / objectDistance;
  const imageHeight = magnification * objectHeight;
  if (![imageDistance, magnification, imageHeight].every(Number.isFinite)) {
    return { valid: false, reason: '计算结果超出可表示范围。' };
  }

  return {
    valid: true,
    focalLength,
    objectDistance,
    objectHeight,
    imageDistance,
    magnification,
    imageHeight,
    real: true,
    inverted: true,
    description: '实像、倒立',
  };
}
