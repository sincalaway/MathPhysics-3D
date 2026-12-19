import { describe, expect, it } from 'vitest';
import { malusLawState } from './malusLaw';

describe('马吕斯定律', () => {
  it.each([[0, 1], [45, 0.5], [60, 0.25], [90, 0]])('角度 %s° 的透射率为 %s', (angle, fraction) => {
    expect(malusLawState({ incidentIntensity: 100, relativeAngleDeg: angle }).transmissionFraction).toBeCloseTo(fraction, 12);
  });
  it('按入射强度线性缩放，并裁剪角度与非有限输入', () => {
    expect(malusLawState({ incidentIntensity: 80, relativeAngleDeg: 45 }).transmittedIntensity).toBeCloseTo(40, 12);
    expect(malusLawState({ incidentIntensity: Infinity, relativeAngleDeg: 120 })).toMatchObject({ incidentIntensity: 1, angleDeg: 90, transmittedIntensity: 0 });
  });
});
