export type RegularTriangularPrism = {
  side: number;
  height: number;
  baseArea: number;
  volume: number;
  lateralArea: number;
  totalArea: number;
  progress: number;
  currentLateralArea: number;
  currentVolume: number;
};

/** 正三棱柱：两个正三角形底面、侧棱垂直底面。 */
export function regularTriangularPrism(side: number, height: number, progress = 1): RegularTriangularPrism {
  if (!Number.isFinite(side) || side <= 0 || !Number.isFinite(height) || height <= 0) {
    throw new RangeError('正三棱柱边长和高必须为正有限数');
  }
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const baseArea = (Math.sqrt(3) * side ** 2) / 4;
  const volume = baseArea * height;
  const lateralArea = 3 * side * height;
  return { side, height, baseArea, volume, lateralArea, totalArea: 2 * baseArea + lateralArea, progress: p, currentLateralArea: lateralArea * p, currentVolume: volume * p };
}
