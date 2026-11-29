import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FixedPulleyAnimation from './FixedPulleyAnimation';

const renderAnimation = (params: Record<string, number>, progress = 0) => render(
  <FixedPulleyAnimation params={params} progress={progress} quality="medium" />,
);

describe('FixedPulleyAnimation', () => {
  it('shows equal load and effort, equal travel, ideal work, and the force-direction change', () => {
    renderAnimation({ mass: 5, height: 0.5 });
    const readout = screen.getByTestId('fixed-pulley-readout');
    expect(readout).toHaveTextContent('49 N');
    expect(readout).toHaveTextContent('0.5 m');
    expect(readout).toHaveTextContent('24.5 J');
    expect(readout).toHaveTextContent('1 / 100%');
    expect(screen.getByTestId('fixed-pulley-step')).toHaveTextContent('讲解步骤 1/4');
    expect(screen.getByRole('region', { name: /定滑轮图形.*左右方向键横向查看/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /固定滑轮将向下的施力方向改为负载向上运动，但不省力.*自由端拉力 F=49 牛.*绳端向下移动 0.5 米/ })).toBeInTheDocument();
  });

  it('moves the load up and the free rope end down by equal distances', () => {
    renderAnimation({ mass: 2.5, height: 0.8 }, 0.5);
    expect(screen.getByTestId('fixed-pulley-readout')).toHaveTextContent('24.5 N');
    expect(screen.getByTestId('fixed-pulley-readout')).toHaveTextContent('19.6 J');
    expect(screen.getByTestId('fixed-pulley-step')).toHaveTextContent('讲解步骤 3/4');
    expect(screen.getByTestId('fixed-pulley-load')).toHaveAttribute('y', '199.2');
    expect(screen.getByTestId('fixed-pulley-rope-end')).toHaveAttribute('cy', '188.8');
    expect(screen.getByRole('img', { name: /理想效率 100%/ })).toBeInTheDocument();
  });

  it('supports keyboard scrolling and explains the ideal-model limit at the final step', () => {
    renderAnimation({ mass: 10, height: 1 }, 1);
    const region = screen.getByRole('region', { name: /左右方向键横向查看/ });
    fireEvent.keyDown(region, { key: 'ArrowRight' });
    expect(region.scrollLeft).toBe(48);
    fireEvent.keyDown(region, { key: 'ArrowLeft' });
    expect(region.scrollLeft).toBe(0);
    expect(screen.getByTestId('fixed-pulley-step')).toHaveTextContent('讲解步骤 4/4');
    expect(screen.getByText(/实际效率不保证为 100%/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /进度只示意等量反向位移.*图形及力箭头不按比例绘制/ })).toBeInTheDocument();
  });
});
