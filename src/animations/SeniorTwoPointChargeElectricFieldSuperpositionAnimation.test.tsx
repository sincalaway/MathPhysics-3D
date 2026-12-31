import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorTwoPointChargeElectricFieldSuperpositionAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.8, quality: 'medium' };

describe('高中物理：同一直线上两个点电荷的电场叠加', () => {
  it('默认参数分别显示两源贡献、带符号合场和方向', () => {
    render(<Animation {...base} />);
    expect(screen.getByTestId('senior-two-point-charge-electric-field-superposition-2d')).toHaveAttribute('data-direction', '1');
    expect(screen.getByTestId('two-point-charge-e1')).toHaveTextContent('449377.59 N/C');
    expect(screen.getByTestId('two-point-charge-e2')).toHaveTextContent('−56172.2 N/C');
    expect(screen.getByTestId('two-point-charge-net-field')).toHaveTextContent('393205.39 N/C');
    expect(screen.getByTestId('two-point-charge-net-direction')).toHaveTextContent('向右（沿 +x）');
    expect(screen.getByRole('img')).toHaveAccessibleName(/场点 P 在两者之间/);
  });

  it('逐步显示 E1、E2 与合场矢量，并标出代数相加式', () => {
    const { rerender } = render(<Animation {...base} progress={0} />);
    const stage = screen.getByTestId('senior-two-point-charge-electric-field-superposition-2d');
    expect(stage).toHaveAttribute('data-step', '1');
    expect(screen.queryByTestId('two-point-charge-e1-vector')).not.toBeInTheDocument();

    rerender(<Animation {...base} progress={0.5} />);
    expect(stage).toHaveAttribute('data-step', '2');
    expect(screen.getByTestId('two-point-charge-e1-vector')).toHaveAttribute('data-direction', '1');
    expect(screen.getByTestId('two-point-charge-e2-vector')).toHaveAttribute('data-direction', '-1');
    expect(screen.queryByTestId('two-point-charge-net-vector')).not.toBeInTheDocument();

    rerender(<Animation {...base} progress={1} />);
    expect(stage).toHaveAttribute('data-step', '3');
    expect(screen.getByTestId('two-point-charge-net-vector')).toHaveAttribute('data-direction', '1');
    expect(screen.getByText(/Eₓ=E₁ₓ\+E₂ₓ/)).toBeInTheDocument();
  });

  it('等量同号电荷居中相消时不画合场方向箭头', () => {
    const { container } = render(<Animation {...base} params={{ charge1MicroC: 1, charge2MicroC: 1, distance1Cm: 30, distance2Cm: 30 }} />);
    const stage = screen.getByTestId('senior-two-point-charge-electric-field-superposition-2d');
    expect(stage).toHaveAttribute('data-direction', '0');
    expect(screen.getByTestId('two-point-charge-net-field')).toHaveTextContent('0 N/C');
    expect(screen.getByTestId('two-point-charge-net-direction')).toHaveTextContent('方向无定义');
    expect(container.querySelector('[data-testid="two-point-charge-net-vector"]')).toBeNull();
  });

  it('等量异号电荷居中时两贡献同向，且零源贡献不画方向箭头', () => {
    const { rerender } = render(<Animation {...base} params={{ charge1MicroC: 1, charge2MicroC: -1, distance1Cm: 30, distance2Cm: 30 }} />);
    expect(screen.getByTestId('two-point-charge-e1')).toHaveTextContent('99861.69 N/C');
    expect(screen.getByTestId('two-point-charge-e2')).toHaveTextContent('99861.69 N/C');
    expect(screen.getByTestId('two-point-charge-net-field')).toHaveTextContent('199723.37 N/C');
    rerender(<Animation {...base} params={{ charge1MicroC: 0, charge2MicroC: -1, distance1Cm: 30, distance2Cm: 30 }} />);
    expect(screen.queryByTestId('two-point-charge-e1-vector')).not.toBeInTheDocument();
    expect(screen.getByTestId('two-point-charge-e2-vector')).toHaveAttribute('data-direction', '1');
  });
});
