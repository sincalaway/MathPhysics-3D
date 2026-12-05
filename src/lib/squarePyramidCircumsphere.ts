export type SquarePyramidCircumsphere = {
  side: number;
  height: number;
  diagonalHalf: number;
  centerZ: number;
  radius: number;
  sphereBottom: number;
  sphereTop: number;
  centerBelowBase: boolean;
  centerOnBase: boolean;
  progress: number;
};

const finitePositive = (value: number, label: string): number => {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${label}必须为正有限数`);
  return value;
};

/** 正四棱锥外接球：球过锥顶和底面四角，底面中心为 z=0，顶点为 (0,0,h)。 */
export function squarePyramidCircumsphere(side: number, height: number, progress = 1): SquarePyramidCircumsphere {
  const a = finitePositive(side, '底面边长 a');
  const h = finitePositive(height, '垂直高 h');
  const diagonalHalf = a / Math.sqrt(2);
  if (!Number.isFinite(diagonalHalf) || diagonalHalf <= 0) throw new RangeError('底面对角线半长超出可计算的数值范围');
  // t=a²/(4h)；先除以 2√h 再平方，避免 a²、h² 或 4h 的中间溢出。
  const scaledSide = a / (2 * Math.sqrt(h));
  const t = scaledSide * scaledSide;
  const centerZ = h / 2 - t;
  const radius = h / 2 + t;
  if (![centerZ, radius].every(Number.isFinite) || radius <= 0) throw new RangeError('外接球参数超出可计算的数值范围');
  const sphereBottom = centerZ - radius;
  // 理论上圆顶部恰为 h，直接赋值避免大半径与负球心相加的灾难性消去。
  const sphereTop = h;
  if (![sphereBottom, sphereTop].every(Number.isFinite)) throw new RangeError('外接球范围超出可计算的数值范围');
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const centerTolerance = 1e-12 * Math.max(a, h);
  return { side: a, height: h, diagonalHalf, centerZ, radius, sphereBottom, sphereTop, centerBelowBase: centerZ < -centerTolerance, centerOnBase: Math.abs(centerZ) <= centerTolerance, progress: p };
}
