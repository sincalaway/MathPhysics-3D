import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FloatingEquilibriumAnimation from './FloatingEquilibriumAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('漂浮与悬浮专属动画', () => {
  it('默认展示部分浸没漂浮、浸没比例及浮力等于物重', () => {
    render(<FloatingEquilibriumAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /漂浮平衡.*浸没 60%.*排开液体 1\.20 升.*均为 11\.76 牛/ })).toBeInTheDocument();
    const readout = screen.getByTestId('floating-equilibrium-readout');
    expect(readout).toHaveTextContent('1000 kg/m³');
    expect(readout).toHaveTextContent('600 kg/m³');
    expect(readout).toHaveTextContent('60%');
    expect(readout).toHaveTextContent('1.20 L');
    expect(readout).toHaveTextContent('11.76 N');
    expect(screen.getByTestId('floating-equilibrium-step')).toHaveTextContent('判断静态平衡条件');
    expect(screen.getByText(/不模拟下沉、沉底或平衡稳定性/)).toBeInTheDocument();
  });

  it('等密度时显示完全浸没的中性浮力，不声称稳定性', () => {
    render(<FloatingEquilibriumAnimation {...baseProps} params={{ fluidDensity: 1000, objectDensity: 1000, volumeLiters: 1.2 }} />);
    expect(screen.getByRole('img', { name: /完全浸没中性悬浮.*不判断平衡稳定性/ })).toBeInTheDocument();
    expect(screen.getByTestId('floating-equilibrium-readout')).toHaveTextContent('100%');
    expect(screen.getByTestId('floating-equilibrium-readout')).toHaveTextContent('11.76 N');
  });

  it('物体较密时明确没有自由漂浮平衡，只比较完全浸没受力', () => {
    render(<FloatingEquilibriumAnimation {...baseProps} params={{ fluidDensity: 800, objectDensity: 1200, volumeLiters: 1 }} />);
    expect(screen.getByRole('img', { name: /没有无外力支撑的自由漂浮平衡.*浮力 7\.84 牛，物重 11\.76 牛，净力向下 3\.92 牛/ })).toBeInTheDocument();
    expect(screen.getByTestId('floating-equilibrium-readout')).toHaveTextContent('7.84 N');
    expect(screen.getByTestId('floating-equilibrium-readout')).toHaveTextContent('11.76 N');
    expect(screen.getByText(/完全浸没：V排\/V物 = 1\.00/)).toBeInTheDocument();
  });

  it('交互进度仅切换讲解步骤，并提供可聚焦的横向滚动区域', () => {
    const { rerender } = render(<FloatingEquilibriumAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('floating-equilibrium-step')).toHaveTextContent('比较物体与液体平均密度');
    expect(screen.getByRole('region', { name: /可横向滚动.*左右方向键查看/ })).toHaveAttribute('tabindex', '0');
    rerender(<FloatingEquilibriumAnimation {...baseProps} progress={0.5} />);
    expect(screen.getByTestId('floating-equilibrium-step')).toHaveTextContent('比较浮力与物重');
  });
});
