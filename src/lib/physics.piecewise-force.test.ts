import { describe, expect, it } from 'vitest';
import { piecewiseForceWorkState } from './physics.piecewise-force';

const defaults = [4, -2, -8, -8] as const;

describe('piecewiseForceWorkState 三段分段线性有符号力', () => {
  it('默认值按三段梯形代数面积累计，并在请求位移前首次停止', () => {
    const mid = piecewiseForceWorkState(2, 3, defaults, 6, 0.5);
    expect(mid.requestedDisplacement).toBe(3);
    expect(mid.displacement).toBe(3);
    expect(mid.work).toBeCloseTo(-1.5);
    expect(mid.kineticEnergy).toBeCloseTo(7.5);
    expect(mid.speed).toBeCloseTo(Math.sqrt(7.5));
    expect(mid.stopped).toBe(false);

    const end = piecewiseForceWorkState(2, 3, defaults, 6, 1);
    expect(end.requestedDisplacement).toBe(6);
    expect(end.displacement).toBeCloseTo(4.125, 10);
    expect(end.stoppingDisplacement).toBeCloseTo(4.125, 10);
    expect(end.work).toBe(-9);
    expect(end.kineticEnergy).toBe(0);
    expect(end.speed).toBe(0);
    expect(end.stopped).toBe(true);
  });

  it('先下降后回升的 K 曲线在力零点前取首根，而不是较晚根', () => {
    const state = piecewiseForceWorkState(2, 1, [-4, 4, 4, 4], 6, 0.5);
    const firstRoot = 1 - Math.SQRT1_2;
    expect(state.stopped).toBe(true);
    expect(state.stoppingDisplacement).toBeCloseTo(firstRoot, 10);
    expect(state.displacement).toBeCloseTo(firstRoot, 10);
    expect(state.kineticEnergy).toBe(0);
  });

  it('当 K 极小值恰为零时停在力过零点；极小值为正时全程不停', () => {
    const tangent = piecewiseForceWorkState(1, 2, [-4, 4, 4, 4], 6, 1);
    expect(tangent.stopped).toBe(true);
    expect(tangent.stoppingDisplacement).toBeCloseTo(1, 10);
    expect(tangent.forceAtDisplacementN).toBeCloseTo(0, 10);

    const positiveMinimum = piecewiseForceWorkState(1, 3, [-4, 4, 4, 4], 6, 1);
    expect(positiveMinimum.stopped).toBe(false);
    expect(positiveMinimum.stoppingDisplacement).toBeNull();
    expect(positiveMinimum.kineticEnergy).toBeGreaterThan(0);
  });

  it('由正力转负力后，在下降支路找到第一个停止点', () => {
    const state = piecewiseForceWorkState(1, 1, [4, -4, -4, -4], 3, 1);
    expect(state.stopped).toBe(true);
    expect(state.stoppingDisplacement).toBeCloseTo(1.125, 10);
    expect(state.work).toBe(-0.5);
    expect(state.kineticEnergy).toBe(0);
  });

  it('逐段边界处功和节点力连续，三段完整面积分别累计', () => {
    const firstBoundary = piecewiseForceWorkState(1, 2, [2, 4, 6, 8], 6, 1 / 3);
    const secondBoundary = piecewiseForceWorkState(1, 2, [2, 4, 6, 8], 6, 2 / 3);
    const end = piecewiseForceWorkState(1, 2, [2, 4, 6, 8], 6, 1);
    expect(firstBoundary.displacement).toBe(2);
    expect(firstBoundary.work).toBe(6);
    expect(firstBoundary.forceAtDisplacementN).toBe(4);
    expect(secondBoundary.displacement).toBe(4);
    expect(secondBoundary.work).toBe(16);
    expect(secondBoundary.forceAtDisplacementN).toBe(6);
    expect(end.work).toBe(30);
    expect(end.forceAtDisplacementN).toBe(8);
  });

  it('在段末 K 恰为零时将停止点定位到共享节点且不累计后续功', () => {
    const justBefore = piecewiseForceWorkState(1, 1, [0, -1, -1, -1], 3, (1 - 1e-6) / 3);
    expect(justBefore.stopped).toBe(false);
    expect(justBefore.displacement).toBeCloseTo(0.999999, 7);
    const atBoundary = piecewiseForceWorkState(1, 1, [0, -1, -1, -1], 3, 1 / 3);
    const beyond = piecewiseForceWorkState(1, 1, [0, -1, -1, -1], 3, 1);
    for (const state of [atBoundary, beyond]) {
      expect(state.stopped).toBe(true);
      expect(state.stoppingDisplacement).toBe(1);
      expect(state.displacement).toBe(1);
      expect(state.work).toBe(-0.5);
      expect(state.kineticEnergy).toBe(0);
    }
  });

  it('请求位置尚未到停点时只积分可达请求位置', () => {
    const state = piecewiseForceWorkState(2, 3, defaults, 6, 0.6);
    expect(state.stoppingDisplacement).toBeCloseTo(4.125, 10);
    expect(state.requestedDisplacement).toBeCloseTo(3.6);
    expect(state.displacement).toBe(state.requestedDisplacement);
    expect(state.stopped).toBe(false);
    expect(state.kineticEnergy).toBeCloseTo(state.initialKineticEnergy + state.work);
  });

  it('全零力与零端点力均保持有限值、零功且不伪造停止点', () => {
    const zero = piecewiseForceWorkState(3, 2, [0, 0, 0, 0], 6, 1);
    expect(zero.work).toBe(0);
    expect(zero.stoppingDisplacement).toBeNull();
    expect(zero.kineticEnergy).toBe(zero.initialKineticEnergy);
    expect(zero.speed).toBe(2);
    expect(zero.stopped).toBe(false);

    const endpointZero = piecewiseForceWorkState(1, 2, [0, 2, 0, -2], 6, 1 / 3);
    expect(endpointZero.forceAtDisplacementN).toBe(2);
    expect(endpointZero.work).toBeCloseTo(2);
  });

  it('拒绝非正值、超范围进度、非有限输入和数值溢出', () => {
    expect(() => piecewiseForceWorkState(0, 1, defaults, 6, 0)).toThrow(RangeError);
    expect(() => piecewiseForceWorkState(1, 0, defaults, 6, 0)).toThrow(RangeError);
    expect(() => piecewiseForceWorkState(1, 1, defaults, 0, 0)).toThrow(RangeError);
    expect(() => piecewiseForceWorkState(1, 1, defaults, 6, -0.01)).toThrow(RangeError);
    expect(() => piecewiseForceWorkState(1, 1, defaults, 6, 1.01)).toThrow(RangeError);
    expect(() => piecewiseForceWorkState(1, 1, [0, Number.NaN, 0, 0], 6, 0)).toThrow(RangeError);
    expect(() => piecewiseForceWorkState(1, 1, [0, Number.POSITIVE_INFINITY, 0, 0], 6, 0)).toThrow(RangeError);
    expect(() => piecewiseForceWorkState(1e308, 2, [0, 0, 0, 0], 6, 1)).toThrow(RangeError);
    expect(() => piecewiseForceWorkState(1, 1, [1e308, 1e308, 1e308, 1e308], 6, 1)).toThrow(RangeError);
  });
});
