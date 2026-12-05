export type SphereSurfaceArea = {
  radius: number;
  diameter: number;
  surfaceArea: number;
  progress: number;
  currentSurfaceArea: number;
  surfaceRatio: number;
};

/** Surface area of a sphere and a visual coverage progress p. */
export function sphereSurfaceArea(radius: number, progress = 1): SphereSurfaceArea {
  if (!Number.isFinite(radius) || radius <= 0) {
    throw new RangeError('球面半径必须为正有限数');
  }
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const surfaceArea = 4 * Math.PI * radius ** 2;
  if (!Number.isFinite(surfaceArea) || surfaceArea === 0 || !Number.isFinite(2 * radius)) {
    throw new RangeError('球面半径超出可计算的数值范围');
  }
  return {
    radius,
    diameter: 2 * radius,
    surfaceArea,
    progress: p,
    currentSurfaceArea: surfaceArea * p,
    surfaceRatio: p,
  };
}

export function sphereSurfaceAreaFromDiameter(diameter: number): number {
  if (!Number.isFinite(diameter) || diameter <= 0) {
    throw new RangeError('球面直径必须为正有限数');
  }
  const area = Math.PI * diameter ** 2;
  if (!Number.isFinite(area) || area === 0) {
    throw new RangeError('球面直径超出可计算的数值范围');
  }
  return area;
}
