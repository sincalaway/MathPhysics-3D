export type SquarePyramidSlicingIntegralState = {
  side: number;
  height: number;
  z: number;
  progress: number;
  sideAtZ: number;
  areaAtZ: number;
  accumulatedVolume: number;
  volume: number;
};

function assertDimensions(side: number, height: number): void {
  if (!Number.isFinite(side) || side <= 0 || !Number.isFinite(height) || height <= 0) {
    throw new RangeError('正四棱锥底边 a 和高 h 必须为正有限数');
  }
}

/** z 自底面向顶点；仅计算与底面平行的截面积 A(z)=a²(1−z/h)²。 */
export function squarePyramidSectionArea(side: number, height: number, z: number): number {
  assertDimensions(side, height);
  const clampedZ = Number.isNaN(z) ? 0 : Math.max(0, Math.min(height, Number.isFinite(z) ? z : 0));
  const area = side ** 2 * (1 - clampedZ / height) ** 2;
  if (!Number.isFinite(area)) throw new RangeError('截面积超出可计算的数值范围');
  return area;
}

/** 由 A(z) 从 0 积分到 z，返回从底面累积到高度 z 的体积。 */
export function squarePyramidAccumulatedVolume(side: number, height: number, z: number): number {
  assertDimensions(side, height);
  const clampedZ = Number.isNaN(z) ? 0 : Math.max(0, Math.min(height, Number.isFinite(z) ? z : 0));
  const volume = side ** 2 * (clampedZ - (clampedZ ** 2) / height + (clampedZ ** 3) / (3 * height ** 2));
  if (!Number.isFinite(volume)) throw new RangeError('积分体积超出可计算的数值范围');
  return volume;
}

/** ∫₀ʰ a²(1−z/h)² dz = a²h/3。 */
export function squarePyramidVolumeByIntegral(side: number, height: number): number {
  assertDimensions(side, height);
  const volume = (side ** 2 * height) / 3;
  if (!Number.isFinite(volume)) throw new RangeError('正四棱锥体积超出可计算的数值范围');
  return volume;
}

export function squarePyramidSlicingIntegral(side: number, height: number, z: number): SquarePyramidSlicingIntegralState {
  assertDimensions(side, height);
  const clampedZ = Number.isNaN(z) ? 0 : Math.max(0, Math.min(height, Number.isFinite(z) ? z : 0));
  const progress = clampedZ / height;
  return {
    side,
    height,
    z: clampedZ,
    progress,
    sideAtZ: side * (1 - progress),
    areaAtZ: squarePyramidSectionArea(side, height, clampedZ),
    accumulatedVolume: squarePyramidAccumulatedVolume(side, height, clampedZ),
    volume: squarePyramidVolumeByIntegral(side, height),
  };
}
