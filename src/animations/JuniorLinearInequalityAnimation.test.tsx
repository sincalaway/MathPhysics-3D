import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorLinearInequalityAnimation from './JuniorLinearInequalityAnimation';

const defaultParams = { a: -2, b: 2, c: 6, relation: 0 };

describe('JuniorLinearInequalityAnimation', () => {
  it('按四个讲解阶段展示原式、移项、负系数反向和最终射线', () => {
    const { rerender } = render(<JuniorLinearInequalityAnimation params={defaultParams} progress={0} quality="medium" />);
    const stage = screen.getByTestId('junior-linear-inequality-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(screen.getByTestId('junior-linear-inequality-equation')).toHaveTextContent('−2x + 2 < 6');
    expect(screen.queryByTestId('junior-linear-inequality-ray')).not.toBeInTheDocument();
    expect(screen.getByRole('img').getAttribute('aria-label') ?? '').toMatch(/第 1 步.*原式 −2x \+ 2 < 6/);

    rerender(<JuniorLinearInequalityAnimation params={defaultParams} progress={0.25} quality="medium" />);
    expect(screen.getByTestId('junior-linear-inequality-equation')).toHaveTextContent('−2x < 4');
    expect(screen.getByTestId('junior-linear-inequality-status')).toHaveTextContent('关系符保持不变');

    rerender(<JuniorLinearInequalityAnimation params={defaultParams} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('junior-linear-inequality-equation')).toHaveTextContent('x > −2');
    expect(screen.getByTestId('junior-linear-inequality-status')).toHaveTextContent('< → >');
    expect(screen.queryByTestId('junior-linear-inequality-ray')).not.toBeInTheDocument();

    rerender(<JuniorLinearInequalityAnimation params={defaultParams} progress={0.75} quality="medium" />);
    expect(screen.getByTestId('junior-linear-inequality-ray')).toHaveAttribute('data-direction', 'right');
    expect(screen.getByTestId('junior-linear-inequality-endpoint')).toHaveAttribute('data-endpoint-type', 'open');
    expect(screen.getByTestId('junior-linear-inequality-readout')).toHaveTextContent('x > −2');
    expect(screen.getByRole('img').getAttribute('aria-label') ?? '').toMatch(/向右.*空心端点/);
  });

  it('正系数小于关系向左，非严格关系闭合端点', () => {
    const { rerender } = render(<JuniorLinearInequalityAnimation params={{ a: 2, b: 2, c: 6, relation: 0 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('junior-linear-inequality-equation')).toHaveTextContent('x < 2');
    expect(screen.getByTestId('junior-linear-inequality-ray')).toHaveAttribute('data-direction', 'left');
    expect(screen.getByTestId('junior-linear-inequality-endpoint')).toHaveAttribute('data-endpoint-type', 'open');

    rerender(<JuniorLinearInequalityAnimation params={{ a: -2, b: 2, c: 6, relation: 1 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('junior-linear-inequality-equation')).toHaveTextContent('x ≥ −2');
    expect(screen.getByTestId('junior-linear-inequality-ray')).toHaveAttribute('data-direction', 'right');
    expect(screen.getByTestId('junior-linear-inequality-endpoint')).toHaveAttribute('data-endpoint-type', 'closed');
    expect(screen.getByRole('img').getAttribute('aria-label') ?? '').toMatch(/实心端点，包含边界值/);
  });

  it('将无效参数安全回退到有效默认值，并将进度限制在四步范围', () => {
    const { rerender } = render(<JuniorLinearInequalityAnimation params={{ a: 0, b: Number.NaN, c: 99, relation: 9 }} progress={-2} quality="medium" />);
    expect(screen.getByTestId('junior-linear-inequality-equation')).toHaveTextContent('−2x + 2 < 6');
    expect(screen.getByTestId('junior-linear-inequality-status')).toHaveTextContent('进度 0%');
    expect(screen.queryByTestId('junior-linear-inequality-ray')).not.toBeInTheDocument();

    rerender(<JuniorLinearInequalityAnimation params={defaultParams} progress={Number.POSITIVE_INFINITY} quality="medium" />);
    expect(screen.getByTestId('junior-linear-inequality-status')).toHaveTextContent('进度 0%');
  });

  it('数轴刻度数量受控，分数端点在数轴上以精确约分文字呈现', () => {
    render(<JuniorLinearInequalityAnimation params={{ a: 3, b: 0, c: 5, relation: 2 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('junior-linear-inequality-equation')).toHaveTextContent('x > 5/3');
    expect(screen.getByTestId('junior-linear-inequality-endpoint')).toBeInTheDocument();
    expect(screen.getAllByTestId('junior-linear-inequality-tick').length).toBeLessThanOrEqual(20);
  });
});
