export type Complex = { real: number; imaginary: number };

export function conjugate(z: Complex): Complex {
  return { real: z.real, imaginary: -z.imaginary };
}

export function magnitude(z: Complex): number {
  return Math.hypot(z.real, z.imaginary);
}

export function formatComplex(z: Complex): string {
  const { real, imaginary } = z;
  if (real === 0 && imaginary === 0) return '0';
  if (imaginary === 0) return String(real);
  if (real === 0) {
    if (imaginary === 1) return 'i';
    if (imaginary === -1) return '-i';
    return `${imaginary}i`;
  }
  const imaginaryTerm = Math.abs(imaginary) === 1
    ? 'i'
    : `${Math.abs(imaginary)}i`;
  return `${real}${imaginary > 0 ? '+' : '-'}${imaginaryTerm}`;
}

export function classifyComplex(z: Complex): '零' | '纯实数' | '纯虚数' | '一般复数' {
  if (z.real === 0 && z.imaginary === 0) return '零';
  if (z.imaginary === 0) return '纯实数';
  if (z.real === 0) return '纯虚数';
  return '一般复数';
}
