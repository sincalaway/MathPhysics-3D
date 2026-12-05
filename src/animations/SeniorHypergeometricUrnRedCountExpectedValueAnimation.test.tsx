import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorHypergeometricUrnRedCountExpectedValueAnimation from './SeniorHypergeometricUrnRedCountExpectedValueAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('无放回抽球红球数期望值专属动画', () => {
  it('展示十个组合、三个加权项、累计12/10及直接公式核对', () => {
    render(<SeniorHypergeometricUrnRedCountExpectedValueAnimation {...baseProps} />);
    const stage = screen.getByTestId('hypergeometric-expected-stage');
    expect(stage.querySelectorAll('g[data-urn-outcome]')).toHaveLength(10);
    expect(stage.querySelectorAll('g[data-contribution-value]')).toHaveLength(3);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '3');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '12');
    expect(stage).toHaveAttribute('data-final-expected-value', '1.2');
    expect(stage.querySelectorAll('g[data-contribution-value][data-completed="true"]')).toHaveLength(3);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('12/10=6/5=1.2'));
    expect(screen.getByTestId('hypergeometric-expected-readout')).toHaveTextContent('12/10 = 6/5 = 1.2');
    expect(screen.getByTestId('hypergeometric-expected-readout')).toHaveTextContent('nK/N = 2 × 3 / 5 = 6/5');
  });

  it('逐项呈现 0、6/10、6/10 的概率贡献及累计和', () => {
    render(<SeniorHypergeometricUrnRedCountExpectedValueAnimation {...baseProps} />);
    const groups = Array.from(screen.getByTestId('hypergeometric-expected-stage').querySelectorAll<SVGGElement>('g[data-contribution-value]'));
    expect(groups.map((group) => group.getAttribute('data-weighted-contribution'))).toEqual(['0/10', '6/10', '6/10']);
    expect(groups.map((group) => group.getAttribute('data-contribution'))).toEqual(['0', '3/5', '3/5']);
    expect(groups.map((group) => group.getAttribute('data-cumulative-contribution'))).toEqual(['0', '3/5', '6/5']);
  });

  it('进度逐项累积并在终点得到6/5，期望不是单次取值', () => {
    const { rerender } = render(<SeniorHypergeometricUrnRedCountExpectedValueAnimation {...baseProps} progress={0} />);
    const stage = screen.getByTestId('hypergeometric-expected-stage');
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '0');
    expect(stage).toHaveAttribute('data-current-value', '0');

    rerender(<SeniorHypergeometricUrnRedCountExpectedValueAnimation {...baseProps} progress={0.5} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '1');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '0');
    expect(stage).toHaveAttribute('data-current-value', '1');
    expect(screen.getByTestId('hypergeometric-expected-readout')).toHaveTextContent('1 × 6/10 = 6/10 = 3/5');

    rerender(<SeniorHypergeometricUrnRedCountExpectedValueAnimation {...baseProps} progress={1} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '3');
    expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '12');
    expect(screen.getByText(/1.2 是概率加权平均，不是单次结果/)).toBeInTheDocument();
  });

  it('提供文本化公式与可键盘聚焦的横向滚动区域', () => {
    render(<SeniorHypergeometricUrnRedCountExpectedValueAnimation {...baseProps} progress={0} />);
    expect(screen.getByRole('region', { name: /聚焦后使用左右方向键横向查看/ })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('x=2，概率3/10，贡献2×3/10=3/5'));
  });

  it('将非有限和越界进度限制在有效范围', () => {
    const { rerender } = render(<SeniorHypergeometricUrnRedCountExpectedValueAnimation {...baseProps} progress={Number.NaN} />);
    const stage = screen.getByTestId('hypergeometric-expected-stage');
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    expect(stage).toHaveAttribute('data-current-value', '0');
    rerender(<SeniorHypergeometricUrnRedCountExpectedValueAnimation {...baseProps} progress={Infinity} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    rerender(<SeniorHypergeometricUrnRedCountExpectedValueAnimation {...baseProps} progress={-4} />);
    expect(stage).toHaveAttribute('data-current-value', '0');
    rerender(<SeniorHypergeometricUrnRedCountExpectedValueAnimation {...baseProps} progress={4} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '3');
  });
});
