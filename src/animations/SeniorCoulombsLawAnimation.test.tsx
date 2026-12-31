import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorCoulombsLawAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.8, quality: 'medium' };

describe('高中物理：库仑定律', () => {
  it('默认参数呈现两电荷和吸引力读数', () => {
    render(<Animation {...base} />);
    expect(screen.getByTestId('senior-coulombs-law-2d')).toHaveAttribute('data-interaction', 'attractive');
    expect(screen.getByTestId('coulombs-q1')).toHaveTextContent('+2 μC');
    expect(screen.getByTestId('coulombs-q2')).toHaveTextContent('−3 μC');
    expect(screen.getByTestId('coulombs-r')).toHaveTextContent('30 cm');
    expect(screen.getByTestId('coulombs-force')).toHaveTextContent('0.59917 N');
    expect(screen.getByRole('img')).toHaveAccessibleName(/两力大小相等、方向相反/);
    expect(screen.getByTestId('coulombs-force-on-q1')).toHaveAttribute('data-direction', '1');
    expect(screen.getByTestId('coulombs-force-on-q2')).toHaveAttribute('data-direction', '-1');
  });

  it('同号电荷相斥且两箭头背向', () => {
    render(<Animation {...base} params={{ charge1MicroC: 2, charge2MicroC: 3 }} />);
    expect(screen.getByTestId('senior-coulombs-law-2d')).toHaveAttribute('data-interaction', 'repulsive');
    expect(screen.getByTestId('coulombs-force-on-q1')).toHaveAttribute('data-direction', '-1');
    expect(screen.getByTestId('coulombs-force-on-q2')).toHaveAttribute('data-direction', '1');
  });

  it('零电荷时力为零且不画受力箭头', () => {
    const { container } = render(<Animation {...base} params={{ charge1MicroC: 0 }} />);
    expect(screen.getByTestId('coulombs-force')).toHaveTextContent('0 N');
    expect(screen.getByTestId('senior-coulombs-law-2d')).toHaveAttribute('data-interaction', 'neutral');
    expect(container.querySelectorAll('[data-testid^="coulombs-force-on-"]')).toHaveLength(0);
    expect(screen.getByRole('img')).toHaveAccessibleName(/至少一电荷为零/);
  });

  it('第一步先显示几何关系，第三步显示库仑定律', () => {
    const { rerender } = render(<Animation {...base} progress={0} />);
    expect(screen.getByTestId('senior-coulombs-law-2d')).toHaveAttribute('data-step', '1');
    expect(screen.queryByTestId('coulombs-force-on-q1')).not.toBeInTheDocument();
    rerender(<Animation {...base} progress={0.5} />);
    expect(screen.getByTestId('senior-coulombs-law-2d')).toHaveAttribute('data-step', '2');
    expect(screen.getByTestId('coulombs-force-on-q1')).toBeInTheDocument();
    rerender(<Animation {...base} progress={1} />);
    expect(screen.getByTestId('senior-coulombs-law-2d')).toHaveAttribute('data-step', '3');
    expect(screen.getByText(/F = kₑ/)).toBeInTheDocument();
  });
});
