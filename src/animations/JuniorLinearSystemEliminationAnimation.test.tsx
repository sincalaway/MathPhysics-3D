import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorLinearSystemEliminationAnimation from './JuniorLinearSystemEliminationAnimation';

const defaultParams = { a: 2, k: 2, u: 7, v: 6 };

const renderAnimation = (progress: number, params = defaultParams) =>
  render(<JuniorLinearSystemEliminationAnimation params={params} progress={progress} quality="medium" />);

describe('JuniorLinearSystemEliminationAnimation', () => {
  it('从原方程组开始，按进度展示倍乘、相加消元、解 x、回代、写有序对和检验', () => {
    const { rerender } = renderAnimation(0);
    expect(screen.getByTestId('junior-linear-system-elimination-stage')).toHaveAttribute('role', 'region');
    expect(screen.getByRole('img').getAttribute('aria-label') ?? '').toMatch(/第 1 步，共 7 步.*原方程组/);
    expect(screen.getAllByTestId('junior-linear-system-elimination-line').map((line) => line.textContent)).toEqual([
      '2x + y = 7',
      'x − 2y = 6',
    ]);

    rerender(<JuniorLinearSystemEliminationAnimation params={defaultParams} progress={0.15} quality="medium" />);
    expect(screen.getAllByTestId('junior-linear-system-elimination-line')[0]).toHaveTextContent('4x + 2y = 14');

    rerender(<JuniorLinearSystemEliminationAnimation params={defaultParams} progress={0.3} quality="medium" />);
    expect(screen.getByText('2y − 2y = 0')).toBeInTheDocument();
    expect(screen.getAllByText('5x = 20')).toHaveLength(2);

    rerender(<JuniorLinearSystemEliminationAnimation params={defaultParams} progress={0.45} quality="medium" />);
    expect(screen.getByText('x = 20/5 = 4')).toBeInTheDocument();

    rerender(<JuniorLinearSystemEliminationAnimation params={defaultParams} progress={0.6} quality="medium" />);
    expect(screen.getByText('y = 7 − 2×(4) = −1')).toBeInTheDocument();

    rerender(<JuniorLinearSystemEliminationAnimation params={defaultParams} progress={0.75} quality="medium" />);
    expect(screen.getAllByText('(4, −1)')).toHaveLength(2);

    rerender(<JuniorLinearSystemEliminationAnimation params={defaultParams} progress={1} quality="medium" />);
    expect(screen.getByText('2×(4) + (−1) = 7 ✓')).toBeInTheDocument();
    expect(screen.getByText('4 − 2×(−1) = 6 ✓')).toBeInTheDocument();
    expect(screen.getByText('两式均成立 ✓')).toBeInTheDocument();
  });

  it('对非整数唯一解使用精确约分分数，并在两个原方程中检验', () => {
    renderAnimation(1, { a: 2, k: 2, u: 7, v: 5 });
    expect(screen.getByTestId('junior-linear-system-elimination-readout')).toHaveTextContent('(19/5, −3/5)');
    expect(screen.getByText('2×(19/5) + (−3/5) = 7 ✓')).toBeInTheDocument();
    expect(screen.getByText('19/5 − 2×(−3/5) = 5 ✓')).toBeInTheDocument();
    expect(screen.getByTestId('junior-linear-system-elimination-status')).toHaveTextContent('进度只切换七个讲解步骤');
  });

  it('无效参数回退到有效默认值，超范围进度被限制', () => {
    renderAnimation(Number.POSITIVE_INFINITY, { a: 99, k: 0, u: Number.NaN, v: 13 });
    expect(screen.getAllByTestId('junior-linear-system-elimination-line')[0]).toHaveTextContent('2x + y = 7');
    expect(screen.getByRole('img').getAttribute('aria-label') ?? '').toMatch(/第 1 步，共 7 步/);
    expect(screen.getByTestId('junior-linear-system-elimination-status')).toHaveTextContent('进度只切换七个讲解步骤');
  });
});
