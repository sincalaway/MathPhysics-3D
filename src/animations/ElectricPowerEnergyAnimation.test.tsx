import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ElectricPowerEnergyAnimation from './ElectricPowerEnergyAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('直流电功率与电能专属 SVG 动画', () => {
  it('默认显示理想直流欧姆负载的电流、功率、电能和 Wh/kWh 换算', () => {
    render(<ElectricPowerEnergyAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /直流电功率与电能示意.*电流 0\.300 安培.*电阻吸收功率 1\.80 瓦.*电阻吸收电能 108 焦耳/ })).toBeInTheDocument();
    expect(screen.getByTestId('electric-power-energy-readout')).toHaveTextContent('0.300 A');
    expect(screen.getByTestId('electric-power-energy-readout')).toHaveTextContent('1.80 W');
    expect(screen.getByTestId('electric-power-energy-readout')).toHaveTextContent('108 J');
    expect(screen.getByTestId('electric-power-energy-conversion')).toHaveTextContent('108 J = 0.0300 Wh = 0.0000300 kWh');
    expect(screen.getByTestId('electric-power-energy-step')).toHaveTextContent('第 1 步 / 3');
  });

  it('参数变化联动更新电流、功率、两分钟秒换算和累计电能', () => {
    const { rerender } = render(<ElectricPowerEnergyAnimation {...baseProps} params={{ voltage: 12, resistance: 30, durationMinutes: 2 }} />);
    expect(screen.getByTestId('electric-power-energy-readout')).toHaveTextContent('0.400 A');
    expect(screen.getByTestId('electric-power-energy-readout')).toHaveTextContent('4.80 W');
    expect(screen.getByTestId('electric-power-energy-readout')).toHaveTextContent('2 min（120 s）');
    expect(screen.getByTestId('electric-power-energy-readout')).toHaveTextContent('576 J');
    expect(screen.getByTestId('electric-power-energy-conversion')).toHaveTextContent('576 J = 0.160 Wh = 0.000160 kWh');

    rerender(<ElectricPowerEnergyAnimation {...baseProps} params={{ voltage: 6, resistance: 20, durationMinutes: 10 }} progress={0.8} />);
    expect(screen.getByTestId('electric-power-energy-readout')).toHaveTextContent('1,080 J');
    expect(screen.getByTestId('electric-power-energy-step')).toHaveTextContent('第 3 步 / 3');
  });

  it('显示的替代功率式明确限定于恒定欧姆电阻', () => {
    render(<ElectricPowerEnergyAnimation {...baseProps} params={{ voltage: 6, resistance: 20, durationMinutes: 1 }} progress={0.5} />);
    expect(screen.getByTestId('electric-power-energy-step')).toHaveTextContent('I²R 与 U²/R 仅用于本欧姆电阻');
    expect(screen.getByRole('img', { name: /常规电流方向/ })).toBeInTheDocument();
  });
});
