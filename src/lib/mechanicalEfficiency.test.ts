import { describe, expect, it } from 'vitest';
import { mechanicalEfficiencyState } from './mechanicalEfficiency';

describe('mechanicalEfficiencyState', () => {
  it('按斜面恒速提升计算推力、输入功、有用功、等效损耗功和效率', () => {
    const state = mechanicalEfficiencyState(30, 2, 5, 5);
    expect(state.effortForceN).toBe(17);
    expect(state.inputWorkJ).toBe(85);
    expect(state.usefulWorkJ).toBe(60);
    expect(state.lossWorkJ).toBe(25);
    expect(state.efficiencyPercent).toBeCloseTo((60 / 85) * 100, 10);
  });

  it('零等效阻力对应理想无损边界 100%，正阻力使效率低于 100%', () => {
    const ideal = mechanicalEfficiencyState(30, 2, 5, 0);
    expect(ideal.effortForceN).toBe(12);
    expect(ideal.inputWorkJ).toBe(60);
    expect(ideal.usefulWorkJ).toBe(60);
    expect(ideal.lossWorkJ).toBe(0);
    expect(ideal.efficiencyPercent).toBe(100);

    const lossy = mechanicalEfficiencyState(30, 2, 5, 10);
    expect(lossy.lossWorkJ).toBe(50);
    expect(lossy.efficiencyPercent).toBeLessThan(100);
    expect(lossy.efficiencyPercent).toBeGreaterThan(0);
  });

  it('阻力增加会增加输入功和等效损耗、降低效率；改用不同斜面长度仍按 Gh 计算有用功', () => {
    const gentle = mechanicalEfficiencyState(40, 2, 8, 5);
    const steep = mechanicalEfficiencyState(40, 2, 4, 5);
    expect(gentle.usefulWorkJ).toBe(80);
    expect(steep.usefulWorkJ).toBe(80);
    expect(gentle.lossWorkJ).toBe(40);
    expect(steep.lossWorkJ).toBe(20);
    expect(gentle.efficiencyPercent).toBeLessThan(steep.efficiencyPercent);
  });

  it('拒绝零/负高度、退化竖直路径、负阻力、非有限数与数值溢出', () => {
    expect(() => mechanicalEfficiencyState(30, 0, 5, 0)).toThrow(RangeError);
    expect(() => mechanicalEfficiencyState(30, 2, 2, 0)).toThrow(/s>h/);
    expect(() => mechanicalEfficiencyState(30, 2, 5, -1)).toThrow(/R≥0/);
    expect(() => mechanicalEfficiencyState(Number.NaN, 2, 5, 0)).toThrow(/有限数值/);
    expect(() => mechanicalEfficiencyState(Number.MAX_VALUE, Number.MAX_VALUE / 2, Number.MAX_VALUE, 0)).toThrow(/有限数值范围/);
  });
});
