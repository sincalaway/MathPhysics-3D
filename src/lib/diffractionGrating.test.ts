import { describe, expect, it } from 'vitest';
import {
  angularSeparationDeg,
  gratingOrder,
  gratingSpacingM,
  localAngularDispersionRadPerM,
  maximumFiniteScreenOrder,
  maximumGeometricOrder,
  normalizedGratingIntensity,
} from './diffractionGrating';

describe('diffraction grating model', () => {
  it('converts line density to grating spacing in SI units', () => {
    expect(gratingSpacingM(500)).toBeCloseTo(2e-6, 15);
    expect(gratingSpacingM(1000)).toBeCloseTo(1e-6, 15);
    expect(() => gratingSpacingM(0)).toThrow(RangeError);
    expect(() => gratingSpacingM(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });

  it('places the zero order on axis and positive/negative orders symmetrically', () => {
    const zero = gratingOrder(0, 500, 550);
    const plus = gratingOrder(2, 500, 550);
    const minus = gratingOrder(-2, 500, 550);
    expect(zero).toMatchObject({ regime: 'propagating', angleDeg: 0 });
    expect(plus.regime).toBe('propagating');
    expect(plus.angleDeg).toBeCloseTo(33.3670129692, 9);
    expect(minus.angleDeg).toBeCloseTo(-plus.angleDeg!, 12);
    expect(() => gratingOrder(1.5, 500, 550)).toThrow(RangeError);
  });

  it('distinguishes a finite-screen order from an exact grazing boundary', () => {
    const grazing = gratingOrder(4, 500, 500);
    expect(grazing.regime).toBe('grazing');
    expect(grazing.angleDeg).toBe(90);
    expect(gratingOrder(-4, 500, 500).angleDeg).toBe(-90);
    expect(maximumGeometricOrder(500, 500)).toBe(4);
    expect(maximumFiniteScreenOrder(500, 500)).toBe(3);
  });

  it('marks orders beyond the propagation condition and returns no real angle', () => {
    const order = gratingOrder(5, 500, 500);
    expect(order.regime).toBe('non-propagating');
    expect(order.sineTheta).toBeGreaterThan(1);
    expect(order.angleDeg).toBeNull();
    expect(order.thetaRad).toBeNull();
    expect(maximumFiniteScreenOrder(1000, 700)).toBe(1);
    expect(gratingOrder(2, 1000, 700).regime).toBe('non-propagating');
  });

  it('calculates the local dispersion only for a propagating non-grazing order', () => {
    expect(localAngularDispersionRadPerM(2, 500, 550)).toBeCloseTo(1.1973686801784993e6, 5);
    expect(localAngularDispersionRadPerM(0, 500, 550)).toBe(0);
    expect(localAngularDispersionRadPerM(4, 500, 500)).toBeNull();
    expect(localAngularDispersionRadPerM(5, 500, 500)).toBeNull();
  });

  it('computes exact angle separation rather than applying the local derivative to a wide interval', () => {
    expect(angularSeparationDeg(1, 500, 500, 500)).toBe(0);
    expect(angularSeparationDeg(1, 500, 500, 600)).toBeCloseTo(2.98009093779, 9);
    expect(angularSeparationDeg(5, 500, 500, 600)).toBeNull();
  });

  it('normalizes principal maxima to one and places N-slit minima between them', () => {
    const firstMaximum = gratingOrder(1, 500, 550);
    expect(firstMaximum.thetaRad).not.toBeNull();
    expect(normalizedGratingIntensity(firstMaximum.thetaRad!, 500, 550, 8)).toBe(1);
    const firstMinimumAngle = Math.asin((550e-9 / gratingSpacingM(500)) / 8);
    expect(normalizedGratingIntensity(firstMinimumAngle, 500, 550, 8)).toBeLessThan(1e-28);
    expect(normalizedGratingIntensity(0, 500, 550, 8)).toBe(1);
    expect(() => normalizedGratingIntensity(0, 500, 550, 0)).toThrow(RangeError);
  });
});
