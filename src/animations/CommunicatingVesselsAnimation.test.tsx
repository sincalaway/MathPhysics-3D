import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CommunicatingVesselsAnimation from './CommunicatingVesselsAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('连通器专属静态动画', () => {
  it('默认展示不同管形、等高条件和基准面表压增量', () => {
    render(<CommunicatingVesselsAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /同一种静止液体.*三个自由液面均通大气并等高.*19,600 帕/ })).toBeInTheDocument();
    const readout = screen.getByTestId('communicating-vessels-readout');
    expect(readout).toHaveTextContent('1000 kg/m³');
    expect(readout).toHaveTextContent('2.0 m');
    expect(readout).toHaveTextContent('19,600 Pa');
    expect(screen.getByTestId('communicating-vessels-step')).toHaveTextContent('得出液面等高条件');
    expect(screen.getByText(/不表示流动时间/)).toBeInTheDocument();
  });

  it('参数变化后重算压强，并在演示中保留相同深度关系', () => {
    render(<CommunicatingVesselsAnimation {...baseProps} params={{ liquidDensity: 800, depth: 3 }} />);
    const readout = screen.getByTestId('communicating-vessels-readout');
    expect(readout).toHaveTextContent('800 kg/m³');
    expect(readout).toHaveTextContent('3.0 m');
    expect(readout).toHaveTextContent('23,520 Pa');
    expect(screen.getByRole('img', { name: /深度 3\.0 米.*23,520 帕/ })).toBeInTheDocument();
  });

  it('斜壁管低液面不会错误地填充到较高位置', () => {
    const { rerender } = render(<CommunicatingVesselsAnimation {...baseProps} params={{ depth: 0.5 }} />);
    const lowPath = screen.getByTestId('sloped-vessel-liquid').getAttribute('d');
    expect(lowPath).toContain('197');
    expect(lowPath).not.toContain('145');
    rerender(<CommunicatingVesselsAnimation {...baseProps} params={{ depth: 4 }} />);
    expect(screen.getByTestId('sloped-vessel-liquid').getAttribute('d')).toContain('V145');
  });

  it('进度只切换推导步骤并提供可聚焦的横向查看区域', () => {
    const { rerender } = render(<CommunicatingVesselsAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('communicating-vessels-step')).toHaveTextContent('选同一水平基准面');
    expect(screen.getByRole('region', { name: /可横向滚动.*左右方向键查看/ })).toHaveAttribute('tabindex', '0');
    rerender(<CommunicatingVesselsAnimation {...baseProps} progress={0.5} />);
    expect(screen.getByTestId('communicating-vessels-step')).toHaveTextContent('代入静液压强关系');
  });
});
