import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MovablePulleyAnimation from './MovablePulleyAnimation';

const renderAnimation = (params: Record<string, number>, progress = 0) => render(
  <MovablePulleyAnimation params={params} progress={progress} quality="medium" />,
);

describe('MovablePulleyAnimation', () => {
  it('联动呈现两段支撑绳、半拉力、双倍绳长与理想功相等', () => {
    renderAnimation({ weight: 40, height: 0.6 });
    const readout = screen.getByTestId('movable-pulley-readout');
    expect(readout).toHaveTextContent('20 N');
    expect(readout).toHaveTextContent('1.2 m');
    expect(readout).toHaveTextContent('24 J');
    expect(readout).toHaveTextContent('100%');
    expect(screen.getByTestId('movable-pulley-step')).toHaveTextContent('讲解步骤 1/4');
    expect(screen.getByRole('region', { name: /左右方向键横向查看/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /两段支撑绳张力相等.*拉力 F=20 牛.*绳端需向下拉 1\.2 米.*理想效率 100%/ })).toBeInTheDocument();
  });

  it('聚焦图形区域后可用方向键横向查看', () => {
    renderAnimation({ weight: 40, height: 0.6 });
    const region = screen.getByRole('region', { name: /左右方向键横向查看/ });
    fireEvent.keyDown(region, { key: 'ArrowRight' });
    expect(region.scrollLeft).toBe(48);
    fireEvent.keyDown(region, { key: 'ArrowLeft' });
    expect(region.scrollLeft).toBe(0);
  });

  it('参数和提升进度驱动图中位移并保留理想化边界', () => {
    renderAnimation({ weight: 100, height: 1 }, 0.5);
    const readout = screen.getByTestId('movable-pulley-readout');
    expect(readout).toHaveTextContent('50 N');
    expect(readout).toHaveTextContent('2 m');
    expect(readout).toHaveTextContent('100 J');
    expect(screen.getByTestId('movable-pulley-step')).toHaveTextContent('讲解步骤 3/4');
    expect(screen.getByText(/实际效率不保证为 100%/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /上方定滑轮仅改变拉力方向/ })).toBeInTheDocument();
  });

  it('在动画末端说明理想功相等不代表真实装置达到 100%', () => {
    renderAnimation({ weight: 60, height: 0.4 }, 1);
    expect(screen.getByTestId('movable-pulley-step')).toHaveTextContent('讲解步骤 4/4');
    expect(screen.getByTestId('movable-pulley-step')).toHaveTextContent('理想无损模型');
    expect(screen.getByTestId('movable-pulley-rope-end')).toHaveAttribute('cy', '194');
  });
});
