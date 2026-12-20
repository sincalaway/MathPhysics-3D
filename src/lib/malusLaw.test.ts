import { describe, expect, it } from 'vitest';
import { malusLawState } from './malusLaw';

describe('马吕斯定律', () => {
  it.each([[0, 1], [45, 0.5], [60, 0.25], [90, 0]])('角度 %s° 的透射率为 %s', (angle, fraction) => {
    expect(malusLawState({ incidentIntensity: 100, relativeAngleDeg: angle }).transmissionFraction).toBeCloseTo(fraction, 12);
  });
  it('按入射强度线性缩放，并裁剪角度与非有限输入', () => {
    expect(malusLawState({ incidentIntensity: 80, relativeAngleDeg: 45 }).transmittedIntensity).toBeCloseTo(40, 12);
    expect(malusLawState({ incidentIntensity: Infinity, relativeAngleDeg: 120 })).toMatchObject({ incidentIntensity: 1, relativeAngleDeg: 90, angleDeg: 90, transmittedIntensity: 0 });
  });
  it('规范化角度读数并稳定处理正交边界的邻近值', () => {
    const nearCrossed = malusLawState({ incidentIntensity: 100, relativeAngleDeg: 89.9999 });
    expect(nearCrossed.relativeAngleDeg).toBe(89.9999);
    expect(nearCrossed.transmissionFraction).toBeGreaterThan(0);
    expect(malusLawState({ incidentIntensity: 100, relativeAngleDeg: 90 }).transmissionFraction).toBe(0);
    expect(malusLawState({ incidentIntensity: -5, relativeAngleDeg: 120 })).toMatchObject({ incidentIntensity: 0, relativeAngleDeg: 90, angleDeg: 90, transmittedIntensity: 0 });
  });
});
