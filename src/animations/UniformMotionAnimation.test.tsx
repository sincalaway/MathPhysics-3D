import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UniformMotionAnimation from './UniformMotionAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: { speed: 6, duration: 6 }, progress: 0.5, quality: 'medium' };

describe('路程、速度与时间：匀速直线运动动画', () => {
  it('按秒刻度移动，并同步显示 s=vt、单位和可访问描述', () => {
    render(<UniformMotionAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /恒定速率 6 米每秒，总时间 6 秒；当前经过 3 秒，路程 18 米/ })).toBeInTheDocument();
    expect(screen.getByText('18 m')).toBeInTheDocument();
    expect(screen.getByText('6 m/s')).toBeInTheDocument();
    expect(screen.getByText(/单位：\(m\/s\)×s=m/)).toBeInTheDocument();
    expect(screen.getAllByText(/^[0-6]s$/)).toHaveLength(7);
  });

  it('v=0 时显示距离为零和 0/0 时间不唯一，不产生除零结果', () => {
    render(<UniformMotionAnimation params={{ speed: 0, duration: 4 }} progress={0} quality="medium" />);
    expect(screen.getAllByText('0 m').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/0\/0，时间不唯一/)).toBeInTheDocument();
    expect(screen.getByText(/t=0，0\/0 无法反求/)).toBeInTheDocument();
  });
  it('v=0 时进度到达终点仍停留在原点', () => {
    const { container } = render(<UniformMotionAnimation params={{ speed: 0, duration: 4 }} progress={1} quality="medium" />);
    expect(container.querySelector('.motion-car')).toHaveStyle({ left: '0%' });
    expect(screen.getByText(/0\/0，时间不唯一/)).toBeInTheDocument();
  });
});
