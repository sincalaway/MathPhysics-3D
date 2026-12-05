import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import EllipseStandardFormAnimation from './EllipseStandardFormAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('椭圆标准方程与焦点专属动画', () => {
  it('默认水平椭圆显示标准式、焦点、长短半轴和焦点距离和', () => {
    const { container } = render(<EllipseStandardFormAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /水平椭圆，a=5，b=3，c = 4，标准方程 x²\/25 \+ y²\/9 = 1；焦点 F₁=\(-4,0\)，F₂=\(4,0\)/ })).toBeInTheDocument();
    expect(screen.getByText('x²/25 + y²/9 = 1')).toBeInTheDocument();
    expect(screen.getByText('F₁=(-4,0)，F₂=(4,0)；c = 4')).toBeInTheDocument();
    expect(screen.getByText('PF₁+PF₂ ≈ 10；理论值 2a=10')).toBeInTheDocument();
    expect(container.querySelectorAll('ellipse')).toHaveLength(1);
    expect(container.querySelectorAll('.ellipse-focus')).toHaveLength(2);
    expect(screen.getByRole('region', { name: /可横向滚动查看；聚焦后使用左右方向键/ })).toHaveAttribute('tabindex', '0');
  });

  it('短半轴变化会同步更新标准式、焦点和椭圆图形', () => {
    const { rerender } = render(<EllipseStandardFormAnimation {...baseProps} params={{ minor: 4 }} />);
    expect(screen.getByText('x²/25 + y²/16 = 1')).toBeInTheDocument();
    expect(screen.getByText('F₁=(-3,0)，F₂=(3,0)；c = 3')).toBeInTheDocument();
    rerender(<EllipseStandardFormAnimation {...baseProps} params={{ minor: 2 }} />);
    expect(screen.getByText('x²/25 + y²/4 = 1')).toBeInTheDocument();
    expect(screen.getByText(/c ≈ 4\.583/)).toBeInTheDocument();
    expect(screen.getByText('PF₁+PF₂ ≈ 10；理论值 2a=10')).toBeInTheDocument();
  });

  it('竖直长轴交换分母位置并把焦点转到 y 轴', () => {
    render(<EllipseStandardFormAnimation {...baseProps} params={{ orientation: 1 }} />);
    expect(screen.getByRole('img', { name: /竖直椭圆，a=5，b=3.*标准方程 x²\/9 \+ y²\/25 = 1；焦点 F₁=\(0,-4\)，F₂=\(0,4\)/ })).toBeInTheDocument();
    expect(screen.getByText('x²/9 + y²/25 = 1')).toBeInTheDocument();
    expect(screen.getByText('F₁=(0,-4)，F₂=(0,4)；c = 4')).toBeInTheDocument();
  });

  it('b=a 时明确标作圆，两个焦点重合且不重复画点', () => {
    const { container } = render(<EllipseStandardFormAnimation {...baseProps} params={{ minor: 5 }} />);
    expect(screen.getByText('x²/25 + y²/25 = 1')).toBeInTheDocument();
    expect(screen.getByText('F₁=F₂=O=(0,0)；c = 0')).toBeInTheDocument();
    expect(screen.getByText('圆的边界：焦点重合')).toBeInTheDocument();
    expect(container.querySelectorAll('.ellipse-focus')).toHaveLength(1);
    expect(screen.getByRole('img', { name: /这是圆，两个焦点重合/ })).toBeInTheDocument();
  });

  it('进度在椭圆上移动点 P，读数保持焦点距离和定理', () => {
    const { rerender } = render(<EllipseStandardFormAnimation {...baseProps} progress={0} />);
    const start = screen.getByRole('img').getAttribute('aria-label');
    rerender(<EllipseStandardFormAnimation {...baseProps} progress={0.4} />);
    expect(screen.getByRole('img').getAttribute('aria-label')).not.toBe(start);
    expect(screen.getByText('PF₁+PF₂ ≈ 10；理论值 2a=10')).toBeInTheDocument();
  });

  it('短轴端点标签贴近实际端点，最小短半轴两方向均保留焦点范围', () => {
    const { container, rerender } = render(<EllipseStandardFormAnimation {...baseProps} params={{ minor: 1 }} />);
    expect(screen.getByRole('img', { name: /水平椭圆，a=5，b=1，c ≈ 4\.899/ })).toBeInTheDocument();
    const shortAxisLabel = screen.getByText('短轴端点');
    expect(shortAxisLabel).toHaveAttribute('x', '368');
    expect(shortAxisLabel).toHaveAttribute('y', '172');

    rerender(<EllipseStandardFormAnimation {...baseProps} params={{ minor: 1, orientation: 1 }} />);
    expect(screen.getByRole('img', { name: /竖直椭圆，a=5，b=1，c ≈ 4\.899/ })).toBeInTheDocument();
    expect(screen.getByText('短轴端点')).toHaveAttribute('x', '398');
    expect(screen.getByText('短轴端点')).toHaveAttribute('y', '202');
    expect(container.querySelector('.ellipse-standard-readout')).not.toHaveAttribute('aria-live');
  });
});
