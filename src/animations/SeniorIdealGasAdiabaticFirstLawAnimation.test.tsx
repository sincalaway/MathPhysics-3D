import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorIdealGasAdiabaticFirstLawAnimation';

const base = { amountMol: 0.5, initialTemperatureK: 600, initialVolumeL: 10, finalVolumeL: 15 };
const renderAnimation = (params = {}, progress = 1) => render(<Animation params={{ ...base, ...params }} progress={progress} quality="medium" />);

describe('单原子理想气体准静态可逆绝热第一定律动画', () => {
  it('默认膨胀显示隔热边界、绝热曲线、降温和正功', () => {
    renderAnimation();
    const stage = screen.getByTestId('adiabatic-first-law-stage');
    expect(stage).toHaveAttribute('data-direction', 'expansion');
    expect(stage).toHaveAttribute('data-current-temperature-k', '457.886');
    expect(stage).toHaveAttribute('data-work-by-j', '886.203045');
    expect(stage).toHaveAttribute('data-delta-u-j', '-886.203045');
    expect(stage).toHaveAttribute('data-heat-j', '0.000000');
    expect(Number(stage.getAttribute('data-piston-x'))).toBeGreaterThan(55);
    expect(screen.getByTestId('adiabatic-pv-curve')).toBeInTheDocument();
    expect(screen.getByTestId('adiabatic-work-area')).toHaveAttribute('aria-label', '初态至当前态的累计功绝对值 886.20 J');
    expect(screen.getByText(/隔热封闭系统：Q=0/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /绝热过程/ })).toBeInTheDocument();
  });

  it('压缩时气体升温、系统对外功为负，且仍无热交换', () => {
    renderAnimation({ initialVolumeL: 15, finalVolumeL: 10 });
    const stage = screen.getByTestId('adiabatic-first-law-stage');
    expect(stage).toHaveAttribute('data-direction', 'compression');
    expect(Number(stage.getAttribute('data-current-temperature-k'))).toBeGreaterThan(600);
    expect(Number(stage.getAttribute('data-work-by-j'))).toBeLessThan(0);
    expect(Number(stage.getAttribute('data-delta-u-j'))).toBeGreaterThan(0);
    expect(stage).toHaveAttribute('data-heat-j', '0.000000');
    expect(screen.getByTestId('adiabatic-pv-curve')).toBeInTheDocument();
  });

  it('零体积变化时不画路径或功面积，所有能量变化为零', () => {
    renderAnimation({ finalVolumeL: 10 });
    const stage = screen.getByTestId('adiabatic-first-law-stage');
    expect(stage).toHaveAttribute('data-direction', 'zero');
    expect(stage).toHaveAttribute('data-zero-state', 'true');
    expect(stage).toHaveAttribute('data-work-by-j', '0.000000');
    expect(stage).toHaveAttribute('data-delta-u-j', '0.000000');
    expect(stage).toHaveAttribute('data-heat-j', '0.000000');
    expect(screen.queryByTestId('adiabatic-pv-curve')).not.toBeInTheDocument();
    expect(screen.queryByTestId('adiabatic-work-area')).not.toBeInTheDocument();
  });

  it('动画进度使温度、压力和累计功沿绝热路径非线性变化', () => {
    const { rerender } = renderAnimation({}, 0);
    const stage = screen.getByTestId('adiabatic-first-law-stage');
    expect(stage).toHaveAttribute('data-current-volume-l', '10.000000');
    expect(stage).toHaveAttribute('data-current-temperature-k', '600.000');
    const initialPiston = stage.getAttribute('data-piston-x');
    rerender(<Animation params={base} progress={0.5} quality="medium" />);
    expect(stage).toHaveAttribute('data-current-volume-l', '12.500000');
    expect(stage).toHaveAttribute('data-current-temperature-k', '517.064');
    expect(stage).toHaveAttribute('data-current-work-by-j', '517.174173');
    expect(stage).toHaveAttribute('data-current-delta-u-j', '-517.174173');
    expect(stage).toHaveAttribute('data-current-heat-j', '0.000000');
    expect(stage.getAttribute('data-piston-x')).not.toBe(initialPiston);
    expect(screen.getByRole('region', { name: /绝热过程交互舞台/ })).toHaveAttribute('tabindex', '0');
  });
});
