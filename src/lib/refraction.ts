export type RefractionState =
  | { valid: true; n1: number; n2: number; incidentAngle: number; sine2: number; refractedAngle: number | null; criticalAngle: number | null; totalInternalReflection: boolean }
  | { valid: false; reason: string };

const EPSILON = 1e-12;

export function refractionState(n1: number, n2: number, incidentAngle: number): RefractionState {
  if (![n1, n2, incidentAngle].every(Number.isFinite)) return { valid: false, reason: '参数必须是有限数值' };
  if (n1 < 1 || n1 > 1.7 || n2 < 1 || n2 > 1.7) return { valid: false, reason: '折射率必须在 1–1.7 范围内' };
  if (incidentAngle < 0 || incidentAngle > 90) return { valid: false, reason: '入射角必须在 0°–90° 范围内' };

  const radians = incidentAngle * Math.PI / 180;
  const sine2 = (n1 / n2) * Math.sin(radians);
  const criticalAngle = n1 > n2 ? Math.asin(n2 / n1) * 180 / Math.PI : null;
  if (sine2 > 1 + EPSILON) return { valid: true, n1, n2, incidentAngle, sine2, refractedAngle: null, criticalAngle, totalInternalReflection: true };
  const clamped = Math.max(-1, Math.min(1, sine2));
  return { valid: true, n1, n2, incidentAngle, sine2, refractedAngle: Math.asin(clamped) * 180 / Math.PI, criticalAngle, totalInternalReflection: false };
}
