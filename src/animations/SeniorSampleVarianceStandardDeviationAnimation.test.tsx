import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorSampleVarianceStandardDeviationAnimation from './SeniorSampleVarianceStandardDeviationAnimation';

describe('SeniorSampleVarianceStandardDeviationAnimation', () => {
  it('在开始阶段呈现样本值与样本均值信息', () => {
    const { container } = render(<SeniorSampleVarianceStandardDeviationAnimation params={{}} progress={0} quality="medium" />);
    const stage = container.querySelector('[data-testid="senior-sample-variance-stage"]');
    expect(stage).toHaveAttribute('data-progress', '0.000');
    expect(stage).toHaveAttribute('data-completed-step-count', '0');
    expect(stage).toHaveAttribute('data-sample-mean', '4');
    expect(stage).toHaveAttribute('data-squared-deviation-sum', '8');
    expect(stage).toHaveAttribute('data-degrees-of-freedom', '2');
    expect(stage).toHaveAttribute('data-sample-variance', '4');
    expect(stage).toHaveAttribute('data-sample-standard-deviation', '2');
    expect(container.querySelectorAll('[data-step]')).toHaveLength(5);
    expect(container.querySelector('[data-step="1"]')).toHaveAttribute('data-active', 'true');
    expect(container.querySelector('[data-step="1"]')).toHaveTextContent('固定样本 [2、4、6]，样本量 n=3');
  });

  it('进度推进到末端时五个推导阶段均完成', () => {
    const { container } = render(<SeniorSampleVarianceStandardDeviationAnimation params={{}} progress={1} quality="medium" />);
    const stage = container.querySelector('[data-testid="senior-sample-variance-stage"]');
    expect(stage).toHaveAttribute('data-progress', '1.000');
    expect(stage).toHaveAttribute('data-completed-step-count', '5');
    expect(container.querySelector('[data-step="5"]')).toHaveAttribute('data-completed', 'true');
    expect(container.querySelector('[data-step="5"]')).toHaveTextContent('样本标准差 s=√s²=√4 = 2（回到原单位）');
    expect(container.querySelector('svg')?.getAttribute('aria-label')).toContain('不是把样本当作完整总体计算');
  });
});
