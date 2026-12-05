import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import EllipseEccentricityAnimation from './EllipseEccentricityAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('椭圆离心率专属动画', () => {
  it('默认显示 a=5、b=3、c=4、e=0.8 以及焦点和标准方程', () => {
    const { container } = render(<EllipseEccentricityAnimation {...baseProps} params={{ majorAxis: 5, axisRatio: 0.6 }} />);
    const stage = screen.getByTestId('ellipse-eccentricity-stage');
    expect(stage).toHaveAttribute('data-axis-ratio', '0.600');
    expect(stage).toHaveAttribute('data-eccentricity', '0.800');
    expect(screen.getByRole('img', { name: /水平长轴，a=5，b=3，c=4，b\/a=0\.600，e=c\/a=0\.800/ })).toBeInTheDocument();
    expect(screen.getByText('x²/25 + y²/9 = 1')).toBeInTheDocument();
    expect(screen.getByText('a=5，b=3，c=4')).toBeInTheDocument();
    expect(screen.getByText('e=c/a=0.800')).toBeInTheDocument();
    expect(container.querySelectorAll('ellipse')).toHaveLength(1);
    expect(container.querySelectorAll('.ellipse-eccentricity-focus')).toHaveLength(2);
  });

  it('动画进度从圆插值到目标轴比，并由当前焦距更新离心率', () => {
    const { rerender, container } = render(<EllipseEccentricityAnimation {...baseProps} progress={0} params={{ majorAxis: 5, axisRatio: 0.6 }} />);
    const stage = screen.getByTestId('ellipse-eccentricity-stage');
    expect(stage).toHaveAttribute('data-axis-ratio', '1.000');
    expect(stage).toHaveAttribute('data-eccentricity', '0.000');
    expect(screen.getByRole('img', { name: /这是圆，两个焦点重合/ })).toBeInTheDocument();
    expect(container.querySelectorAll('.ellipse-eccentricity-focus')).toHaveLength(1);

    rerender(<EllipseEccentricityAnimation {...baseProps} progress={0.5} params={{ majorAxis: 5, axisRatio: 0.6 }} />);
    expect(stage).toHaveAttribute('data-axis-ratio', '0.800');
    expect(stage).toHaveAttribute('data-eccentricity', '0.600');
    expect(screen.getByText('e=c/a=0.600')).toBeInTheDocument();

    rerender(<EllipseEccentricityAnimation {...baseProps} progress={1} params={{ majorAxis: 5, axisRatio: 0.6 }} />);
    expect(stage).toHaveAttribute('data-axis-ratio', '0.600');
    expect(stage).toHaveAttribute('data-eccentricity', '0.800');
  });

  it('改变整体尺度不改变固定目标轴比下的离心率', () => {
    const { rerender } = render(<EllipseEccentricityAnimation {...baseProps} params={{ majorAxis: 3, axisRatio: 0.6 }} />);
    const stage = screen.getByTestId('ellipse-eccentricity-stage');
    expect(stage).toHaveAttribute('data-eccentricity', '0.800');
    rerender(<EllipseEccentricityAnimation {...baseProps} params={{ majorAxis: 5, axisRatio: 0.6 }} />);
    expect(stage).toHaveAttribute('data-eccentricity', '0.800');
    expect(screen.getByText('a=5，b=3，c=4')).toBeInTheDocument();
  });

  it('目标比例为 1 时全程保持圆形，窄屏舞台可聚焦', () => {
    render(<EllipseEccentricityAnimation {...baseProps} progress={1} params={{ majorAxis: 4, axisRatio: 1 }} />);
    const stage = screen.getByRole('region', { name: /椭圆离心率动画.*方向键/ });
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveAttribute('data-axis-ratio', '1.000');
    expect(stage).toHaveAttribute('data-eccentricity', '0.000');
    expect(screen.getByText('e=c/a=0.000')).toBeInTheDocument();
  });
});
