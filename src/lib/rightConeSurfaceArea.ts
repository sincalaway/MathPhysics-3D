export type RightConeSurfaceArea = {
  radius: number;
  height: number;
  slantHeight: number;
  baseArea: number;
  lateralArea: number;
  totalArea: number;
  sectorAngleRadians: number;
  sectorAngleDegrees: number;
  arcLength: number;
  currentSectorAngleRadians: number;
  currentArcLength: number;
  currentLateralArea: number;
};

export function rightConeSurfaceArea(radius: number, height: number, progress = 1): RightConeSurfaceArea {
  if (!Number.isFinite(radius) || radius <= 0 || !Number.isFinite(height) || height <= 0) {
    throw new RangeError('直圆锥半径和高必须为正有限数');
  }
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const slantHeight = Math.sqrt(radius ** 2 + height ** 2);
  const baseArea = Math.PI * radius ** 2;
  const lateralArea = Math.PI * radius * slantHeight;
  const totalArea = lateralArea + baseArea;
  const sectorAngleRadians = (2 * Math.PI * radius) / slantHeight;
  const sectorAngleDegrees = (360 * radius) / slantHeight;
  const arcLength = 2 * Math.PI * radius;
  return {
    radius, height, slantHeight, baseArea, lateralArea, totalArea,
    sectorAngleRadians, sectorAngleDegrees, arcLength,
    currentSectorAngleRadians: sectorAngleRadians * p,
    currentArcLength: arcLength * p,
    currentLateralArea: lateralArea * p,
  };
}
