import { describe, expect, it } from 'vitest';
import { seniorPointChargePotentialEnergyState } from './seniorPointChargePotentialEnergy';

describe('seniorPointChargePotentialEnergyState', () => {
  it('converts μC and cm to SI and computes potential and pair energy', () => {
    const state = seniorPointChargePotentialEnergyState(2, 1, 30);
    expect(state.sourceChargeC).toBe(2e-6);
    expect(state.testChargeC).toBe(1e-6);
    expect(state.distanceM).toBeCloseTo(0.3, 15);
    expect(state.potentialV).toBeCloseTo(59917.01194866667, 8);
    expect(state.potentialEnergyJ).toBeCloseTo(0.05991701194866667, 12);
    expect(state.potentialSign).toBe('positive');
    expect(state.energySign).toBe('positive');
  });

  it('uses the source-charge sign for V and the product Qq for U', () => {
    const negativeSource = seniorPointChargePotentialEnergyState(-3, 1, 20);
    expect(negativeSource.potentialV).toBeCloseTo(-134813.2768845, 8);
    expect(negativeSource.potentialEnergyJ).toBeCloseTo(-0.1348132768845, 12);
    expect(negativeSource.potentialSign).toBe('negative');
    expect(negativeSource.energySign).toBe('negative');

    const oppositeCharges = seniorPointChargePotentialEnergyState(2, -1, 30);
    expect(oppositeCharges.potentialV).toBeCloseTo(59917.01194866667, 8);
    expect(oppositeCharges.potentialEnergyJ).toBeCloseTo(-0.05991701194866667, 12);
    expect(oppositeCharges.potentialSign).toBe('positive');
    expect(oppositeCharges.energySign).toBe('negative');
  });

  it('halves both V and U when separation doubles with charges unchanged', () => {
    const near = seniorPointChargePotentialEnergyState(2, 1, 30);
    const far = seniorPointChargePotentialEnergyState(2, 1, 60);
    expect(far.potentialV).toBeCloseTo(near.potentialV / 2, 10);
    expect(far.potentialEnergyJ).toBeCloseTo(near.potentialEnergyJ / 2, 12);
  });

  it('keeps V independent of q and returns zero U for a zero test charge', () => {
    const zeroTestCharge = seniorPointChargePotentialEnergyState(2, 0, 30);
    expect(zeroTestCharge.potentialV).toBeCloseTo(59917.01194866667, 8);
    expect(zeroTestCharge.potentialEnergyJ).toBe(0);
    expect(zeroTestCharge.energySign).toBe('zero');
  });

  it('returns zero potential and energy for a zero source charge', () => {
    expect(seniorPointChargePotentialEnergyState(0, -3, 30)).toMatchObject({
      potentialV: 0,
      potentialEnergyJ: 0,
      potentialSign: 'zero',
      energySign: 'zero',
    });
  });

  it.each([
    [Number.NaN, 1, 30],
    [1, Number.POSITIVE_INFINITY, 30],
    [1, 1, 0],
    [1, 1, -1],
    [1, 1e308, 1e-302],
    [1e308, 1, 30],
  ])('rejects invalid inputs or non-finite results: Q=%s μC, q=%s μC, r=%s cm', (source, test, distance) => {
    expect(() => seniorPointChargePotentialEnergyState(source, test, distance)).toThrow(RangeError);
  });
});
