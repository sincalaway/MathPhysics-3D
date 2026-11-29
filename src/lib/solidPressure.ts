export type SolidPressureState = {
  normalForceN: number;
  contactAreaCm2: number;
  contactAreaM2: number;
  pressurePa: number;
};

/** Average pressure from a non-negative normal force and positive contact area. */
export function solidPressureState(normalForceN: number, contactAreaCm2: number): SolidPressureState {
  if (!Number.isFinite(normalForceN) || normalForceN < 0
    || !Number.isFinite(contactAreaCm2) || contactAreaCm2 <= 0) {
    throw new RangeError('垂直受力必须是非负有限数值，接触面积必须是正有限数值');
  }
  const contactAreaM2 = contactAreaCm2 * 1e-4;
  if (!Number.isFinite(contactAreaM2) || contactAreaM2 <= 0) {
    throw new RangeError('接触面积无法转换为有限的平方米数值');
  }
  const pressurePa = normalForceN / contactAreaM2;
  if (!Number.isFinite(pressurePa)) {
    throw new RangeError('压强结果超出有限数值范围');
  }
  return { normalForceN, contactAreaCm2, contactAreaM2, pressurePa };
}
