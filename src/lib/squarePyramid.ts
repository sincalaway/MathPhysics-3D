export type SquarePyramid = {
  side: number;
  height: number;
  slantHeight: number;
  volume: number;
  lateralArea: number;
  totalArea: number;
  progress: number;
  currentVolume: number;
};

/** 正四棱锥几何模型；p 是从顶点沿四条侧棱的线性相似比。 */
export function squarePyramid(side: number, height: number, progress = 1): SquarePyramid {
  if (!Number.isFinite(side) || side <= 0 || !Number.isFinite(height) || height <= 0) {
    throw new RangeError('正四棱锥底面边长和垂直高必须为正有限数');
  }
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const slantHeight = Math.hypot(height, side / 2);
  const volume = (side * side * height) / 3;
  const lateralArea = 2 * side * slantHeight;
  const totalArea = side ** 2 + lateralArea;
  if ([slantHeight, volume, lateralArea, totalArea].some((value) => !Number.isFinite(value) || value <= 0)) {
    throw new RangeError('正四棱锥参数超出可计算的数值范围');
  }
  const currentVolume = volume * p ** 3;
  if (p > 0 && (!Number.isFinite(currentVolume) || currentVolume <= 0)) {
    throw new RangeError('正四棱锥当前体积超出可计算的数值范围');
  }
  return { side, height, slantHeight, volume, lateralArea, totalArea, progress: p, currentVolume };
}
