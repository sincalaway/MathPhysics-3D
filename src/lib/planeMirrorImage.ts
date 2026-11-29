export interface PlaneMirrorImageInput {
  objectDistance: number;
  objectHeight: number;
}

export interface PlaneMirrorImageSuccess {
  valid: true;
  objectDistance: number;
  objectHeight: number;
  imageDistance: number;
  imageHeight: number;
  virtual: true;
  upright: true;
  sameSize: true;
  description: '虚像、正立、与物等大，且像距等于物距';
}

export interface PlaneMirrorImageFailure {
  valid: false;
  reason: string;
}

export type PlaneMirrorImageResult = PlaneMirrorImageSuccess | PlaneMirrorImageFailure;

/** 理想平面镜的物像关系：距离和高度均取有限正数，像在镜后等距成虚像。 */
export function planeMirrorImage(objectDistance: number, objectHeight: number): PlaneMirrorImageResult {
  if (!Number.isFinite(objectDistance) || !Number.isFinite(objectHeight)) {
    return { valid: false, reason: '物距和物高必须是有限数值。' };
  }
  if (objectDistance <= 0 || objectHeight <= 0) {
    return { valid: false, reason: '物距和物高必须大于 0。' };
  }

  return {
    valid: true,
    objectDistance,
    objectHeight,
    imageDistance: objectDistance,
    imageHeight: objectHeight,
    virtual: true,
    upright: true,
    sameSize: true,
    description: '虚像、正立、与物等大，且像距等于物距',
  };
}
