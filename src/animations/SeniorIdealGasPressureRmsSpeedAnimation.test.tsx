import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorIdealGasPressureRmsSpeedAnimation from './SeniorIdealGasPressureRmsSpeedAnimation';

const defaults = { temperatureK: 300, molarMassGPerMol: 28, volumeL: 10 };
const renderAnimation = (params: Record<string, number> = {}, progress = 0) => render(<SeniorIdealGasPressureRmsSpeedAnimation params={{ ...defaults, ...params }} progress={progress} quality="medium" />);

describe('理想气体压强与方均根速率专属动画', () => {
  it('默认展示 SI 单位换算结果和宏观/微观一致的压强', () => {
    renderAnimation();
    const stage = screen.getByTestId('rms-speed-stage');
    expect(stage).toHaveAttribute('data-rms-speed-m-per-s', '516.962846');
    expect(stage).toHaveAttribute('data-density-kg-per-m3', '1.400000');
    expect(stage).toHaveAttribute('data-pressure-kinetic-kpa', '124.716939');
    expect(stage).toHaveAttribute('data-pressure-ideal-gas-kpa', '124.716939');
    expect(stage).toHaveAttribute('data-mean-translational-kinetic-energy-j', '6.212920500e-21');
    expect(screen.getByTestId('rms-speed-readouts')).toHaveTextContent('516.96 m/s');
    expect(screen.getByTestId('rms-speed-readouts')).toHaveTextContent('6.213×10⁻²¹ J/分子');
    expect(screen.getByRole('img', { name: /方均根速率不是平均速率或最概然速率/ })).toBeInTheDocument();
  });

  it('温度、摩尔质量和体积参数更新速率、密度与压强', () => {
    const { rerender } = renderAnimation();
    rerender(<SeniorIdealGasPressureRmsSpeedAnimation params={{ ...defaults, temperatureK: 600 }} progress={0} quality="medium" />);
    const hotter = screen.getByTestId('rms-speed-stage');
    expect(hotter).toHaveAttribute('data-rms-speed-m-per-s', '731.095868');
    expect(hotter).toHaveAttribute('data-pressure-kinetic-kpa', '249.433879');

    rerender(<SeniorIdealGasPressureRmsSpeedAnimation params={{ ...defaults, temperatureK: 600, molarMassGPerMol: 4 }} progress={0} quality="medium" />);
    const lighterGas = screen.getByTestId('rms-speed-stage');
    expect(lighterGas).toHaveAttribute('data-rms-speed-m-per-s', '1934.297851');
    expect(lighterGas).toHaveAttribute('data-pressure-kinetic-kpa', '249.433879');
    expect(lighterGas).toHaveAttribute('data-density-kg-per-m3', '0.200000');

    rerender(<SeniorIdealGasPressureRmsSpeedAnimation params={{ ...defaults, temperatureK: 600, molarMassGPerMol: 4, volumeL: 20 }} progress={0} quality="medium" />);
    const largerVolume = screen.getByTestId('rms-speed-stage');
    expect(largerVolume).toHaveAttribute('data-rms-speed-m-per-s', '1934.297851');
    expect(largerVolume).toHaveAttribute('data-pressure-kinetic-kpa', '124.716939');
  });

  it('讲解进度移动示意分子并在端点反向，不作为物理时间', () => {
    const { rerender } = renderAnimation({}, 0);
    const stage = screen.getByTestId('rms-speed-stage');
    expect(stage).toHaveAttribute('data-active-molecule-x', '122.000');
    expect(stage).toHaveAttribute('data-active-molecule-direction', '1');
    rerender(<SeniorIdealGasPressureRmsSpeedAnimation params={defaults} progress={0.5} quality="medium" />);
    expect(stage).toHaveAttribute('data-active-molecule-x', '358.000');
    expect(stage).toHaveAttribute('data-active-molecule-direction', '-1');
    expect(screen.getByText(/不对应真实时间、碰撞频率或有限粒子的压强测量/)).toBeInTheDocument();
  });

  it('提供可聚焦舞台和有名称的示意图', () => {
    renderAnimation();
    expect(screen.getByRole('region', { name: /理想气体动理论交互舞台/ })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('img', { name: /理想气体动理论。温度 300 K/ })).toBeInTheDocument();
  });
});
