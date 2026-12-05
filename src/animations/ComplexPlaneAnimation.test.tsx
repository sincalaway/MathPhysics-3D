import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ComplexPlaneAnimation from './ComplexPlaneAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('复数平面专属动画', () => {
  it('默认显示 z=(3,4)、共轭、实虚部、整数模长和分类', () => {
    render(<ComplexPlaneAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /z=3\+4i，共轭 3-4i；实部 3，虚部 4；模长 等于 5；分类 一般复数/ })).toBeInTheDocument();
    expect(screen.getByText(/z = 3\+4i；z̄ = 3-4i/)).toBeInTheDocument();
    expect(screen.getByText(/实部 a = 3；虚部 b = 4/)).toBeInTheDocument();
    expect(screen.getByText(/\|z\| = 5/)).toBeInTheDocument();
    expect(screen.getByText('一般复数')).toBeInTheDocument();
  });

  it('负实部和负虚部使用清晰负号，并镜像为 −b', () => {
    render(<ComplexPlaneAnimation {...baseProps} params={{ real: -5, imaginary: -2 }} />);
    expect(screen.getByRole('img', { name: /z=-5-2i，共轭 -5\+2i；实部 -5，虚部 -2/ })).toBeInTheDocument();
    expect(screen.getByText(/z = -5-2i；z̄ = -5\+2i/)).toBeInTheDocument();
    expect(screen.getByText(/z 与 z̄ 关于实轴对称；虚部变为 −b/)).toBeInTheDocument();
  });

  it('正确区分零复数和纯虚数', () => {
    const { rerender } = render(<ComplexPlaneAnimation {...baseProps} params={{ real: 0, imaginary: 0 }} />);
    expect(screen.getByText('零')).toBeInTheDocument();
    expect(screen.getByText('z 与共轭点重合（b=0）')).toBeInTheDocument();
    rerender(<ComplexPlaneAnimation {...baseProps} params={{ real: 0, imaginary: 3 }} />);
    expect(screen.getByText('纯虚数')).toBeInTheDocument();
    expect(screen.getByText(/实部 a = 0；虚部 b = 3/)).toBeInTheDocument();
  });

  it('b=0 时共轭点重合且明示实轴上的重合关系', () => {
    const { container } = render(<ComplexPlaneAnimation {...baseProps} params={{ real: -2, imaginary: 0 }} />);
    expect(screen.getByRole('img', { name: /z 与共轭点重合，因为 b=0/ })).toBeInTheDocument();
    expect(screen.getByText('z=z̄（b=0，点重合）')).toBeInTheDocument();
    expect(container.querySelectorAll('circle')).toHaveLength(2);
    expect(container.querySelectorAll('line[stroke="#f6cf78"]').length).toBe(0);
  });

  it('非整数模长标记约，图形和可访问名称包含轴、连线与镜像', () => {
    const { container } = render(<ComplexPlaneAnimation {...baseProps} params={{ real: 1, imaginary: 1 }} />);
    expect(screen.getByText(/\|z\| ≈ 1\.414/)).toBeInTheDocument();
    const svg = screen.getByRole('img', { name: /实部 1，虚部 1/ });
    expect(svg).toHaveAttribute('aria-label', expect.stringContaining('关于实轴镜像'));
    expect(container.querySelector('.graph-axis')).toBeInTheDocument();
    expect(container.querySelectorAll('line[stroke="#f6cf78"]').length).toBe(1);
    expect(container.querySelector('pattern#complex-plane-grid')).toBeInTheDocument();
  });

  it('进度切换 z 与共轭向量的强调，不改变数学读数', () => {
    const { container, rerender } = render(<ComplexPlaneAnimation {...baseProps} progress={0} params={{ real: 3, imaginary: 4 }} />);
    const lines = () => Array.from(container.querySelectorAll('line[stroke="#70d8c0"], line[stroke="#72c8ff"]'));
    expect(lines()[0]).toHaveAttribute('opacity', '1');
    rerender(<ComplexPlaneAnimation {...baseProps} progress={1} params={{ real: 3, imaginary: 4 }} />);
    expect(lines()[0]).toHaveAttribute('opacity', '0.55');
    expect(screen.getByText(/\|z\| = 5/)).toBeInTheDocument();
  });

  it('region 可聚焦并明确横向滚动操作', () => {
    render(<ComplexPlaneAnimation {...baseProps} />);
    const region = screen.getByRole('region', { name: /可横向滚动查看；聚焦后使用左右方向键/ });
    expect(region).toHaveAttribute('tabindex', '0');
  });
});
