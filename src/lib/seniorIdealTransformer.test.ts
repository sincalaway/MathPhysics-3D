import { describe, expect, it } from 'vitest';
import { seniorIdealTransformerState } from './seniorIdealTransformer';

describe('ideal transformer RMS model', () => {
  it('derives voltage, inverse current ratio, and equal power for the default step-down case', () => {
    const state = seniorIdealTransformerState(200, 25, 120, 12);

    expect(state).toMatchObject({
      turnsRatio: 0.125,
      secondaryVoltageRmsV: 15,
      secondaryCurrentRmsA: 1.25,
      primaryCurrentRmsA: 0.15625,
      inputPowerW: 18.75,
      outputPowerW: 18.75,
      mode: 'step-down',
    });
    expect(state.powerBalanceErrorW).toBeCloseTo(0, 12);
    expect(state.secondaryVoltageRmsV / 120).toBe(state.turnsRatio);
    expect(state.secondaryCurrentRmsA / state.primaryCurrentRmsA).toBeCloseTo(8, 12);
  });

  it('raises secondary voltage and lowers its current relative to the primary for a step-up case', () => {
    const state = seniorIdealTransformerState(40, 100, 120, 24);

    expect(state).toMatchObject({
      turnsRatio: 2.5,
      secondaryVoltageRmsV: 300,
      secondaryCurrentRmsA: 12.5,
      primaryCurrentRmsA: 31.25,
      inputPowerW: 3750,
      outputPowerW: 3750,
      mode: 'step-up',
    });
    expect(state.secondaryCurrentRmsA / state.primaryCurrentRmsA).toBeCloseTo(0.4, 12);
  });

  it('keeps voltage and current unchanged for equal turns', () => {
    const state = seniorIdealTransformerState(80, 80, 24, 12);

    expect(state.turnsRatio).toBe(1);
    expect(state.secondaryVoltageRmsV).toBe(24);
    expect(state.secondaryCurrentRmsA).toBe(2);
    expect(state.primaryCurrentRmsA).toBe(2);
    expect(state.mode).toBe('one-to-one');
  });

  it.each([
    [0, 20, 120, 12],
    [20, -1, 120, 12],
    [20.5, 25, 120, 12],
    [20, 25, 0, 12],
    [20, 25, Number.POSITIVE_INFINITY, 12],
    [20, 25, 120, 0],
    [20, 25, 120, Number.NaN],
  ])('rejects invalid inputs %s', (primaryTurns, secondaryTurns, primaryVoltage, loadResistance) => {
    expect(() => seniorIdealTransformerState(primaryTurns, secondaryTurns, primaryVoltage, loadResistance)).toThrow(RangeError);
  });

  it('rejects parameter combinations that overflow a derived result', () => {
    expect(() => seniorIdealTransformerState(1, Number.MAX_SAFE_INTEGER, Number.MAX_VALUE, 1)).toThrow(RangeError);
  });
});
