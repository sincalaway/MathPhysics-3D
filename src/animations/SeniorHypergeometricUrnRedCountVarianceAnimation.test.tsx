import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorHypergeometricUrnRedCountVarianceAnimation from './SeniorHypergeometricUrnRedCountVarianceAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('无放回抽球红球数方差与标准差专属动画', () => {
  it('展示十个组合、三个平方离差贡献、方差和标准差', () => {
    render(<SeniorHypergeometricUrnRedCountVarianceAnimation {...baseProps} />);
    const stage = screen.getByTestId('hypergeometric-variance-stage');
    expect(stage.querySelectorAll('g[data-urn-outcome]')).toHaveLength(10);
    expect(stage.querySelectorAll('g[data-variance-value]')).toHaveLength(3);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '3');
    expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '90');
    expect(stage).toHaveAttribute('data-final-variance', '0.36');
    expect(stage).toHaveAttribute('data-final-standard-deviation', '0.6');
    expect(stage.querySelectorAll('g[data-variance-value][data-completed="true"]')).toHaveLength(3);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('90/250=9/25=0.36'));
    expect(screen.getByTestId('hypergeometric-variance-readout')).toHaveTextContent('Var(X) = 90/250 = 9/25 = 0.36');
    expect(screen.getByTestId('hypergeometric-variance-readout')).toHaveTextContent('σₓ = √(9/25) = 3/5 = 0.6');
  });

  it('逐组呈现偏差平方、概率及其约分贡献', () => {
    render(<SeniorHypergeometricUrnRedCountVarianceAnimation {...baseProps} />);
    const groups = Array.from(screen.getByTestId('hypergeometric-variance-stage').querySelectorAll<SVGGElement>('g[data-variance-value]'));
    expect(groups.map((group) => [
      group.getAttribute('data-deviation'),
      group.getAttribute('data-squared-deviation'),
      group.getAttribute('data-probability'),
      group.getAttribute('data-raw-variance-contribution'),
      group.getAttribute('data-variance-contribution'),
    ])).toEqual([
      ['0 − 6/5 = −6/5', '36/25', '1/10', '36/250', '18/125'],
      ['1 − 6/5 = −1/5', '1/25', '6/10', '6/250', '3/125'],
      ['2 − 6/5 = 4/5', '16/25', '3/10', '48/250', '24/125'],
    ]);
  });

  it('进度逐项累计，终点方差为9/25且说明标准差不是单次取值', () => {
    const { rerender } = render(<SeniorHypergeometricUrnRedCountVarianceAnimation {...baseProps} progress={0} />);
    const stage = screen.getByTestId('hypergeometric-variance-stage');
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '0');
    expect(stage).toHaveAttribute('data-current-value', '0');
    rerender(<SeniorHypergeometricUrnRedCountVarianceAnimation {...baseProps} progress={0.5} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '1');
    expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '36');
    expect(stage).toHaveAttribute('data-current-value', '1');
    expect(screen.getByTestId('hypergeometric-variance-readout')).toHaveTextContent('36/250 = 18/125');
    rerender(<SeniorHypergeometricUrnRedCountVarianceAnimation {...baseProps} progress={1} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '3');
    expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '90');
    expect(screen.getByText(/0.6 不是单次抽取结果/)).toBeInTheDocument();
  });

  it('提供公式文本和聚焦后可方向键横向浏览的区域', () => {
    render(<SeniorHypergeometricUrnRedCountVarianceAnimation {...baseProps} progress={0} />);
    expect(screen.getByRole('region', { name: /平方离差贡献；聚焦后使用左右方向键横向查看/ })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('x=2，概率3/10，偏差2 − 6/5 = 4/5，平方偏差16/25'));
  });

  it('把非有限与越界进度限制在定义范围', () => {
    const { rerender } = render(<SeniorHypergeometricUrnRedCountVarianceAnimation {...baseProps} progress={Number.NaN} />);
    const stage = screen.getByTestId('hypergeometric-variance-stage');
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    expect(stage).toHaveAttribute('data-current-value', '0');
    rerender(<SeniorHypergeometricUrnRedCountVarianceAnimation {...baseProps} progress={Infinity} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
    rerender(<SeniorHypergeometricUrnRedCountVarianceAnimation {...baseProps} progress={-4} />);
    expect(stage).toHaveAttribute('data-current-value', '0');
    rerender(<SeniorHypergeometricUrnRedCountVarianceAnimation {...baseProps} progress={4} />);
    expect(stage).toHaveAttribute('data-completed-contribution-count', '3');
  });
});
