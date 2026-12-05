import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import QuadraticSecantTangentAnimation from './QuadraticSecantTangentAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: { a: 1, h: 1 }, progress: 0, quality: 'medium' };

describe('二次函数割线到切线专属动画', () => {
  it('显示曲线、P/Q、割线斜率以及 P 处切线与导数', () => {
    const { container } = render(<QuadraticSecantTangentAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /固定二次函数 y=x².*P=\(1, 1\).*Q=\(2, 4\)/ })).toBeInTheDocument();
    expect(screen.getByText('m_sec=2a+h=3')).toBeInTheDocument();
    expect(screen.getByText('f′(a)=2a=2')).toBeInTheDocument();
    expect(container.querySelector('[data-testid="quadratic-curve"]')).toBeInTheDocument();
    expect(container.querySelector('[data-testid="secant-line"]')).toBeInTheDocument();
    expect(container.querySelector('[data-testid="tangent-line"]')).toBeInTheDocument();
  });

  it('支持负 h，并诚实显示负步长对应的 Q 与差商', () => {
    render(<QuadraticSecantTangentAnimation {...baseProps} params={{ a: 1, h: -1 }} />);
    expect(screen.getByText(/Q=\(0, 0\)；当前 h=-1/)).toBeInTheDocument();
    expect(screen.getByText('m_sec=2a+h=1')).toBeInTheDocument();
  });

  it('h=0 时进入极限目标，不调用差商路径、不绘 Q 或割线', () => {
    const { container } = render(<QuadraticSecantTangentAnimation {...baseProps} params={{ a: 1, h: 0 }} />);
    expect(screen.getByText('h→0（极限目标；差商定义要求 h≠0）')).toBeInTheDocument();
    expect(screen.getByText('f′(a)=2a=2')).toBeInTheDocument();
    expect(container.querySelector('[data-testid="secant-line"]')).not.toBeInTheDocument();
    expect(container.querySelectorAll('text').length).toBeGreaterThan(0);
    expect(screen.queryByText(/^Q=/)).not.toBeInTheDocument();
  });

  it('进度到终点时只显示极限目标，进度中间仍使用非零有效 h', () => {
    const { container, rerender } = render(<QuadraticSecantTangentAnimation {...baseProps} progress={0.5} />);
    expect(screen.getByText(/当前 h=0.5/)).toBeInTheDocument();
    expect(container.querySelector('[data-testid="secant-line"]')).toBeInTheDocument();
    rerender(<QuadraticSecantTangentAnimation {...baseProps} progress={1} />);
    expect(screen.getByText('h→0（极限目标；差商定义要求 h≠0）')).toBeInTheDocument();
    expect(container.querySelector('[data-testid="secant-line"]')).not.toBeInTheDocument();
  });

  it('非法参数回退为有限值，SVG 不含 NaN 或 Infinity', () => {
    const { container } = render(<QuadraticSecantTangentAnimation {...baseProps} params={{ a: Number.NaN, h: Number.POSITIVE_INFINITY }} progress={Number.NaN} />);
    expect(screen.getByRole('img')).toBeInTheDocument();
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
  });

  it('动画区域可聚焦并声明窄屏横向滚动操作', () => {
    render(<QuadraticSecantTangentAnimation {...baseProps} />);
    const region = screen.getByRole('region', { name: /可横向滚动查看；聚焦后使用左右方向键/ });
    expect(region).toHaveAttribute('tabindex', '0');
  });
});
