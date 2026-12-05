import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HyperbolaEccentricityAnimation from './HyperbolaEccentricityAnimation';

const defaultParams = { transverseSemiAxis: 3, axisRatio: 4 / 3, orientation: 0 };

describe('双曲线离心率专属动画', () => {
  it('显示水平 3-4-5 标准双曲线与 e=5/3', () => {
    const { container, getByRole, getByText } = render(
      <HyperbolaEccentricityAnimation params={defaultParams} progress={1} quality="medium" />,
    );
    expect(getByRole('img').getAttribute('aria-label')).toContain('水平实轴双曲线');
    expect(getByRole('img').getAttribute('aria-label')).toContain('b/a=1.333');
    expect(getByRole('img').getAttribute('aria-label')).toContain('e=c/a=1.667');
    expect(getByText('x²/9 − y²/16 = 1')).toBeInTheDocument();
    expect(getByText('e=c/a=1.667（始终大于 1）')).toBeInTheDocument();
    expect(container.querySelectorAll('.hyperbola-eccentricity-branch')).toHaveLength(2);
    expect(container.querySelector('[data-testid="hyperbola-eccentricity-stage"]')).toHaveAttribute('data-eccentricity', '1.667');
  });

  it('按进度从正的起始轴比连续变到目标值，离心率仍大于 1', () => {
    const { container, rerender } = render(
      <HyperbolaEccentricityAnimation params={{ ...defaultParams, axisRatio: 1.5 }} progress={0} quality="medium" />,
    );
    const stage = container.querySelector('[data-testid="hyperbola-eccentricity-stage"]');
    expect(stage).toHaveAttribute('data-axis-ratio', '0.250');
    expect(Number(stage?.getAttribute('data-eccentricity'))).toBeGreaterThan(1);
    rerender(<HyperbolaEccentricityAnimation params={{ ...defaultParams, axisRatio: 1.5 }} progress={0.5} quality="medium" />);
    expect(stage).toHaveAttribute('data-axis-ratio', '0.875');
    rerender(<HyperbolaEccentricityAnimation params={{ ...defaultParams, axisRatio: 1.5 }} progress={1} quality="medium" />);
    expect(stage).toHaveAttribute('data-axis-ratio', '1.500');
    expect(stage).toHaveAttribute('data-eccentricity', '1.803');
  });

  it('竖直实轴交换方程变量但保持相同离心率和半轴比', () => {
    const { getByRole, getByText } = render(
      <HyperbolaEccentricityAnimation params={{ ...defaultParams, orientation: 1 }} progress={1} quality="medium" />,
    );
    expect(getByRole('img').getAttribute('aria-label')).toContain('竖直实轴双曲线');
    expect(getByText('y²/9 − x²/16 = 1')).toBeInTheDocument();
    expect(getByText('e=c/a=1.667（始终大于 1）')).toBeInTheDocument();
  });
});
