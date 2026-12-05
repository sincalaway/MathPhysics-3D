import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorHypergeometricUrnRedCountAnimation from './SeniorHypergeometricUrnRedCountAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('3 红 2 蓝无放回抽 2 球超几何分布专属动画', () => {
  it('展示十个无序球对，并显示 X=0、1、2 的计数和概率', () => {
    render(<SeniorHypergeometricUrnRedCountAnimation {...props} progress={0.4} />);
    const stage = screen.getByTestId('hypergeometric-urn-stage');
    expect(stage.querySelectorAll('g[data-urn-outcome]')).toHaveLength(10);
    const groups = [...stage.querySelectorAll('g[data-distribution-value]')];
    expect(groups.map((node) => node.getAttribute('data-distribution-value'))).toEqual(['0', '1', '2']);
    expect(groups.map((node) => node.getAttribute('data-favorable-count'))).toEqual(['1', '6', '3']);
    expect(groups.map((node) => node.getAttribute('data-probability'))).toEqual(['1/10', '6/10', '3/10']);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('十个等可能无序球对'));
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('总和为 1'));
  });

  it('播放进度逐项高亮首尾球对并报告对应随机变量取值', () => {
    const { rerender } = render(<SeniorHypergeometricUrnRedCountAnimation {...props} progress={0} />);
    const stage = screen.getByTestId('hypergeometric-urn-stage');
    expect(stage).toHaveAttribute('data-current-index', '0');
    expect(stage).toHaveAttribute('data-current-pair', 'R1-R2');
    expect(stage).toHaveAttribute('data-current-value', '2');
    rerender(<SeniorHypergeometricUrnRedCountAnimation {...props} progress={1} />);
    expect(stage).toHaveAttribute('data-current-index', '9');
    expect(stage).toHaveAttribute('data-current-pair', 'B1-B2');
    expect(stage).toHaveAttribute('data-current-value', '0');
    expect(stage.querySelectorAll('g[data-current-outcome="true"]')).toHaveLength(1);
    expect(stage.textContent).toContain('1/10 + 6/10 + 3/10 = 10/10 = 1');
  });
});
