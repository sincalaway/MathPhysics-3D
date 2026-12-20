import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorIdealGasIsobaricFirstLawAnimation';

const base = { amountMol: .5, pressureKPa: 100, initialTemperatureK: 300, finalTemperatureK: 450 };
const renderA = (params = {}, progress = 1) => render(<Animation params={{ ...base, ...params }} progress={progress} quality="medium" />);

describe('单原子理想气体等压第一定律动画', () => {
  it('默认升温显示膨胀方向、实际几何和正能量', () => {
    renderA();
    const stage = screen.getByTestId('isobaric-first-law-stage');
    expect(stage).toHaveAttribute('data-direction', 'expansion');
    expect(Number(stage.getAttribute('data-work-by-j'))).toBeGreaterThan(0);
    expect(Number(stage.getAttribute('data-heat-j'))).toBeGreaterThan(0);
    expect(Number(stage.getAttribute('data-gas-width'))).toBeGreaterThan(0);
    expect(Number(stage.getAttribute('data-piston-x'))).toBeGreaterThan(54);
    expect(Number(stage.getAttribute('data-work-area-absolute-j'))).toBeGreaterThan(0);
    expect(screen.getByTestId('work-area')).toHaveAttribute('aria-label', '功的绝对值面积 623.58 J');
    expect(screen.getByRole('img', { name: /Q>0 表示吸热/ })).toBeInTheDocument();
  });

  it('降温显示压缩、左向箭头和负功负热量', () => {
    renderA({ initialTemperatureK: 400, finalTemperatureK: 250 });
    const stage = screen.getByTestId('isobaric-first-law-stage');
    expect(stage).toHaveAttribute('data-direction', 'compression');
    expect(Number(stage.getAttribute('data-work-by-j'))).toBeLessThan(0);
    expect(Number(stage.getAttribute('data-heat-j'))).toBeLessThan(0);
    expect(screen.getByTestId('pv-direction-arrow')).toBeInTheDocument();
    expect(screen.getByTestId('work-area')).toHaveAttribute('aria-label', '功的绝对值面积 623.58 J');
  });

  it('零变化隐藏方向箭头和功面积并显示零几何', () => {
    renderA({ finalTemperatureK: 300 });
    const stage = screen.getByTestId('isobaric-first-law-stage');
    expect(stage).toHaveAttribute('data-direction', 'zero');
    expect(stage).toHaveAttribute('data-zero-state', 'true');
    expect(stage).toHaveAttribute('data-work-by-j', '0.000000');
    expect(stage).toHaveAttribute('data-work-area-width', '0');
    expect(stage).toHaveAttribute('data-work-area-height', '0');
    expect(screen.queryByTestId('pv-direction-arrow')).not.toBeInTheDocument();
    expect(screen.queryByTestId('work-area')).not.toBeInTheDocument();
  });

  it('进度改变活塞状态且舞台可用方向键横向滚动', () => {
    const { rerender } = renderA({}, 0);
    const stage = screen.getByTestId('isobaric-first-law-stage');
    expect(stage).toHaveAttribute('data-current-temperature-k', '300.000');
    const initialPiston = stage.getAttribute('data-piston-x');
    rerender(<Animation params={base} progress={.5} quality="medium" />);
    expect(stage).toHaveAttribute('data-current-temperature-k', '375.000');
    expect(stage.getAttribute('data-piston-x')).not.toBe(initialPiston);
    expect(screen.getByRole('region', { name: /等压过程交互舞台/ })).toHaveAttribute('tabindex', '0');
  });
});
