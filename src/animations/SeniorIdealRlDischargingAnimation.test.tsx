import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorIdealRlDischargingAnimation';

const params = { resistanceOhm: 4, inductanceH: 2, initialCurrentA: 3 };

describe('理想串联 RL 断电动画', () => {
  it('展示闭合续流回路、被动电压符号和初始储能', () => {
    render(<Animation params={params} progress={0} quality="medium" />);
    const stage = screen.getByTestId('senior-ideal-rl-discharging-2d');
    expect(stage).toHaveAttribute('aria-label', expect.stringContaining('电阻与电感仍构成闭合回路'));
    expect(stage).toHaveAttribute('data-current-a', '3.000000');
    expect(stage).toHaveAttribute('data-resistor-voltage-v', '12.000000');
    expect(stage).toHaveAttribute('data-inductor-voltage-v', '-12.000000');
    expect(stage).toHaveAttribute('data-induced-emf-v', '12.000000');
    expect(stage).toHaveAttribute('data-initial-energy-j', '9.000000');
    expect(stage).toHaveAttribute('data-inductor-energy-j', '9.000000');
    expect(screen.getByTestId('rl-discharge-inductor-voltage')).toHaveTextContent('−12.000 V');
    expect(screen.getByTestId('rl-discharge-induced-emf')).toHaveTextContent('12.000 V');
    expect(screen.getByRole('img', { name: /电源已断开而R、L闭合/ })).toBeInTheDocument();
    expect(screen.getByText(/被动符号约定时 V_L=L dI\/dt=−RI/)).toBeInTheDocument();
  });

  it('1τ 时电流与磁能衰减，耗散增加且总能量守恒', () => {
    const { rerender } = render(<Animation params={params} progress={0} quality="medium" />);
    rerender(<Animation params={params} progress={0.2} quality="medium" />);
    const stage = screen.getByTestId('senior-ideal-rl-discharging-2d');
    expect(stage).toHaveAttribute('data-tau-ratio', '1.000000');
    expect(stage).toHaveAttribute('data-current-fraction', '0.367879441');
    expect(stage).toHaveAttribute('data-current-a', '1.103638');
    expect(stage).toHaveAttribute('data-inductor-energy-j', '1.218018');
    expect(stage).toHaveAttribute('data-dissipated-energy-j', '7.781982');
    expect(stage).toHaveAttribute('data-power-balance-error-w', '0.000000000');
    expect(stage).toHaveAttribute('data-energy-balance-error-j', '0.000000000');
    expect(screen.getByTestId('rl-discharge-dissipated-energy')).toHaveTextContent('7.782 J');
    expect(Number(screen.getByTestId('rl-discharge-energy-fill').getAttribute('width'))).toBeCloseTo(190 * Math.exp(-2), 5);
    expect(Number(screen.getByTestId('rl-discharge-heat-fill').getAttribute('width'))).toBeCloseTo(190 * (1 - Math.exp(-2)), 5);
  });

  it('5τ 保留非零的电流与剩余磁能，曲线端点不冒充精确归零', () => {
    render(<Animation params={params} progress={1} quality="medium" />);
    const stage = screen.getByTestId('senior-ideal-rl-discharging-2d');
    expect(stage).toHaveAttribute('data-tau-ratio', '5.000000');
    expect(stage).toHaveAttribute('data-current-fraction', '0.006737947');
    expect(stage).toHaveAttribute('data-energy-fraction', '0.000045400');
    expect(Number(stage.getAttribute('data-current-a'))).toBeGreaterThan(0);
    expect(Number(stage.getAttribute('data-inductor-energy-j'))).toBeGreaterThan(0);
    expect(screen.getByText(/5τ 时仍有 0\.674% I₀/)).toBeInTheDocument();
  });

  it('数值模型与循环曲线呈现相同的时间常数形状', () => {
    render(<Animation params={params} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('rl-discharge-current-curve').getAttribute('d')).toContain('M650.00');
    expect(screen.getByTestId('rl-discharge-energy-curve').getAttribute('d')).toContain('M650.00');
    expect(screen.getByTestId('rl-discharge-heat-curve').getAttribute('d')).toContain('M650.00');
    expect(screen.getByTestId('rl-discharge-current-point')).toBeInTheDocument();
    expect(screen.getByTestId('rl-discharge-energy-point')).toBeInTheDocument();
    expect(screen.getByTestId('rl-discharge-heat-point')).toBeInTheDocument();
  });

  it('闭合回路的关键SVG元件均存在，渐弱的电流箭头仍可识别', () => {
    render(<Animation params={params} progress={1} quality="medium" />);
    expect(screen.getByTestId('rl-discharge-inductor-coil')).toBeInTheDocument();
    expect(screen.getByTestId('rl-discharge-current-arrow')).toBeInTheDocument();
    expect(screen.getByTestId('rl-discharge-current-arrow')).toHaveAttribute('marker-end', 'url(#ideal-rl-discharge-current-arrow)');
  });

  it('动画舞台可键盘横向浏览，窄布局使用两列读数', () => {
    const { container } = render(<Animation params={params} progress={0.4} quality="medium" />);
    const stage = screen.getByRole('region', { name: /电源已断开，电阻与电感仍构成闭合回路/ });
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(container.querySelector('.senior-physics-readouts')).toHaveClass('ideal-rl-discharge-readouts');
  });
});
