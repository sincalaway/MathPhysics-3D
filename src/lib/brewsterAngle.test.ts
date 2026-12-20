import { describe, expect, it } from 'vitest';
import { BREWSTER_ANGLE_MATCH_TOLERANCE_DEG, calculateBrewsterAngleState } from './brewsterAngle';

describe('布儒斯特角与折射几何', () => {
  it('空气到冠玻璃默认点符合 Brewster 角、Snell 定律和近似垂直条件', () => {
    const state = calculateBrewsterAngleState({ incidentIndex: 1, transmittedIndex: 1.52, incidenceAngleDeg: 56.659 });
    expect(state.brewsterAngleDeg).toBeCloseTo(56.659292653523, 9);
    expect(state.refractedAngleDeg).toBeCloseTo(33.340580678175, 9);
    expect(state.reflectedAngleDeg).toBe(56.659);
    expect(state.isWithinBrewsterTolerance).toBe(true);
    expect(state.raysApproximatelyPerpendicular).toBe(true);
    expect(state.offsetFromBrewsterDeg).toBeCloseTo(-0.000292653523, 9);
    expect(Math.abs(state.incidenceAngleDeg + (state.refractedAngleDeg ?? 0) - 90)).toBeLessThan(0.001);
  });

  it('空气到水的参考值与 0.001° 输入分辨率相符', () => {
    const state = calculateBrewsterAngleState({ incidentIndex: 1, transmittedIndex: 1.333, incidenceAngleDeg: 53.123 });
    expect(state.brewsterAngleDeg).toBeCloseTo(53.123225760392, 9);
    expect(state.refractedAngleDeg).toBeCloseTo(36.876647185640, 9);
    expect(state.isWithinBrewsterTolerance).toBe(true);
    expect(Math.abs(state.offsetFromBrewsterDeg)).toBeLessThanOrEqual(BREWSTER_ANGLE_MATCH_TOLERANCE_DEG);
  });

  it('直接将计算出的精确角度传回时，几何和条件相符', () => {
    const exactAngle = calculateBrewsterAngleState({ incidentIndex: 1, transmittedIndex: 1.52, incidenceAngleDeg: 0 }).brewsterAngleDeg;
    const state = calculateBrewsterAngleState({ incidentIndex: 1, transmittedIndex: 1.52, incidenceAngleDeg: exactAngle });
    expect(state.offsetFromBrewsterDeg).toBe(0);
    expect(state.isWithinBrewsterTolerance).toBe(true);
    expect(state.raysApproximatelyPerpendicular).toBe(true);
  });

  it('反射角始终等于入射角，偏离 Brewster 角时不声称达到偏振条件', () => {
    const state = calculateBrewsterAngleState({ incidentIndex: 1, transmittedIndex: 1.52, incidenceAngleDeg: 40 });
    expect(state.reflectedAngleDeg).toBe(40);
    expect(state.refractedAngleDeg).toBeGreaterThan(0);
    expect(state.isWithinBrewsterTolerance).toBe(false);
    expect(state.raysApproximatelyPerpendicular).toBe(false);
  });

  it('同折射率界面不误报存在 Brewster 反射偏振条件', () => {
    const state = calculateBrewsterAngleState({ incidentIndex: 1.5, transmittedIndex: 1.5, incidenceAngleDeg: 45 });
    expect(state.hasInterfaceContrast).toBe(false);
    expect(state.isWithinBrewsterTolerance).toBe(false);
  });

  it('较高折射率侧入射超过临界角时标记全反射，不伪造折射角', () => {
    const state = calculateBrewsterAngleState({ incidentIndex: 1.5, transmittedIndex: 1, incidenceAngleDeg: 60 });
    expect(state.totalInternalReflection).toBe(true);
    expect(state.refractedAngleDeg).toBeNull();
    expect(state.isWithinBrewsterTolerance).toBe(false);
  });

  it('将非有限或非正输入收敛到安全默认值并将入射角限制在几何范围', () => {
    expect(calculateBrewsterAngleState({ incidentIndex: 0, transmittedIndex: Number.NaN, incidenceAngleDeg: Number.POSITIVE_INFINITY })).toMatchObject({
      incidentIndex: 1,
      transmittedIndex: 1.52,
      incidenceAngleDeg: 0,
      reflectedAngleDeg: 0,
    });
    expect(calculateBrewsterAngleState({ incidentIndex: 1, transmittedIndex: 1.52, incidenceAngleDeg: 100 }).incidenceAngleDeg).toBe(90);
  });
});
