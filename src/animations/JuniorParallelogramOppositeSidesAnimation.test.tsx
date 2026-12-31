import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorParallelogramOppositeSidesAnimation from './JuniorParallelogramOppositeSidesAnimation';

const defaultParams = { width: 5, height: 4, shear: 1 };

function renderAnimation(progress = 0, params = defaultParams) {
  return render(<JuniorParallelogramOppositeSidesAnimation params={params} progress={progress} quality="medium" />);
}

describe('JuniorParallelogramOppositeSidesAnimation', () => {
  it('默认展示平行四边形定义、有效几何和具名可聚焦舞台', () => {
    renderAnimation();
    const stage = screen.getByTestId('junior-parallelogram-opposite-sides-stage');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveAttribute('aria-label', expect.stringContaining('方向键'));
    expect(stage.querySelector('svg[role="img"]')).toHaveAttribute('aria-label', expect.stringContaining('AB 平行 CD'));
    expect(stage.querySelector('[data-testid="junior-parallelogram-opposite-sides-diagonal"]')).toBeNull();
    expect(screen.getByTestId('junior-parallelogram-opposite-sides-readout')).toHaveTextContent('AB5CD5');
    expect(screen.getByTestId('junior-parallelogram-opposite-sides-step')).toHaveTextContent('平行四边形的定义');
  });

  it('第二步显示对角线与两组内错角，第三步给出 ASA 和两组对应边', () => {
    const { rerender } = renderAnimation(0.5);
    const stage = screen.getByTestId('junior-parallelogram-opposite-sides-stage');
    expect(stage.querySelector('[data-testid="junior-parallelogram-opposite-sides-diagonal"]')).not.toBeNull();
    expect(stage).toHaveTextContent('∠ABD = ∠CDB');
    expect(stage).toHaveTextContent('∠ADB = ∠CBD');
    expect(stage).not.toHaveTextContent('△ABD ≅ △CDB（ASA）');

    rerender(<JuniorParallelogramOppositeSidesAnimation params={defaultParams} progress={1} quality="medium" />);
    expect(stage).toHaveTextContent('△ABD ≅ △CDB（ASA）');
    expect(stage).toHaveTextContent('AB = CD');
    expect(stage).toHaveTextContent('AD = BC');
    expect(stage.querySelectorAll('polygon')).toHaveLength(3);
  });

  it('参数变化同步更新两组相等边长', () => {
    renderAnimation(1, { width: 6, height: 3, shear: 0 });
    expect(screen.getByTestId('junior-parallelogram-opposite-sides-readout')).toHaveTextContent('AB6CD6');
    expect(screen.getByTestId('junior-parallelogram-opposite-sides-readout')).toHaveTextContent('AD3BC3');
    expect(screen.getByTestId('junior-parallelogram-opposite-sides-stage')).toHaveAttribute('data-testid', 'junior-parallelogram-opposite-sides-stage');
  });
});
