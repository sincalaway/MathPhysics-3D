function assertFinite(value: number, name: string): void {
  if (!Number.isFinite(value)) {
    throw new RangeError(`${name}必须为有限数`);
  }
}

/** The fixed quadratic value model f(x)=x². */
export function quadraticValue(x: number): number {
  assertFinite(x, 'x');
  return x ** 2;
}

/** The secant slope from x=a to x=a+h for h≠0, simplified to 2a+h. */
export function quadraticSecantSlope(a: number, h: number): number {
  assertFinite(a, 'a');
  assertFinite(h, 'h');
  if (h === 0) throw new RangeError('割线步长 h 不能为 0');
  return 2 * a + h;
}

/** The tangent slope f′(a)=2a for f(x)=x². */
export function quadraticTangentSlope(a: number): number {
  assertFinite(a, 'a');
  return 2 * a;
}

/** The tangent line y=2a(x−a)+a² evaluated at x. */
export function quadraticTangentY(a: number, x: number): number {
  assertFinite(a, 'a');
  assertFinite(x, 'x');
  return quadraticTangentSlope(a) * (x - a) + quadraticValue(a);
}
