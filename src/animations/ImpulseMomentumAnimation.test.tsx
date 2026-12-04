import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ImpulseMomentumAnimation from './ImpulseMomentumAnimation';

describe('一维冲量与动量变化动画', () => {
  it('显示默认冲量、动量反向与末速度，并标注平均合力边界', () => {
    render(<ImpulseMomentumAnimation params={{ massKg: 2, velocityBefore: -3, averageNetForce: 10, duration: 0.8 }} progress={1} quality="low" />);
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('+8.00 N·s');
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('-6.00 kg·m/s');
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('+2.00 kg·m/s');
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('+1.00 m/s');
    expect(screen.getByRole('img', { name: /平均合外力.*只用平均合外力矩形表示.*不表示瞬时力必为恒定/ })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: '一维冲量与动量变化示意图，可横向滚动查看；聚焦后使用左右方向键' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByText(/F_avg=\+10\.0 N · J=\+8\.00 N·s/)).toBeInTheDocument();
  });

  it('将负平均合力画在时间轴下方，零时长不画面积矩形', () => {
    const { container, rerender } = render(<ImpulseMomentumAnimation params={{ massKg: 3, velocityBefore: 4, averageNetForce: -6, duration: 2 }} progress={0.5} quality="low" />);
    expect(container.querySelector('.impulse-force-negative')).not.toBeNull();
    expect(container.querySelector('.impulse-force-positive')).toBeNull();
    expect(screen.getByText('步骤 2/3 · 平均合力—时间矩形的带符号面积')).toBeInTheDocument();

    rerender(<ImpulseMomentumAnimation params={{ massKg: 1, velocityBefore: -2, averageNetForce: 10, duration: 0 }} progress={1} quality="low" />);
    expect(container.querySelector('.impulse-force-negative')).toBeNull();
    expect(container.querySelector('.impulse-force-positive')).toBeNull();
    expect(container.querySelector('.impulse-zero-duration')).not.toBeNull();
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('-2.00 m/s');
    expect(screen.getByRole('img', { name: /零时长区间平均合外力不定义/ })).toBeInTheDocument();
    expect(screen.getByText('Δt=0 · 区间平均合外力不定义 · J=0 N·s')).toBeInTheDocument();
    expect(screen.queryByText(/F_avg=.*N · J=/)).not.toBeInTheDocument();
  });
});
