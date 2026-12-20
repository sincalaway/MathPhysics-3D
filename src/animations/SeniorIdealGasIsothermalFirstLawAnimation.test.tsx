import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorIdealGasIsothermalFirstLawAnimation';

const base = { amountMol: 0.5, temperatureK: 300, initialVolumeL: 10, finalVolumeL: 15 };
const renderAnimation = (params = {}, progress = 1) => render(<Animation params={{ ...base, ...params }} progress={progress} quality="medium" />);

describe('单原子理想气体准静态等温第一定律动画', () => {
  it('默认膨胀显示等温双曲线、向右活塞、吸热与正功', () => {
    renderAnimation();
    const stage = screen.getByTestId('isothermal-first-law-stage');
    expect(stage).toHaveAttribute('data-direction', 'expansion');
    expect(stage).toHaveAttribute('data-heat-direction', 'into-gas');
    expect(stage).toHaveAttribute('data-current-temperature-k', '300.000');
    expect(stage).toHaveAttribute('data-work-by-j', '505.683673');
    expect(stage).toHaveAttribute('data-delta-u-j', '0.000000');
    expect(stage).toHaveAttribute('data-heat-j', '505.683673');
    expect(Number(stage.getAttribute('data-piston-x'))).toBeGreaterThan(55);
    expect(screen.getByTestId('isothermal-pv-curve')).toBeInTheDocument();
    expect(screen.getByTestId('work-area')).toHaveAttribute('aria-label', '初态至当前态的累计功绝对值 505.68 J');
    expect(screen.getByTestId('heat-transfer-arrow')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Q>0 表示热量进入气体/ })).toBeInTheDocument();
  });

  it('压缩显示左向路径、热量离开气体以及负功负热量', () => {
    renderAnimation({ initialVolumeL: 15, finalVolumeL: 10 });
    const stage = screen.getByTestId('isothermal-first-law-stage');
    expect(stage).toHaveAttribute('data-direction', 'compression');
    expect(stage).toHaveAttribute('data-heat-direction', 'out-of-gas');
    expect(Number(stage.getAttribute('data-work-by-j'))).toBeLessThan(0);
    expect(Number(stage.getAttribute('data-heat-j'))).toBeLessThan(0);
    expect(screen.getByTestId('isothermal-pv-curve')).toBeInTheDocument();
    expect(screen.getByTestId('work-area')).toHaveAttribute('aria-label', '初态至当前态的累计功绝对值 505.68 J');
  });

  it('零体积变化隐藏路径方向与功面积并保持能量为零', () => {
    renderAnimation({ finalVolumeL: 10 });
    const stage = screen.getByTestId('isothermal-first-law-stage');
    expect(stage).toHaveAttribute('data-direction', 'zero');
    expect(stage).toHaveAttribute('data-heat-direction', 'none');
    expect(stage).toHaveAttribute('data-zero-state', 'true');
    expect(stage).toHaveAttribute('data-work-by-j', '0.000000');
    expect(stage).toHaveAttribute('data-heat-j', '0.000000');
    expect(screen.queryByTestId('isothermal-pv-curve')).not.toBeInTheDocument();
    expect(screen.queryByTestId('work-area')).not.toBeInTheDocument();
    expect(screen.queryByTestId('heat-transfer-arrow')).not.toBeInTheDocument();
  });

  it('进度驱动恒温状态与非线性累计功', () => {
    const { rerender } = renderAnimation({}, 0);
    const stage = screen.getByTestId('isothermal-first-law-stage');
    expect(stage).toHaveAttribute('data-current-volume-l', '10.000000');
    const initialPiston = stage.getAttribute('data-piston-x');
    rerender(<Animation params={base} progress={0.5} quality="medium" />);
    expect(stage).toHaveAttribute('data-current-volume-l', '12.500000');
    expect(stage).toHaveAttribute('data-current-temperature-k', '300.000');
    expect(stage).toHaveAttribute('data-current-work-by-j', '278.297807');
    expect(stage).toHaveAttribute('data-current-heat-j', '278.297807');
    expect(stage.getAttribute('data-piston-x')).not.toBe(initialPiston);
    expect(Number(stage.getAttribute('data-current-pressure-pa'))).toBeLessThan(124716.93927);
    expect(screen.getByRole('region', { name: /等温过程交互舞台/ })).toHaveAttribute('tabindex', '0');
  });
});
