import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SimplePendulumAnimation from './SimplePendulumAnimation';

describe('理想小角度单摆动画', () => {
  const props = { params: { lengthM: 1, gravityMPerS2: 9.8, amplitudeDeg: 10 }, quality: 'medium' as const };
  it('显示初始最大正角静止释放、弧度和模型周期', () => {
    render(<SimplePendulumAnimation {...props} progress={0} />);
    expect(screen.getByTestId('simple-pendulum-readouts')).toHaveTextContent('0% · 最大正角，静止释放');
    expect(screen.getByTestId('simple-pendulum-readouts')).toHaveTextContent('0.000 s / T=2.007 s');
  });
  it('显示四个关键相位并把进度夹取', () => {
    const { rerender } = render(<SimplePendulumAnimation {...props} progress={0.25} />);
    const readouts = screen.getByTestId('simple-pendulum-readouts');
    expect(readouts).toHaveTextContent('最低点，向左');
    rerender(<SimplePendulumAnimation {...props} progress={0.5} />);
    expect(readouts).toHaveTextContent('最大负角，静止');
    rerender(<SimplePendulumAnimation {...props} progress={0.75} />);
    expect(readouts).toHaveTextContent('最低点，向右');
    rerender(<SimplePendulumAnimation {...props} progress={1.2} />);
    expect(readouts).toHaveTextContent('100% · 最大正角，静止（与起始相位相同）');
  });
  it('关键相位邻近值和零振幅不误称准确到达或摆动', () => {
    const { rerender } = render(<SimplePendulumAnimation {...props} progress={0.249} />);
    const readouts = screen.getByTestId('simple-pendulum-readouts');
    expect(readouts).toHaveTextContent('接近最低点');
    expect(readouts).not.toHaveTextContent('最低点，向左');
    rerender(<SimplePendulumAnimation {...props} params={{ ...props.params, amplitudeDeg: 0 }} progress={0.25} />);
    expect(readouts).toHaveTextContent('零振幅，静止于平衡位置');
    expect(screen.getByText(/零振幅时静止，T 仅为模型特征周期/)).toBeInTheDocument();
  });
  it('无效参数使用演示范围内的安全值', () => {
    render(<SimplePendulumAnimation {...props} params={{ lengthM: NaN, gravityMPerS2: Infinity, amplitudeDeg: 30 }} progress={NaN} />);
    expect(screen.getByTestId('simple-pendulum-readouts')).toHaveTextContent('15.00°');
    expect(screen.getByTestId('simple-pendulum-readouts')).toHaveTextContent('T=2.007 s');
  });
  it('窄视口仍提供独立焦点区域和完整说明', () => {
    render(<SimplePendulumAnimation {...props} progress={0.125} />);
    expect(screen.getByRole('region')).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('img', { name: /理想小角度单摆/ })).toBeInTheDocument();
    expect(screen.getByText(/不按真实播放秒数绘制/)).toBeInTheDocument();
  });
});
