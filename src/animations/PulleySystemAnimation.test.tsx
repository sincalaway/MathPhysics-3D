import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PulleySystemAnimation from './PulleySystemAnimation';

const renderAnimation = (params: Record<string, number>, progress = 0) => render(
  <PulleySystemAnimation params={params} progress={progress} quality="medium" />,
);

describe('PulleySystemAnimation', () => {
  it('shows N=4 support strands, force-distance tradeoff, work balance, and the pulley-count distinction', () => {
    renderAnimation({ weight: 120, height: 0.5, supportingStrands: 4 });
    const readout = screen.getByTestId('pulley-system-readout');
    expect(readout).toHaveTextContent('4 段');
    expect(readout).toHaveTextContent('30 N');
    expect(readout).toHaveTextContent('2 m（向下）');
    expect(readout).toHaveTextContent('60 J');
    expect(readout).toHaveTextContent('100%');
    expect(screen.getAllByTestId(/^pulley-system-strand-/)).toHaveLength(4);
    expect(screen.getAllByTestId(/^pulley-system-sheave-/)).toHaveLength(4);
    expect(screen.getByTestId('pulley-system-step')).toHaveTextContent('讲解步骤 1/5');
    expect(screen.getByRole('region', { name: /滑轮组图形.*左右方向键横向查看/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /4 段直接支撑负载的承重绳段，不是按滑轮数量计算机械优势/ })).toBeInTheDocument();
  });

  it('renders an odd N=3 route with two sheaves and pulls the free end upward', () => {
    renderAnimation({ weight: 120, height: 0.5, supportingStrands: 3 }, 1);
    const readout = screen.getByTestId('pulley-system-readout');
    expect(readout).toHaveTextContent('3 段');
    expect(readout).toHaveTextContent('40 N');
    expect(readout).toHaveTextContent('1.5 m（向上）');
    expect(screen.getAllByTestId(/^pulley-system-strand-/)).toHaveLength(3);
    expect(screen.getAllByTestId(/^pulley-system-sheave-/)).toHaveLength(2);
    expect(screen.getByTestId('pulley-system-rope-end')).toHaveAttribute('cy', '165');
    expect(screen.getByTestId('pulley-system-step')).toHaveTextContent('讲解步骤 5/5');
    expect(screen.getByRole('img', { name: /3 段直接支撑负载的承重绳段/ })).toHaveAccessibleName(/向上移动 1.5 米/);
  });

  it('moves the load and rope end with the selected N and supports keyboard scrolling', () => {
    renderAnimation({ weight: 80, height: 0.6, supportingStrands: 5 }, 1);
    const readout = screen.getByTestId('pulley-system-readout');
    expect(readout).toHaveTextContent('5 段');
    expect(readout).toHaveTextContent('16 N');
    expect(readout).toHaveTextContent('3 m（向上）');
    expect(screen.getAllByTestId(/^pulley-system-sheave-/)).toHaveLength(4);
    expect(screen.getByTestId('pulley-system-load')).toHaveAttribute('y', '251');
    expect(screen.getByTestId('pulley-system-rope-end')).toHaveAttribute('cy', '120');

    const region = screen.getByRole('region', { name: /左右方向键横向查看/ });
    fireEvent.keyDown(region, { key: 'ArrowRight' });
    expect(region.scrollLeft).toBe(48);
    fireEvent.keyDown(region, { key: 'ArrowLeft' });
    expect(region.scrollLeft).toBe(0);
    expect(screen.getByText(/实际机械优势、摩擦损耗和效率不由此理想模型保证/)).toBeInTheDocument();
  });
});
