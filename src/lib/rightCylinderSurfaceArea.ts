export type RightCylinderSurfaceArea = {
  radius: number;
  height: number;
  circumference: number;
  baseArea: number;
  lateralArea: number;
  totalArea: number;
  currentLateralArea: number;
};

export function rightCylinderSurfaceArea(radius: number, height: number, progress = 1): RightCylinderSurfaceArea {
  if (!Number.isFinite(radius) || radius <= 0 || !Number.isFinite(height) || height <= 0) {
    throw new RangeError('直圆柱半径和高必须为正有限数');
  }
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const circumference = 2 * Math.PI * radius;
  const baseArea = Math.PI * radius ** 2;
  const lateralArea = circumference * height;
  const totalArea = lateralArea + 2 * baseArea;
  return {
    radius,
    height,
    circumference,
    baseArea,
    lateralArea,
    totalArea,
    currentLateralArea: lateralArea * p,
  };
}
