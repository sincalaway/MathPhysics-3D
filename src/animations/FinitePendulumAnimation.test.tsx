import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FinitePendulumAnimation from './FinitePendulumAnimation';

const props = { params: { lengthM: 1, gravityMPerS2: 9.8, amplitudeDeg: 60 }, quality: 'medium' as const };
describe('有限振幅单摆动画', () => {
  it('显示非线性方程、准确周期与小角度比较', () => {
    render(<FinitePendulumAnimation {...props} progress={0} />);
    const readouts = screen.getByTestId('finite-pendulum-readouts');
    expect(readouts).toHaveTextContent('0% · 最大正角，静止释放');
    expect(readouts).toHaveTextContent('T=2.154 s');
    expect(readouts).toHaveTextContent('T₀');
    expect(readouts).toHaveTextContent('+7.32%');
    expect(screen.getAllByText(/θ¨\+\(g\/L\)sinθ=0/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/数值积分动画/)).toBeInTheDocument();
  });
  it('显示四个关键相位并标出邻近相位', () => {
    const { rerender } = render(<FinitePendulumAnimation {...props} progress={0.25} />);
    const readouts = screen.getByTestId('finite-pendulum-readouts');
    expect(readouts).toHaveTextContent('最低点，向左');
    rerender(<FinitePendulumAnimation {...props} progress={0.501} />);
    expect(readouts).toHaveTextContent('接近关键相位');
    rerender(<FinitePendulumAnimation {...props} progress={1} />);
    expect(readouts).toHaveTextContent('100% · 最大正角，静止');
  });
  it('零振幅显示静止与周期极限，而非虚构运动', () => {
    render(<FinitePendulumAnimation {...props} params={{ ...props.params, amplitudeDeg: 0 }} progress={0.5} />);
    expect(screen.getByTestId('finite-pendulum-readouts')).toHaveTextContent('零振幅，静止于平衡位置');
    expect(screen.getByText(/0° 时摆静止/)).toBeInTheDocument();
  });
});
