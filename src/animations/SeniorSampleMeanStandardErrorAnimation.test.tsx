import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorSampleMeanStandardErrorAnimation from './SeniorSampleMeanStandardErrorAnimation';

describe('SeniorSampleMeanStandardErrorAnimation', () => {
  it('从固定样本展示样本均值、s 与标准误估计', () => {
    const { container } = render(<SeniorSampleMeanStandardErrorAnimation params={{}} progress={0} quality="medium" />);
    const stage = container.querySelector('[data-testid="senior-standard-error-stage"]');
    expect(stage).toHaveAttribute('data-progress', '0.000');
    expect(stage).toHaveAttribute('data-completed-step-count', '0');
    expect(stage).toHaveAttribute('data-sample-size', '3');
    expect(stage).toHaveAttribute('data-sample-mean', '4');
    expect(stage).toHaveAttribute('data-sample-standard-deviation', '2');
    expect(stage).toHaveAttribute('data-estimated-standard-error', '1.1547');
    expect(stage).toHaveAttribute('data-comparison-sample-size', '3');
    expect(stage).toHaveAttribute('data-comparison-standard-error', '1.1547');
    expect(container.querySelectorAll('[data-step]')).toHaveLength(5);
    expect(container.querySelector('[data-step="1"]')).toHaveAttribute('data-active', 'true');
    expect(container.querySelector('[data-step="1"]')).toHaveTextContent('固定记录 [2、4、6]：n=3，x̄=4；已算得 s=2 u');
    expect(container.querySelectorAll('[data-comparison-bar]')).toHaveLength(11);
  });

  it('样本量参数改变公式对照结果，进度末端说明不生成新样本', () => {
    const { container } = render(<SeniorSampleMeanStandardErrorAnimation params={{ comparisonSampleSize: 12 }} progress={1} quality="medium" />);
    const stage = container.querySelector('[data-testid="senior-standard-error-stage"]');
    expect(stage).toHaveAttribute('data-progress', '1.000');
    expect(stage).toHaveAttribute('data-completed-step-count', '5');
    expect(stage).toHaveAttribute('data-comparison-sample-size', '12');
    expect(stage).toHaveAttribute('data-comparison-standard-error', '0.5774');
    expect(container.querySelector('[data-step="5"]')).toHaveAttribute('data-completed', 'true');
    expect(container.querySelector('[data-step="5"]')).toHaveTextContent('保持 s=2 u，假设 n=12');
    expect(container.querySelector('[data-comparison-bar="12"]')).toHaveAttribute('data-selected', 'true');
    expect(container.querySelector('svg')?.getAttribute('aria-label')).toContain('没有生成新样本');
  });
});
