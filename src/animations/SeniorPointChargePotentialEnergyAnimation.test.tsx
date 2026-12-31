import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorPointChargePotentialEnergyAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.8, quality: 'medium' };

describe('高中物理：点电荷的电势与电势能', () => {
  it('默认参数显示正电势与正电势能，并标明无穷远参考零点', () => {
    render(<Animation {...base} />);
    const stage = screen.getByTestId('senior-point-charge-potential-energy-2d');
    expect(stage).toHaveAttribute('data-potential-sign', 'positive');
    expect(stage).toHaveAttribute('data-energy-sign', 'positive');
    expect(stage).toHaveAttribute('data-potential-v', '59917.011949');
    expect(stage).toHaveAttribute('data-potential-energy-j', '0.059917012');
    expect(screen.getByTestId('point-charge-potential-source')).toHaveTextContent('+2 μC');
    expect(screen.getByTestId('point-charge-potential-test')).toHaveTextContent('+1 μC');
    expect(screen.getByTestId('point-charge-potential-v')).toHaveTextContent('V=+59917.01 V');
    expect(screen.getByTestId('point-charge-potential-u')).toHaveTextContent('U=+0.059917 J');
    expect(screen.getByRole('img')).toHaveAccessibleName(/无穷远处取零/);
    expect(screen.getByText(/V\(∞\)=0，U\(∞\)=0/)).toBeInTheDocument();
  });

  it('负源电荷使 V 为负，异号试探电荷使 U 为负而 V 不变', () => {
    const { rerender } = render(<Animation {...base} params={{ sourceChargeMicroC: -3, testChargeMicroC: 1, distanceCm: 20 }} />);
    const stage = screen.getByTestId('senior-point-charge-potential-energy-2d');
    expect(stage).toHaveAttribute('data-potential-sign', 'negative');
    expect(stage).toHaveAttribute('data-energy-sign', 'negative');
    expect(screen.getByTestId('point-charge-potential-v')).toHaveTextContent('V=−134813.28 V');
    expect(screen.getByTestId('point-charge-potential-u')).toHaveTextContent('U=−0.134813 J');

    rerender(<Animation {...base} params={{ sourceChargeMicroC: 2, testChargeMicroC: -1, distanceCm: 30 }} />);
    expect(stage).toHaveAttribute('data-potential-sign', 'positive');
    expect(stage).toHaveAttribute('data-energy-sign', 'negative');
    expect(screen.getByTestId('point-charge-potential-v')).toHaveTextContent('V=+59917.01 V');
    expect(screen.getByTestId('point-charge-potential-u')).toHaveTextContent('U=−0.059917 J');
  });

  it('零试探电荷不改变源电势，但电势能为零', () => {
    render(<Animation {...base} params={{ testChargeMicroC: 0 }} />);
    const stage = screen.getByTestId('senior-point-charge-potential-energy-2d');
    expect(stage).toHaveAttribute('data-potential-sign', 'positive');
    expect(stage).toHaveAttribute('data-energy-sign', 'zero');
    expect(screen.getByTestId('point-charge-potential-v')).toHaveTextContent('V=+59917.01 V');
    expect(screen.getByTestId('point-charge-potential-u')).toHaveTextContent('U=0 J');
  });

  it('进度依次显示电荷与距离、电势公式、电势能关系', () => {
    const { rerender } = render(<Animation {...base} progress={0} />);
    const stage = screen.getByTestId('senior-point-charge-potential-energy-2d');
    expect(stage).toHaveAttribute('data-step', '1');
    expect(screen.getByText(/源电荷产生电势/)).toBeInTheDocument();
    rerender(<Animation {...base} progress={0.5} />);
    expect(stage).toHaveAttribute('data-step', '2');
    expect(screen.getByText(/V\(r\)=kₑQ\/r/)).toBeInTheDocument();
    rerender(<Animation {...base} progress={1} />);
    expect(stage).toHaveAttribute('data-step', '3');
    expect(screen.getByText(/步骤 3\/3：计算/)).toBeInTheDocument();
    expect(screen.getByTestId('point-charge-potential-u')).toHaveTextContent('U=+0.059917 J');
  });
});
