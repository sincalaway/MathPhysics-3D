export type RegularTetrahedron = {
  side: number;
  faceArea: number;
  totalArea: number;
  height: number;
  volume: number;
  progress: number;
  currentVolume: number;
};

/**
 * Regular tetrahedron geometry and the similar tetrahedron cut from a vertex.
 * The progress parameter is a linear similarity ratio, so volume scales as p³.
 */
export function regularTetrahedron(side: number, progress = 1): RegularTetrahedron {
  if (!Number.isFinite(side) || side <= 0) {
    throw new RangeError('正四面体边长必须为正有限数');
  }

  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const sideSquared = side ** 2;
  const faceArea = (Math.sqrt(3) * sideSquared) / 4;
  const totalArea = Math.sqrt(3) * sideSquared;
  const height = (Math.sqrt(6) * side) / 3;
  const volume = (Math.sqrt(2) * side ** 3) / 12;

  return {
    side,
    faceArea,
    totalArea,
    height,
    volume,
    progress: p,
    currentVolume: volume * p ** 3,
  };
}
