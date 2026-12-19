import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorSeriesRlcResonanceAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = {
  params: { inductanceH: 0.01, capacitanceF: 0.0001, resistanceOhm: 10, sourceVoltageRmsV: 12, frequencyRatio: 1 },
  progress: 0,
  quality: 'medium',
};
const line = (testId: string) => screen.getByTestId(testId);

describe('高中物理：受迫串联 RLC 正弦稳态与共振动画', () => {
  it('共振时 Xₗ=X꜀、Z=R、电流达到最大且两条归一化波形重合', () => {
    render(<Animation {...base} progress={0.25} />);
    expect(line('senior-series-rlc-resonance-2d')).toHaveAccessibleName(/受迫串联 RLC 正弦稳态与共振图/);
    expect(screen.getByRole('img')).toHaveAccessibleName(/共振：电压与电流同相/);
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-resonant-frequency-hz', '159.154943');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-frequency-hz', '159.154943');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-x-l-ohm', '10.000000');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-x-c-ohm', '10.000000');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-impedance-ohm', '10.000000');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-current-rms-a', '1.200000');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-power-factor', '1.000000');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-average-power-w', '14.400000');
    expect(line('rlc-source-wave')).toHaveAttribute('d', line('rlc-current-wave').getAttribute('d'));
    expect(line('rlc-frequency-readout')).toHaveTextContent('159.155 / 159.155 Hz');
    expect(line('rlc-current-readout')).toHaveTextContent('1.200 / 1.200 A');
    expect(line('rlc-instantaneous-readout')).toHaveTextContent('16.971 V / 1.697 A');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-kvl-error-v', '0.000000000000');
  });

  it('低频呈容性并显示电流超前，高频呈感性并显示电源电压超前', () => {
    const { rerender } = render(<Animation {...base} params={{ ...base.params, frequencyRatio: 0.5 }} progress={0} />);
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-phase-type', 'capacitive');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-net-reactance-ohm', '-15.000000');
    expect(screen.getByRole('img')).toHaveAccessibleName(/相位角 φ=−56\.31 度，容性：电流超前电源电压/);
    expect(document.querySelector('.senior-series-rlc-resonance-note')).toHaveTextContent('容性：电流超前电源电压');

    rerender(<Animation {...base} params={{ ...base.params, frequencyRatio: 2 }} progress={0} />);
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-phase-type', 'inductive');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-net-reactance-ohm', '15.000000');
    expect(screen.getByRole('img')).toHaveAccessibleName(/相位角 φ=\+56\.31 度，感性：电源电压超前电流/);
  });

  it('扫频标记、相位波形光标及相量旋转随频率和周期进度更新', () => {
    const { rerender } = render(<Animation {...base} progress={0} />);
    const stage = line('senior-series-rlc-resonance-2d');
    const initialMarker = line('rlc-resonance-response-point').getAttribute('cx');
    const initialCurrentWave = line('rlc-current-wave').getAttribute('d');
    const initialSourceVector = document.querySelector('.series-rlc-vector-source')?.getAttribute('x2');
    rerender(<Animation {...base} params={{ ...base.params, frequencyRatio: 1.5 }} progress={0.25} />);
    expect(stage).toHaveAttribute('data-frequency-ratio', '1.500000');
    expect(stage).toHaveAttribute('data-frequency-hz', '238.732415');
    expect(line('rlc-resonance-response-point').getAttribute('cx')).not.toBe(initialMarker);
    expect(line('rlc-current-wave').getAttribute('d')).not.toBe(initialCurrentWave);
    expect(document.querySelector('.series-rlc-vector-source')?.getAttribute('x2')).not.toBe(initialSourceVector);
    expect(line('rlc-resonance-wave-cursor')).toHaveAttribute('x1', '305');
    expect(stage).toHaveAttribute('data-time-s', '0.001047198');
    expect(Number(stage.getAttribute('data-kvl-error-v'))).toBeCloseTo(0, 10);
  });

  it('参数缺失时使用默认值，越界演示进度由动画安全夹取', () => {
    const { rerender } = render(<Animation {...base} params={{}} progress={-0.2} />);
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-frequency-ratio', '1.000000');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-phase-progress', '0.000000');
    rerender(<Animation {...base} params={{}} progress={1.2} />);
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-phase-progress', '1.000000');
    expect(line('senior-series-rlc-resonance-2d')).toHaveAttribute('data-time-s', '0.006283185');
  });
});
