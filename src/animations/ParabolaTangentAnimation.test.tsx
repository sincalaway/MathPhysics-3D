import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ParabolaTangentAnimation from './ParabolaTangentAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 0.5, quality: 'medium' };

describe('ParabolaTangentAnimation', () => {
  it('水平向右显示标准式、p、顶点切点和垂直顶点切线', () => {
    render(<ParabolaTangentAnimation {...baseProps} params={{ p: 3, orientation: 0 }} />);

    expect(screen.getByRole('img', { name: /水平向右.*y² = 12x.*p=3.*P=\(0,0\).*t=0.*视窗内部分/ })).toBeInTheDocument();
    expect(screen.getByText('y² = 12x')).toBeInTheDocument();
    expect(screen.getByText('p = 3；t = 0')).toBeInTheDocument();
    expect(screen.getByText('P = (0,0)')).toBeInTheDocument();
    expect(screen.getByText('x + 0y + 0 = 0')).toBeInTheDocument();
  });

  it('竖直向上使用 x²=4py 并显示对应切点和切线', () => {
    render(<ParabolaTangentAnimation {...baseProps} progress={1} params={{ p: 2, orientation: 1 }} />);

    expect(screen.getByRole('img', { name: /竖直向上.*x² = 8y.*p=2.*P=\(6,4.5\).*t=1.5/ })).toBeInTheDocument();
    expect(screen.getByText('x² = 8y')).toBeInTheDocument();
    expect(screen.getByText('p = 2；t = 1.5')).toBeInTheDocument();
    expect(screen.getByText('P = (6,4.5)')).toBeInTheDocument();
  });

  it('支持负参数并将进度解释为 t 参数而非时间', () => {
    render(<ParabolaTangentAnimation {...baseProps} progress={0} params={{ p: 1, orientation: 0 }} />);

    expect(screen.getByText('p = 1；t = −1.5')).toBeInTheDocument();
    expect(screen.getByText('P = (2.25,−3)')).toBeInTheDocument();
    expect(screen.getByText(/进度表示参数 t，不表示时间/)).toBeInTheDocument();
  });

  it('限制 p 在 1 到 5，且限制进度到 0 到 1', () => {
    const { rerender } = render(<ParabolaTangentAnimation {...baseProps} progress={-4} params={{ p: -9, orientation: 0 }} />);
    expect(screen.getByText('y² = 4x')).toBeInTheDocument();
    expect(screen.getByText('p = 1；t = −1.5')).toBeInTheDocument();

    rerender(<ParabolaTangentAnimation {...baseProps} progress={4} params={{ p: 99, orientation: 1 }} />);
    expect(screen.getByText('x² = 20y')).toBeInTheDocument();
    expect(screen.getByText('p = 5；t = 1.5')).toBeInTheDocument();
  });
});
