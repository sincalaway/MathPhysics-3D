import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HyperbolaStandardFormAnimation from './HyperbolaStandardFormAnimation';

const defaultParams = { major: 3, conjugate: 4, orientation: 0, branch: 1 };

describe('双曲线标准方程专属动画', () => {
  it('默认显示水平右支、3-4-5焦点、渐近线和距离差关系', () => {
    const { container, getByRole, getByText } = render(<HyperbolaStandardFormAnimation params={defaultParams} progress={0.5} quality="medium" />);
    expect(getByRole('img').getAttribute('aria-label')).toContain('水平实轴双曲线');
    expect(getByRole('img').getAttribute('aria-label')).toContain('F₁=(−5,0)，F₂=(5,0)');
    expect(getByText(/中心到焦点距离 c = 5/)).toBeInTheDocument();
    expect(getByText('x²/9 − y²/16 = 1')).toBeInTheDocument();
    expect(getByText('y = ±(4/3)x')).toBeInTheDocument();
    expect(getByText('|PF₁−PF₂| ≈ 6；理论值 2a=6')).toBeInTheDocument();
    expect(container.querySelectorAll('.hyperbola-branch-path')).toHaveLength(2);
    expect(container.querySelector('.hyperbola-guide-rectangle')).toHaveAttribute('width', '144');
    expect(container.querySelector('.hyperbola-guide-rectangle')).toHaveAttribute('height', '192');
    expect(container.querySelector('.hyperbola-moving-point')).toHaveAttribute('cx', '432');
    expect(container.querySelector('.hyperbola-moving-point')).toHaveAttribute('cy', '210');
    expect(container.querySelector('.hyperbola-standard-readout')).not.toHaveAttribute('aria-live');
  });

  it('竖直实轴和下支切换后点落在对应实轴顶点', () => {
    const { getByRole, getByText, container } = render(
      <HyperbolaStandardFormAnimation params={{ ...defaultParams, orientation: 1, branch: -1 }} progress={0.5} quality="medium" />,
    );
    expect(getByRole('img').getAttribute('aria-label')).toContain('竖直实轴双曲线');
    expect(getByRole('img').getAttribute('aria-label')).toContain('下支');
    expect(getByText('y²/9 − x²/16 = 1')).toBeInTheDocument();
    expect(getByText('y = ±(3/4)x')).toBeInTheDocument();
    expect(container.querySelector('.hyperbola-guide-rectangle')).toHaveAttribute('width', '192');
    expect(container.querySelector('.hyperbola-guide-rectangle')).toHaveAttribute('height', '144');
    expect(container.querySelector('.hyperbola-moving-point')).toHaveAttribute('cx', '360');
    expect(container.querySelector('.hyperbola-moving-point')).toHaveAttribute('cy', '282');
  });

  it('双曲线两支同时保留，运动点随进度沿选定分支变化', () => {
    const { container, rerender } = render(<HyperbolaStandardFormAnimation params={defaultParams} progress={0.5} quality="medium" />);
    const point = container.querySelector('.hyperbola-moving-point');
    expect(point).toHaveAttribute('cx', '432');
    rerender(<HyperbolaStandardFormAnimation params={{ ...defaultParams, branch: -1 }} progress={0.5} quality="medium" />);
    expect(container.querySelectorAll('.hyperbola-branch-path')).toHaveLength(2);
    expect(container.querySelector('.hyperbola-moving-point')).toHaveAttribute('cx', '288');
  });
});
