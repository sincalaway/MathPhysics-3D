import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorMaxwellBoltzmannSpeedDistributionAnimation from './SeniorMaxwellBoltzmannSpeedDistributionAnimation';

const defaults = { temperatureK: 300, molarMassGPerMol: 28 };
const renderAnimation = (params: Record<string, number> = {}, progress = 0) => render(<SeniorMaxwellBoltzmannSpeedDistributionAnimation params={{ ...defaults, ...params }} progress={progress} quality="medium" />);

describe('Maxwell–Boltzmann 分子速率分布专属动画', () => {
  it('默认显示可访问曲线和三个特征速率标记', () => {
    renderAnimation();
    const stage = screen.getByTestId('maxwell-boltzmann-stage');
    expect(stage).toHaveAttribute('data-most-probable-speed-m-per-s', '422.098396');
    expect(stage).toHaveAttribute('data-mean-speed-m-per-s', '476.287037');
    expect(stage).toHaveAttribute('data-rms-speed-m-per-s', '516.962846');
    expect(stage).toHaveAttribute('data-density-unit', 's/m');
    expect(screen.getByTestId('most-probable-marker')).toBeInTheDocument();
    expect(screen.getByTestId('mean-speed-marker')).toBeInTheDocument();
    expect(screen.getByTestId('rms-speed-marker')).toBeInTheDocument();
    expect(screen.getAllByText(/e-/).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('img', { name: /Maxwell–Boltzmann 分子速率分布。温度 300 K/ })).toBeInTheDocument();
    expect(screen.getByText(/曲线是热平衡、稀薄理想气体/)).toBeInTheDocument();
  });
  it('温度和摩尔质量交互参数会同步更新三个速率', () => {
    const { rerender } = renderAnimation();
    rerender(<SeniorMaxwellBoltzmannSpeedDistributionAnimation params={{ ...defaults, temperatureK: 600 }} progress={0.4} quality="medium" />);
    const hot = screen.getByTestId('maxwell-boltzmann-stage');
    expect(hot).toHaveAttribute('data-progress', '0.400');
    expect(hot).toHaveAttribute('data-rms-speed-m-per-s', '731.095868');
    rerender(<SeniorMaxwellBoltzmannSpeedDistributionAnimation params={{ ...defaults, molarMassGPerMol: 112 }} progress={0} quality="medium" />);
    expect(screen.getByTestId('maxwell-boltzmann-stage')).toHaveAttribute('data-rms-speed-m-per-s', '258.481423');
  });
  it('进度扫描从速率轴 0 到上限，并准确读取该处密度', () => {
    const { rerender } = renderAnimation({}, 0);
    const stage = screen.getByTestId('maxwell-boltzmann-stage');
    expect(stage).toHaveAttribute('data-scan-speed-m-per-s', '0.000000');
    expect(stage).toHaveAttribute('data-scan-density-s-per-m', '0.000000000');
    rerender(<SeniorMaxwellBoltzmannSpeedDistributionAnimation params={defaults} progress={1} quality="medium" />);
    expect(stage).toHaveAttribute('data-scan-speed-m-per-s', stage.getAttribute('data-speed-axis-max-m-per-s'));
    expect(Number(stage.getAttribute('data-scan-density-s-per-m'))).toBeGreaterThanOrEqual(0);
    expect(screen.getByTestId('maxwell-boltzmann-scan-readout')).toHaveTextContent('m/s；');
    expect(screen.getByRole('img', { name: /扫描速率轴，不表示真实时间或单粒子运动/ })).toBeInTheDocument();
  });
  it('舞台可聚焦且明确速率定义域和曲线单位', () => {
    renderAnimation();
    expect(screen.getByRole('region', { name: /Maxwell–Boltzmann 速率分布交互舞台/ })).toHaveAttribute('tabindex', '0');
    expect(screen.getByText('概率密度 f(v)（s/m）')).toBeInTheDocument();
    expect(screen.getByText(/vₚ、v̄、vᵣₘₛ 是三种不同统计速率/)).toBeInTheDocument();
  });
});
