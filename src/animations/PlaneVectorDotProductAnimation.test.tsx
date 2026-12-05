import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PlaneVectorDotProductAnimation from './PlaneVectorDotProductAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('平面向量数量积专属动画', () => {
  it('默认正交示例同步显示坐标、点积、角度与 SVG 名称', () => {
    render(<PlaneVectorDotProductAnimation {...baseProps} params={{ ux: 3, uy: 2, vx: -2, vy: 3 }} />);
    expect(screen.getByRole('img', { name: /u=\(3,2\)，v=\(-2,3\)；点积 0；夹角 = 90°；点积为 0，两个非零向量垂直/ })).toBeInTheDocument();
    expect(screen.getByText('u·v = 3×-2 + 2×3 = 0')).toBeInTheDocument();
    expect(screen.getByText(/θ = 90°/)).toBeInTheDocument();
    expect(screen.getByText('点积为 0，两个非零向量垂直')).toBeInTheDocument();
  });

  it('正负、同向反向和零向量读数正确', () => {
    const { rerender } = render(<PlaneVectorDotProductAnimation {...baseProps} params={{ ux: 1, uy: 0, vx: 2, vy: 0 }} />);
    expect(screen.getByText(/θ = 0°/)).toBeInTheDocument();
    expect(screen.getByText('点积为正，两个非零向量同向')).toBeInTheDocument();
    rerender(<PlaneVectorDotProductAnimation {...baseProps} params={{ ux: 1, uy: 0, vx: -2, vy: 0 }} />);
    expect(screen.getByText(/θ = 180°/)).toBeInTheDocument();
    expect(screen.getByText('点积为负，两个非零向量反向')).toBeInTheDocument();
    rerender(<PlaneVectorDotProductAnimation {...baseProps} params={{ ux: 0, uy: 0, vx: 2, vy: 0 }} />);
    expect(screen.getByText(/θ 未定义/)).toBeInTheDocument();
    expect(screen.getByText(/不能判定垂直/)).toBeInTheDocument();
    rerender(<PlaneVectorDotProductAnimation {...baseProps} params={{ ux: 1, uy: 1, vx: 1, vy: 1 }} />);
    expect(screen.getByText(/θ = 0°/)).toBeInTheDocument();
    expect(screen.getByText('点积为正，两个非零向量同向')).toBeInTheDocument();
    rerender(<PlaneVectorDotProductAnimation {...baseProps} params={{ ux: 1, uy: 1, vx: -1, vy: -1 }} />);
    expect(screen.getByText(/θ = 180°/)).toBeInTheDocument();
    expect(screen.getByText('点积为负，两个非零向量反向')).toBeInTheDocument();
  });

  it('非整数长度和角度显示近似符号，SVG 用约说明', () => {
    render(<PlaneVectorDotProductAnimation {...baseProps} params={{ ux: 1, uy: 1, vx: 1, vy: 0 }} />);
    expect(screen.getByText(/\|u\|≈ 1\.414/)).toBeInTheDocument();
    expect(screen.getByText(/θ\s+≈\s+45°/)).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('夹角 约 45°'));
  });

  it('零向量不绘制方向箭头且分量点积仍可读', () => {
    const { container } = render(<PlaneVectorDotProductAnimation {...baseProps} params={{ ux: 0, uy: 0, vx: 2, vy: 0 }} />);
    expect(screen.getByText('u·v = 0×2 + 0×0 = 0')).toBeInTheDocument();
    expect(container.querySelectorAll('line[marker-end]').length).toBe(1);
    expect(screen.getByText(/θ 未定义/)).toBeInTheDocument();
  });

  it('播放进度切换当前向量强调但保持数学读数同步', () => {
    const { rerender } = render(<PlaneVectorDotProductAnimation {...baseProps} progress={0} params={{ ux: 3, uy: 2, vx: -2, vy: 3 }} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('点积 0'));
    rerender(<PlaneVectorDotProductAnimation {...baseProps} progress={1} params={{ ux: 3, uy: 2, vx: -2, vy: 3 }} />);
    expect(screen.getByText('u·v = 3×-2 + 2×3 = 0')).toBeInTheDocument();
  });
});
