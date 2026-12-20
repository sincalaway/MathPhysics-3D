import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorIdealGasIsochoricFirstLawAnimation';

const base = { amountMol: .5, volumeL: 10, initialTemperatureK: 300, finalTemperatureK: 450 };
const renderA = (params = {}, progress = 1) => render(<Animation params={{ ...base, ...params }} progress={progress} quality="medium" />);
const lineCoords = (line: HTMLElement) => ({
  x1: Number(line.getAttribute('x1')),
  y1: Number(line.getAttribute('y1')),
  x2: Number(line.getAttribute('x2')),
  y2: Number(line.getAttribute('y2')),
});

describe('单原子理想气体等容第一定律动画', () => {
  it('升温只改变压力，显示默认10 L、刚性容器、固定体积竖线和零功', () => {
    renderA();
    const stage = screen.getByTestId('isochoric-first-law-stage');
    const line = screen.getByTestId('pv-isochoric-line');
    const tick = screen.getByTestId('pv-volume-tick');
    const lineGeometry = lineCoords(line);
    const tickGeometry = lineCoords(tick);
    expect(stage).toHaveAttribute('data-direction', 'heating');
    expect(stage).toHaveAttribute('data-volume-l', '10.000');
    expect(stage).toHaveAttribute('data-work-by-j', '0.000000');
    expect(lineGeometry.x1).toBe(lineGeometry.x2);
    expect(lineGeometry.y1).not.toBe(lineGeometry.y2);
    expect(tickGeometry.x1).toBe(tickGeometry.x2);
    expect(tickGeometry.x1).toBe(lineGeometry.x1);
    expect(screen.getByTestId('isochoric-first-law-readouts')).toHaveTextContent('10.000 L');
    expect(screen.getAllByText(/刚性密闭容器/).length).toBeGreaterThan(0);
    expect(screen.getByText(/W_by=0（等容）/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /无移动活塞/ })).toBeInTheDocument();
    expect(screen.getByTestId('isochoric-first-law-readouts')).not.toHaveAttribute('aria-live');
  });

  it('降温的 p–V 线仍为固定体积竖线且末态压力较低', () => {
    renderA({ initialTemperatureK: 450, finalTemperatureK: 300 });
    const stage = screen.getByTestId('isochoric-first-law-stage');
    const { x1, y1, x2, y2 } = lineCoords(screen.getByTestId('pv-isochoric-line'));
    expect(stage).toHaveAttribute('data-direction', 'cooling');
    expect(Number(stage.getAttribute('data-current-pressure-kpa'))).toBeCloseTo(124.716939, 5);
    expect(Number(stage.getAttribute('data-heat-j'))).toBeLessThan(0);
    expect(x1).toBe(x2);
    expect(y1).toBeLessThan(y2);
  });

  it('零温差移除变化方向并保持 p–V 线端点重合及零能量变化', () => {
    renderA({ finalTemperatureK: 300 });
    const stage = screen.getByTestId('isochoric-first-law-stage');
    const { x1, y1, x2, y2 } = lineCoords(screen.getByTestId('pv-isochoric-line'));
    expect(stage).toHaveAttribute('data-direction', 'zero');
    expect(stage).toHaveAttribute('data-zero-state', 'true');
    expect(stage).toHaveAttribute('data-heat-j', '0.000000');
    expect(x1).toBe(x2);
    expect(y1).toBe(y2);
    expect(screen.getByText(/零变化：不显示运动方向标记/)).toBeInTheDocument();
  });

  it('进度是状态插值并同步温度和压强', () => {
    const { rerender } = renderA({}, 0);
    const stage = screen.getByTestId('isochoric-first-law-stage');
    expect(stage).toHaveAttribute('data-current-temperature-k', '300.000');
    const initialPressure = stage.getAttribute('data-current-pressure-kpa');
    rerender(<Animation params={base} progress={.5} quality="medium" />);
    expect(stage).toHaveAttribute('data-current-temperature-k', '375.000');
    expect(stage.getAttribute('data-current-pressure-kpa')).not.toBe(initialPressure);
  });
});
