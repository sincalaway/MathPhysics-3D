export type RightConeVolume = {
  radius: number;
  height: number;
  baseArea: number;
  volume: number;
  progress: number;
  currentHeight: number;
  currentRadius: number;
  currentVolume: number;
};

/**
 * Right circular cone volume and the similar cone measured from its vertex.
 * For a vertex-to-base height ratio p, all linear dimensions scale by p,
 * so the current volume scales by p^3 rather than p.
 */
export function rightConeVolume(radius: number, height: number, progress = 1): RightConeVolume {
  if (!Number.isFinite(radius) || radius <= 0 || !Number.isFinite(height) || height <= 0) {
    throw new RangeError('直圆锥半径和高必须为正有限数');
  }
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const baseArea = Math.PI * radius ** 2;
  const volume = baseArea * height / 3;
  const currentHeight = height * p;
  const currentRadius = radius * p;
  return { radius, height, baseArea, volume, progress: p, currentHeight, currentRadius, currentVolume: volume * p ** 3 };
}
