import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorIdealGasStateEquationAnimation from './SeniorIdealGasStateEquationAnimation';

const defaults = { targetTemperatureK: 450, targetVolumeL: 15 };
const renderAnimation = (params: Record<string, number> = {}, progress = 0) => render(<SeniorIdealGasStateEquationAnimation params={{ ...defaults, ...params }} progress={progress} quality="medium" />);

describe('理想气体状态方程专属动画', () => {
  it('默认显示参考态、固定气体量与绝对压强', () => {
    renderAnimation();
    const stage = screen.getByTestId('ideal-gas-stage');
    expect(stage).toHaveAttribute('data-reference-pressure-kpa', '124.716939');
    expect(stage).toHaveAttribute('data-current-temperature-k', '300.000');
    expect(stage).toHaveAttribute('data-current-volume-l', '10.000');
    expect(stage).toHaveAttribute('data-amount-mol', '0.50');
    expect(screen.getByTestId('ideal-gas-readouts')).toHaveTextContent('124.72 kPa');
    expect(screen.getByRole('img', { name: /温度 300 K、体积 10\.0 L、绝对压强 124\.72 kPa/ })).toBeInTheDocument();
  });

  it('状态进度驱动活塞与温度、体积、压强和 pV/T 读数', () => {
    const { rerender } = renderAnimation({}, 0);
    const initialPiston = screen.getByTestId('ideal-gas-current-chamber').getAttribute('data-volume-l');
    rerender(<SeniorIdealGasStateEquationAnimation params={defaults} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('ideal-gas-stage')).toHaveAttribute('data-current-temperature-k', '375.000');
    expect(screen.getByTestId('ideal-gas-stage')).toHaveAttribute('data-current-volume-l', '12.500');
    expect(screen.getByTestId('ideal-gas-stage')).toHaveAttribute('data-current-pressure-kpa', '124.716939');
    expect(screen.getByTestId('ideal-gas-current-chamber').getAttribute('data-volume-l')).not.toBe(initialPiston);
    expect(screen.getByTestId('ideal-gas-readouts')).toHaveTextContent('4.1572 J/K');
  });

  it('到达状态 2 后保持 pV/T=nR，改变目标状态立即重算压强', () => {
    const { rerender } = renderAnimation({}, 1);
    expect(screen.getByTestId('ideal-gas-stage')).toHaveAttribute('data-current-temperature-k', '450.000');
    expect(screen.getByTestId('ideal-gas-stage')).toHaveAttribute('data-current-volume-l', '15.000');
    expect(screen.getByTestId('ideal-gas-stage')).toHaveAttribute('data-pv-over-t-j-per-k', '4.157231309');
    rerender(<SeniorIdealGasStateEquationAnimation params={{ targetTemperatureK: 450, targetVolumeL: 10 }} progress={1} quality="medium" />);
    expect(Number(screen.getByTestId('ideal-gas-stage').getAttribute('data-current-pressure-kpa'))).toBeGreaterThan(124.716939);
  });

  it('说明进度插值不等于真实过程，并暴露可键盘聚焦的舞台', () => {
    renderAnimation();
    expect(screen.getByText(/不指定热力学过程、不计算热量或功/)).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /理想气体状态方程交互舞台/ })).toHaveAttribute('tabindex', '0');
  });
});
