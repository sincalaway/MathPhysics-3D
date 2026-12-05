export type RightCylinderVolume = {
  radius: number;
  height: number;
  baseArea: number;
  volume: number;
  currentHeight: number;
  currentVolume: number;
};

export function rightCylinderVolume(radius: number, height: number, progress = 1): RightCylinderVolume {
  if (!Number.isFinite(radius) || radius <= 0 || !Number.isFinite(height) || height <= 0) {
    throw new RangeError('直圆柱半径和高必须为正有限数');
  }
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const baseArea = Math.PI * radius ** 2;
  const volume = baseArea * height;
  const currentHeight = height * p;
  return { radius, height, baseArea, volume, currentHeight, currentVolume: baseArea * currentHeight };
}
