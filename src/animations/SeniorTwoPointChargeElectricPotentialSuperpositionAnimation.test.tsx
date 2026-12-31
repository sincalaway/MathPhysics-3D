import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorTwoPointChargeElectricPotentialSuperpositionAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.8, quality: 'medium' };

describe('高中物理：同一直线上两个点电荷的标量电势叠加', () => {
  it('默认参数显示两项带符号标量电势和代数和', () => {
    render(<Animation {...base} />);
    expect(screen.getByTestId('senior-two-point-charge-electric-potential-superposition-2d')).toHaveAttribute('data-step', '3');
    expect(screen.getByTestId('two-point-potential-v1')).toHaveTextContent('89875.52 V');
    expect(screen.getByTestId('two-point-potential-v2')).toHaveTextContent('−22468.88 V');
    expect(screen.getByTestId('two-point-total-potential')).toHaveTextContent('67406.64 V');
    expect(screen.getByRole('img')).toHaveAccessibleName(/电势是标量/);
  });

  it('三步先定位，再显示单源贡献，最后显示标量叠加公式', () => {
    const { rerender } = render(<Animation {...base} progress={0} />);
    const stage = screen.getByTestId('senior-two-point-charge-electric-potential-superposition-2d');
    expect(stage).toHaveAttribute('data-step', '1');
    expect(screen.queryByText(/V₁=kₑq₁\/r₁/)).not.toBeInTheDocument();

    rerender(<Animation {...base} progress={0.5} />);
    expect(stage).toHaveAttribute('data-step', '2');
    expect(screen.getByText(/V₁=kₑq₁\/r₁/)).toBeInTheDocument();
    expect(screen.getByText(/V₂=kₑq₂\/r₂/)).toBeInTheDocument();
    expect(screen.queryByTestId('two-point-potential-sum-equation')).not.toBeInTheDocument();

    rerender(<Animation {...base} progress={1} />);
    expect(stage).toHaveAttribute('data-step', '3');
    expect(screen.getByTestId('two-point-potential-sum-equation')).toBeInTheDocument();
    expect(screen.queryByTestId('two-point-potential-vector')).not.toBeInTheDocument();
  });

  it('等量异号电荷居中时标量电势抵消为零，并区分电势与电场', () => {
    render(<Animation {...base} params={{ charge1MicroC: 1, charge2MicroC: -1, distance1Cm: 30, distance2Cm: 30 }} />);
    const stage = screen.getByTestId('senior-two-point-charge-electric-potential-superposition-2d');
    expect(stage).toHaveAttribute('data-total-potential', '0');
    expect(screen.getByTestId('two-point-potential-v1')).toHaveTextContent('29958.51 V');
    expect(screen.getByTestId('two-point-potential-v2')).toHaveTextContent('−29958.51 V');
    expect(screen.getByTestId('two-point-total-potential')).toHaveTextContent('0 V');
    expect(screen.getByText(/零电势表示代数抵消，不据此推定电场为零/)).toBeInTheDocument();
  });

  it('单个源电荷为零时只显示另一项的带符号电势', () => {
    render(<Animation {...base} params={{ charge1MicroC: 0, charge2MicroC: -2, distance1Cm: 30, distance2Cm: 20 }} />);
    expect(screen.getByTestId('two-point-potential-v1')).toHaveTextContent('0 V');
    expect(screen.getByTestId('two-point-potential-v2')).toHaveTextContent('−89875.52 V');
    expect(screen.getByTestId('two-point-total-potential')).toHaveTextContent('−89875.52 V');
  });
});
