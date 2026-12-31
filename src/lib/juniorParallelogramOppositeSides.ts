export type Point2D = { x: number; y: number };

export type JuniorParallelogramOppositeSidesState = {
  vertices: { A: Point2D; B: Point2D; C: Point2D; D: Point2D };
  diagonalBD: number;
  sideAB: number;
  sideCD: number;
  sideAD: number;
  sideBC: number;
};

/**
 * Construct a non-degenerate parallelogram with AB horizontal and AD=(shear,height).
 * Coordinates and lengths are illustrative geometry parameters, not theorem limits.
 */
export function computeJuniorParallelogramOppositeSides(
  width: number,
  height: number,
  shear: number,
): JuniorParallelogramOppositeSidesState {
  if (!Number.isFinite(width) || width <= 0) throw new RangeError('width must be finite and greater than zero');
  if (!Number.isFinite(height) || height <= 0) throw new RangeError('height must be finite and greater than zero');
  if (!Number.isFinite(shear)) throw new RangeError('shear must be finite');

  const A = { x: 0, y: 0 };
  const B = { x: width, y: 0 };
  const D = { x: shear, y: height };
  const C = { x: width + shear, y: height };
  const sideAD = Math.hypot(shear, height);
  const diagonalBD = Math.hypot(D.x - B.x, D.y - B.y);
  const values = [sideAD, diagonalBD, width + shear];
  if (!values.every(Number.isFinite)) throw new RangeError('parallelogram geometry must remain finite');

  return {
    vertices: { A, B, C, D },
    diagonalBD,
    sideAB: width,
    sideCD: width,
    sideAD,
    sideBC: sideAD,
  };
}
