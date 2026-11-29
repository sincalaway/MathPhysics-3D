import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MechanicalWorkAnimation from './MechanicalWorkAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('同向恒力机械功专属 SVG 动画', () => {
  it('默认参数显示起点和零累积功，并说明进度含义', () => {
    render(<MechanicalWorkAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /该同向恒力做功示意.*恒力 20 牛.*目标位移 5\.0 米.*当前位置 0\.00 米.*累积做功 0 焦耳.*位移百分比.*不一定等于净功/ })).toBeInTheDocument();
    expect(screen.getByTestId('mechanical-work-readout')).toHaveTextContent('0.00 m');
    expect(screen.getByTestId('mechanical-work-readout')).toHaveTextContent('0 J');
    expect(screen.getByText(/不一定等于净功或动能变化/)).toBeInTheDocument();
  });

  it('进度按当前位置计算该力从起点累积的功', () => {
    render(<MechanicalWorkAnimation {...baseProps} progress={0.5} params={{ force: 20, displacement: 5 }} />);
    expect(screen.getByRole('img', { name: /当前位置 2\.50 米.*累积做功 50 焦耳/ })).toBeInTheDocument();
    expect(screen.getByTestId('mechanical-work-readout')).toHaveTextContent('2.50 m');
    expect(screen.getByTestId('mechanical-work-readout')).toHaveTextContent('50 J');
  });

  it('支持 F=0 与 s=0 的合法端点', () => {
    const { rerender } = render(<MechanicalWorkAnimation {...baseProps} progress={1} params={{ force: 0, displacement: 10 }} />);
    expect(screen.getByTestId('mechanical-work-readout')).toHaveTextContent('0 J');
    rerender(<MechanicalWorkAnimation {...baseProps} progress={1} params={{ force: 50, displacement: 0 }} />);
    expect(screen.getByTestId('mechanical-work-readout')).toHaveTextContent('0 J');
    expect(screen.getByTestId('mechanical-work-object')).toHaveAttribute('x', '62');
    expect(screen.getByText(/起终点重合/)).toBeInTheDocument();
  });
});
