import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryAngleComplementarySupplementaryAnimation from './PrimaryAngleComplementarySupplementaryAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: { angleDeg: 30 }, progress: 0, quality: 'medium' };

const vertexTestIds = [
  'primary-angle-relation-complement-first-vertex',
  'primary-angle-relation-complement-second-vertex',
  'primary-angle-relation-supplement-first-vertex',
  'primary-angle-relation-supplement-second-vertex',
] as const;

describe('PrimaryAngleComplementarySupplementaryAnimation', () => {
  it('用不同顶点分别呈现互余与互补角对，并逐步显示公式', () => {
    const { rerender } = render(<PrimaryAngleComplementarySupplementaryAnimation {...props} />);
    expect(screen.getByTestId('primary-angle-relation-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-angle-relation-known')).toHaveTextContent('30°');
    expect(screen.getByTestId('primary-angle-relation-complement')).toHaveTextContent('60°');
    expect(screen.getByTestId('primary-angle-relation-supplement')).toHaveTextContent('150°');
    expect(screen.queryByTestId('primary-angle-relation-complement-first-arc')).not.toBeInTheDocument();
    expect(screen.queryByTestId('primary-angle-relation-complement-equation')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: /示例角 30° 的余角为 60°，补角为 150°/ })).toBeInTheDocument();

    const vertices = vertexTestIds.map((id) => screen.getByTestId(id).getAttribute('data-vertex'));
    expect(new Set(vertices).size).toBe(4);

    rerender(<PrimaryAngleComplementarySupplementaryAnimation {...props} progress={0.26} />);
    expect(screen.getByTestId('primary-angle-relation-step')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId(/primary-angle-relation-.*-arc/)).toHaveLength(4);
    expect(screen.getByTestId('primary-angle-relation-complement-first-angle')).toHaveAttribute('data-angle', '30');
    expect(screen.getByTestId('primary-angle-relation-complement-second-angle')).toHaveAttribute('data-angle', '60');
    expect(screen.getByTestId('primary-angle-relation-supplement-second-angle')).toHaveAttribute('data-angle', '150');

    rerender(<PrimaryAngleComplementarySupplementaryAnimation {...props} progress={0.51} />);
    expect(screen.getByTestId('primary-angle-relation-step')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('primary-angle-relation-complement-equation')).toHaveTextContent('30° + 60° = 90°（互余）');
    expect(screen.getByTestId('primary-angle-relation-supplement-equation')).toHaveTextContent('30° + 150° = 180°（互补）');
    expect(screen.queryByTestId('primary-angle-relation-complement-conclusion')).not.toBeInTheDocument();

    rerender(<PrimaryAngleComplementarySupplementaryAnimation {...props} progress={0.76} />);
    expect(screen.getByTestId('primary-angle-relation-step')).toHaveTextContent('第 4 步');
    expect(screen.getByTestId('primary-angle-relation-complement-conclusion')).toHaveTextContent('α + β = 90° ⇒ 互余');
    expect(screen.getByTestId('primary-angle-relation-supplement-conclusion')).toHaveTextContent('α + β = 180° ⇒ 互补');
  });

  it('对 1° 与 89°边界安全计算两个正角', () => {
    const { rerender } = render(<PrimaryAngleComplementarySupplementaryAnimation {...props} params={{ angleDeg: 1 }} progress={1} />);
    expect(screen.getByTestId('primary-angle-relation-complement')).toHaveTextContent('89°');
    expect(screen.getByTestId('primary-angle-relation-supplement')).toHaveTextContent('179°');

    rerender(<PrimaryAngleComplementarySupplementaryAnimation {...props} params={{ angleDeg: 89 }} progress={1} />);
    expect(screen.getByTestId('primary-angle-relation-complement')).toHaveTextContent('1°');
    expect(screen.getByTestId('primary-angle-relation-supplement')).toHaveTextContent('91°');
    expect(screen.getByTestId('primary-angle-relation-complement-second-angle')).toHaveAttribute('data-angle', '1');
    expect(screen.getByTestId('primary-angle-relation-supplement-second-angle')).toHaveAttribute('data-angle', '91');
  });

  it('把不适用于演示滑块的参数与非法进度回退到安全默认值', () => {
    render(<PrimaryAngleComplementarySupplementaryAnimation {...props} params={{ angleDeg: 90 }} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-angle-relation-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-angle-relation-known')).toHaveTextContent('30°');
    expect(screen.getByTestId('primary-angle-relation-complement')).toHaveTextContent('60°');
  });
});
