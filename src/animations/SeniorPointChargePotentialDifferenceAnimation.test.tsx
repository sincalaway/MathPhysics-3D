import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorPointChargePotentialDifferenceAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.8, quality: 'medium' };

describe('高中物理：单个点电荷产生的两点间电势差', () => {
  it('默认值显示 V_A、V_B 和按 B−A 次序的负电势差', () => {
    render(<Animation {...base} />);
    const stage = screen.getByTestId('senior-point-charge-potential-difference-2d');
    expect(stage).toHaveAttribute('data-potential-a', '89875.517923');
    expect(stage).toHaveAttribute('data-potential-b', '44937.758961');
    expect(stage).toHaveAttribute('data-delta-v', '-44937.758961');
    expect(stage).toHaveAttribute('data-delta-sign', 'negative');
    expect(screen.getByTestId('potential-difference-delta')).toHaveTextContent('−44937.76 V');
    expect(screen.getByRole('img')).toHaveAccessibleName(/ΔV_AB=V_B−V_A/);
  });

  it('负源电荷保持 A/B 次序并使相同距离顺序的电势差为正', () => {
    render(<Animation {...base} params={{ sourceChargeMicroC: -2, distanceACm: 20, distanceBCm: 40 }} />);
    const stage = screen.getByTestId('senior-point-charge-potential-difference-2d');
    expect(stage).toHaveAttribute('data-delta-sign', 'positive');
    expect(screen.getByTestId('potential-difference-a')).toHaveTextContent('−89875.52 V');
    expect(screen.getByTestId('potential-difference-b')).toHaveTextContent('−44937.76 V');
    expect(screen.getByTestId('potential-difference-delta')).toHaveTextContent('+44937.76 V');
  });

  it('Q=0 或 r_A=r_B 时电势差为零', () => {
    const { rerender } = render(<Animation {...base} params={{ sourceChargeMicroC: 0 }} />);
    expect(screen.getByTestId('potential-difference-delta')).toHaveTextContent('0 V');
    rerender(<Animation {...base} params={{ sourceChargeMicroC: 2, distanceACm: 30, distanceBCm: 30 }} />);
    expect(screen.getByTestId('potential-difference-delta')).toHaveTextContent('0 V');
    expect(screen.getByText(/零电荷或 r_A=r_B/)).toBeInTheDocument();
  });

  it('三阶段依次定位、计算两点电势、计算电势差', () => {
    const { rerender } = render(<Animation {...base} progress={0} />);
    const stage = screen.getByTestId('senior-point-charge-potential-difference-2d');
    expect(stage).toHaveAttribute('data-step', '1');
    rerender(<Animation {...base} progress={0.5} />);
    expect(stage).toHaveAttribute('data-step', '2');
    expect(screen.getByText('V_A=kₑQ/r_A')).toBeInTheDocument();
    rerender(<Animation {...base} progress={1} />);
    expect(stage).toHaveAttribute('data-step', '3');
    expect(screen.getByTestId('point-charge-potential-difference-equation')).toBeInTheDocument();
  });
});
