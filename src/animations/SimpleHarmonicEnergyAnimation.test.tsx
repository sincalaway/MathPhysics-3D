import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SimpleHarmonicEnergyAnimation from './SimpleHarmonicEnergyAnimation';
import { simpleHarmonicEnergyState } from '../lib/simpleHarmonicEnergy';
const base = { params: { amplitudeM: 0.05, massKg: 1, springConstantNPerM: 40 }, quality: 'medium' as const };
describe('简谐运动能量动画', () => {
  it('四分之一周期位于平衡位置且动能最大', () => { render(<SimpleHarmonicEnergyAnimation {...base} progress={0.25} />); const readout = screen.getByTestId('harmonic-energy-readouts'); expect(readout).toHaveTextContent('平衡位置，动能最大'); expect(readout).toHaveTextContent('0.000 m'); expect(readout).toHaveTextContent('0.050 J'); });
  it('四个关键相位机械能守恒', () => { for (const progress of [0, 0.25, 0.5, 0.75, 1]) { const state = simpleHarmonicEnergyState(0.05, 1, 40, progress); expect(state.elasticPotentialJ + state.kineticJ).toBeCloseTo(state.totalEnergyJ, 12); } });
  it('零振幅保持静止、能量为零但周期仍有定义', () => { const state = simpleHarmonicEnergyState(0, 1, 40, 0.5); expect(state.positionM).toBe(0); expect(state.velocityMPerS).toBe(0); expect(state.totalEnergyJ).toBe(0); expect(state.periodS).toBeCloseTo(0.9934588266, 8); render(<SimpleHarmonicEnergyAnimation params={{ amplitudeM: 0, massKg: 1, springConstantNPerM: 40 }} progress={0} quality="medium" />); expect(screen.getByTestId('harmonic-energy-readouts')).toHaveTextContent('0.000 J'); });
  it('参数改变后能量与周期同步更新', () => { render(<SimpleHarmonicEnergyAnimation params={{ amplitudeM: 0.1, massKg: 2, springConstantNPerM: 20 }} progress={0} quality="medium" />); expect(screen.getByTestId('harmonic-energy-readouts')).toHaveTextContent('0.100 J'); expect(screen.getByTestId('harmonic-energy-readouts')).toHaveTextContent('1.987 s'); });
  it('零振幅不显示非零能量条或振动状态', () => { const { container } = render(<SimpleHarmonicEnergyAnimation params={{ amplitudeM: 0, massKg: 1, springConstantNPerM: 40 }} progress={0.25} quality="medium" />); expect(screen.getByTestId('harmonic-energy-readouts')).toHaveTextContent('平衡位置静止，能量为零'); for (const selector of ['.energy-total-bar', '.energy-potential-bar', '.energy-kinetic-bar']) expect(container.querySelector(selector)).toHaveAttribute('width', '0'); });
  it('小但有效的振幅不被固定阈值抹除', () => { const state = simpleHarmonicEnergyState(1e-14, 1, 40, 0); expect(state.positionM).toBe(1e-14); expect(state.elasticPotentialJ).toBeGreaterThan(0); });
  it('接近关键相位不误称精确到达', () => { render(<SimpleHarmonicEnergyAnimation {...base} progress={0.251} />); expect(screen.getByTestId('harmonic-energy-readouts')).toHaveTextContent('能量连续转化中'); expect(screen.getByRole('img')).toHaveAccessibleName(/弹性势能.*动能.*机械能/); });
});
