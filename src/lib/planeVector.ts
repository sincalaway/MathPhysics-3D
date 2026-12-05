export type Vector2 = { x: number; y: number };

export function dotProduct(u: Vector2, v: Vector2): number {
  return u.x * v.x + u.y * v.y;
}

export function vectorMagnitude(vector: Vector2): number {
  return Math.hypot(vector.x, vector.y);
}

export function vectorAngleDegrees(u: Vector2, v: Vector2): number | null {
  const product = vectorMagnitude(u) * vectorMagnitude(v);
  if (product === 0) return null;
  // 对演示中的整数分量，行列式为零可精确识别共线；避免 acos 舍入误报锐角或钝角。
  if (u.x * v.y === u.y * v.x) return dotProduct(u, v) > 0 ? 0 : 180;
  const ratio = Math.max(-1, Math.min(1, dotProduct(u, v) / product));
  return Math.acos(ratio) * 180 / Math.PI;
}

export function arePerpendicular(u: Vector2, v: Vector2): boolean {
  return vectorMagnitude(u) !== 0 && vectorMagnitude(v) !== 0 && dotProduct(u, v) === 0;
}
