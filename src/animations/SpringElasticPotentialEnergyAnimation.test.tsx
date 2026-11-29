import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SpringElasticPotentialEnergyAnimation from './SpringElasticPotentialEnergyAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('弹簧弹性势能专属 SVG 动画', () => {
  it('显示默认势能、准静态外力功与相反符号的弹簧力功', () => {
    render(<SpringElasticPotentialEnergyAnimation {...baseProps} params={{ springConstantNPerM: 40, displacementM: 0.05 }} />);
    expect(screen.getByRole('img', { name: /劲度系数 40 牛每米，当前形变量 \+0\.050 米，弹性势能 0\.050 焦/ })).toBeInTheDocument();
    expect(screen.getByTestId('spring-elastic-energy-readout')).toHaveTextContent('0.050 J');
    expect(screen.getByTestId('spring-elastic-energy-readout')).toHaveTextContent('外力准静态功（从 x=0）+0.050 J');
    expect(screen.getByTestId('spring-elastic-energy-readout')).toHaveTextContent('弹簧力做功 Wₛ（从 x=0）−0.050 J');
    expect(screen.getByTestId('spring-elastic-energy-equation')).toHaveTextContent('Uₛ=½kx²');
    expect(screen.getByTestId('spring-energy-curve')).toBeInTheDocument();
    expect(screen.getByTestId('spring-energy-force-arrow')).toBeInTheDocument();
  });

  it('给等幅压缩与伸长相同的势能并让恢复力箭头指向平衡位置', () => {
    const { rerender } = render(<SpringElasticPotentialEnergyAnimation {...baseProps} params={{ springConstantNPerM: 50, displacementM: -0.04 }} />);
    expect(screen.getByTestId('spring-elastic-energy-readout')).toHaveTextContent('0.040 J');
    let arrow = screen.getByTestId('spring-energy-force-arrow');
    expect(Number(arrow.getAttribute('x2'))).toBeGreaterThan(Number(arrow.getAttribute('x1')));

    rerender(<SpringElasticPotentialEnergyAnimation {...baseProps} params={{ springConstantNPerM: 50, displacementM: 0.04 }} />);
    expect(screen.getByTestId('spring-elastic-energy-readout')).toHaveTextContent('0.040 J');
    arrow = screen.getByTestId('spring-energy-force-arrow');
    expect(Number(arrow.getAttribute('x2'))).toBeLessThan(Number(arrow.getAttribute('x1')));
  });

  it('进度只按目标形变量缩放，能量按形变量平方变化', () => {
    render(<SpringElasticPotentialEnergyAnimation {...baseProps} progress={0.5} params={{ springConstantNPerM: 40, displacementM: 0.05 }} />);
    expect(screen.getByRole('img', { name: /当前形变量 \+0\.025 米/ })).toBeInTheDocument();
    expect(screen.getByTestId('spring-elastic-energy-readout')).toHaveTextContent('0.013 J');
    expect(screen.getByRole('img', { name: /不表示真实时间/ })).toBeInTheDocument();
  });

  it('在未形变位置显示零势能、零功且隐藏恢复力箭头', () => {
    render(<SpringElasticPotentialEnergyAnimation {...baseProps} params={{ springConstantNPerM: 40, displacementM: 0 }} />);
    expect(screen.getByTestId('spring-elastic-energy-readout')).toHaveTextContent('0.000 J');
    expect(screen.getByTestId('spring-energy-equilibrium')).toBeInTheDocument();
    expect(screen.queryByTestId('spring-energy-force-arrow')).not.toBeInTheDocument();
  });
});
