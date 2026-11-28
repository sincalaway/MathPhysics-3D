export type QuadraticClassification = 'quadratic' | 'linear' | 'constant';
export type RealRootSet = 'none' | 'finite' | 'all-real';

export type QuadraticModel = {
  a: number;
  b: number;
  c: number;
  classification: QuadraticClassification;
  discriminant: number | null;
  vertex: { x: number; y: number } | null;
  axisOfSymmetry: number | null;
  realRoots: number[];
  rootSet: RealRootSet;
  yIntercept: number;
};

const EPSILON = 1e-10;

export function quadraticValue(a: number, b: number, c: number, x: number): number {
  return a * x * x + b * x + c;
}

export function quadraticModel(a: number, b: number, c: number): QuadraticModel {
  if (Math.abs(a) <= EPSILON) {
    if (Math.abs(b) <= EPSILON) {
      return { a, b, c, classification: 'constant', discriminant: null, vertex: null, axisOfSymmetry: null, realRoots: [], rootSet: c === 0 ? 'all-real' : 'none', yIntercept: c };
    }
    return { a, b, c, classification: 'linear', discriminant: null, vertex: null, axisOfSymmetry: null, realRoots: [-c / b], rootSet: 'finite', yIntercept: c };
  }

  const discriminant = b * b - 4 * a * c;
  const axisX = -b / (2 * a);
  const vertex = { x: axisX, y: quadraticValue(a, b, c, axisX) };
  let realRoots: number[] = [];
  let rootSet: RealRootSet = 'none';
  if (discriminant > EPSILON) {
    const rootGap = Math.sqrt(discriminant);
    realRoots = [(-b - rootGap) / (2 * a), (-b + rootGap) / (2 * a)].sort((left, right) => left - right);
    rootSet = 'finite';
  } else if (Math.abs(discriminant) <= EPSILON) {
    realRoots = [axisX];
    rootSet = 'finite';
  }
  return { a, b, c, classification: 'quadratic', discriminant, vertex, axisOfSymmetry: axisX, realRoots, rootSet, yIntercept: c };
}
