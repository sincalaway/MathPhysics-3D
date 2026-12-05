export type SquarePyramidParallelSection = {
  side: number;
  height: number;
  z: number;
  sideAtHeight: number;
  area: number;
  progress: number;
};

/** 正四棱锥在距底面垂直高度 z 处、平行于底面的正方形截面。 */
export function squarePyramidParallelSection(side: number, height: number, z: number): SquarePyramidParallelSection {
  if (!Number.isFinite(side) || side <= 0 || !Number.isFinite(height) || height <= 0) {
    throw new RangeError('正四棱锥底面边长和垂直高必须为正有限数');
  }
  if (Number.isNaN(z)) z = 0;
  const clampedZ = Math.max(0, Math.min(height, z));
  const progress = clampedZ / height;
  const sideAtHeight = side * (1 - progress);
  const area = sideAtHeight ** 2;
  if (![sideAtHeight, area].every(Number.isFinite)) {
    throw new RangeError('正四棱锥截面数值超出可计算范围');
  }
  return { side, height, z: clampedZ, sideAtHeight, area, progress };
}
