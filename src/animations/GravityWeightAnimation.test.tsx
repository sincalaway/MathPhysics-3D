import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GravityWeightAnimation from './GravityWeightAnimation';

describe('地球和月球重力/重量 SVG 动画', () => {
  it('默认展示相同质量与按当地 g 计算的重量，比较条保持约六分之一比例', () => {
    render(<GravityWeightAnimation params={{ massKg: 5 }} progress={0} quality="medium" />);
    expect(screen.getByTestId('gravity-weight-readout')).toHaveTextContent('5 kg（两处相同）');
    expect(screen.getByTestId('gravity-weight-readout')).toHaveTextContent('49 N');
    expect(screen.getByTestId('gravity-weight-readout')).toHaveTextContent('8.1 N');
    expect(screen.getByTestId('gravity-weight-earth-bar')).toHaveAttribute('width', '150');
    expect(Number(screen.getByTestId('gravity-weight-moon-bar').getAttribute('width'))).toBeCloseTo(150 * 1.62 / 9.8, 8);
    expect(screen.getByRole('img')).toHaveAccessibleName(/质量在两处均为 5 千克.*49 牛.*8.1 牛/);
    expect(screen.getByTestId('gravity-weight-status')).toHaveTextContent('不模拟秤的表观读数');
    expect(screen.getByTestId('gravity-weight-step')).toHaveTextContent('讲解步骤 1/4');
  });

  it('改变质量后两处重量同比变化，但质量读数仍相同', () => {
    render(<GravityWeightAnimation params={{ massKg: 10 }} progress={0.99} quality="medium" />);
    expect(screen.getByTestId('gravity-weight-readout')).toHaveTextContent('10 kg（两处相同）');
    expect(screen.getByTestId('gravity-weight-readout')).toHaveTextContent('98 N');
    expect(screen.getByTestId('gravity-weight-readout')).toHaveTextContent('16.2 N');
    expect(screen.getByTestId('gravity-weight-step')).toHaveTextContent('讲解步骤 4/4');
  });

  it('对异常或超出范围的外部参数安全回退到 5 kg', () => {
    render(<GravityWeightAnimation params={{ massKg: Number.POSITIVE_INFINITY }} progress={Number.NaN} quality="medium" />);
    expect(screen.getByTestId('gravity-weight-readout')).toHaveTextContent('5 kg（两处相同）');
    expect(screen.getByTestId('gravity-weight-step')).toHaveTextContent('讲解步骤 1/4');
  });
});
