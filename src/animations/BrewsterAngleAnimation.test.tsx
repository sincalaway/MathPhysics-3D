import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import BrewsterAngleAnimation from './BrewsterAngleAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('布儒斯特角与反射偏振动画', () => {
  it('默认空气到冠玻璃读数符合近似 Brewster 几何且说明角度差', () => {
    render(<BrewsterAngleAnimation {...base} />);
    const stage = screen.getByTestId('brewster-angle-stage');
    expect(stage).toHaveAttribute('data-incidence-angle-deg', '56.659');
    expect(stage).toHaveAttribute('data-brewster-angle-deg', '56.659');
    expect(stage).toHaveAttribute('data-angle-difference-deg', '-0.000293');
    expect(stage).toHaveAttribute('data-refraction-angle-deg', '33.341');
    expect(stage).toHaveAttribute('data-brewster-near', 'true');
    expect(stage).toHaveAttribute('data-rays-approximately-perpendicular', 'true');
    expect(screen.getByTestId('brewster-angle-readouts')).toHaveTextContent('56.659°');
    expect(screen.getByTestId('brewster-angle-status')).toHaveTextContent('精确 θᵢ=θB 处');
    expect(screen.getByTestId('brewster-angle-status')).toHaveTextContent('非偏振入射');
    expect(screen.getByRole('img')).toHaveAccessibleName(/角差 0\.000293 度.*角度分辨率内接近 Brewster 条件/);
  });

  it('介质折射率和入射角联动更新 Snell 折射角及近似匹配状态', () => {
    const { rerender } = render(<BrewsterAngleAnimation {...base} params={{ refractiveIndexN2: 1.333, incidenceAngleDeg: 53.123 }} />);
    const stage = screen.getByTestId('brewster-angle-stage');
    expect(stage).toHaveAttribute('data-brewster-angle-deg', '53.123');
    expect(stage).toHaveAttribute('data-refraction-angle-deg', '36.877');
    expect(stage).toHaveAttribute('data-brewster-near', 'true');
    rerender(<BrewsterAngleAnimation {...base} params={{ refractiveIndexN2: 1.333, incidenceAngleDeg: 40 }} />);
    expect(stage).toHaveAttribute('data-brewster-near', 'false');
    expect(screen.getByTestId('brewster-angle-status')).toHaveTextContent('不计算此时的偏振状态、反射率或偏振度');
  });

  it('四步讲解改变强调状态而非模拟光传播时间', () => {
    const { rerender } = render(<BrewsterAngleAnimation {...base} progress={0} />);
    const stage = screen.getByTestId('brewster-angle-stage');
    expect(stage).toHaveAttribute('data-step', '0');
    expect(screen.getByText(/进度只控制讲解步骤，不表示光传播时间/)).toBeInTheDocument();
    rerender(<BrewsterAngleAnimation {...base} progress={0.25} />);
    expect(stage).toHaveAttribute('data-step', '1');
    rerender(<BrewsterAngleAnimation {...base} progress={0.5} />);
    expect(stage).toHaveAttribute('data-step', '2');
    rerender(<BrewsterAngleAnimation {...base} progress={1} />);
    expect(stage).toHaveAttribute('data-step', '3');
    expect(screen.getByText(/tan θB = n₂ \/ n₁/)).toBeInTheDocument();
  });
});
