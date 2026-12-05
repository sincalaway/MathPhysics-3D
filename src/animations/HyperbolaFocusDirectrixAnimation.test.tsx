import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HyperbolaFocusDirectrixAnimation from './HyperbolaFocusDirectrixAnimation';

const defaultParams = { transverseSemiAxis: 3, eccentricity: 1.75, orientation: 0, branch: 1, pointParameter: 0.75 };

describe('HyperbolaFocusDirectrixAnimation', () => {
  it('展示标准双曲线、对应准线和恒定焦点—准线比', () => {
    const { container, getByText } = render(
      <HyperbolaFocusDirectrixAnimation params={defaultParams} progress={1} quality="medium" />,
    );

    expect(container.querySelector('[data-testid="hyperbola-focus-directrix-stage"]')).toHaveAttribute('data-distance-ratio', '1.750');
    expect(getByText('e = PF / PD')).toBeInTheDocument();
    expect(container.querySelector('.hyperbola-focus-directrix-readout')).toHaveTextContent('PF/PD=1.75=e=1.75');
    expect(container.querySelector('svg')).toHaveAttribute('aria-label', expect.stringContaining('准线 x=1.714'));
  });

  it('切换竖直方向后使用 y 准线、上支焦点与相同定义', () => {
    const { container } = render(
      <HyperbolaFocusDirectrixAnimation params={{ ...defaultParams, orientation: 1 }} progress={0.6} quality="medium" />,
    );

    expect(container.querySelector('[data-testid="hyperbola-focus-directrix-stage"]')).toHaveAttribute('data-distance-ratio', '1.750');
    expect(container.querySelector('.hyperbola-focus-directrix-readout')).toHaveTextContent('上支 · F=(0, 5.25) · y=1.714');
    expect(container.querySelector('svg')).toHaveAttribute('aria-label', expect.stringContaining('PF/PD=1.75=e=1.75'));
  });

  it('负分支配对负焦点与负准线', () => {
    const { container } = render(
      <HyperbolaFocusDirectrixAnimation params={{ ...defaultParams, branch: -1 }} progress={1} quality="medium" />,
    );

    expect(container.querySelector('[data-testid="hyperbola-focus-directrix-stage"]')).toHaveAttribute('data-distance-ratio', '1.750');
    expect(container.querySelector('.hyperbola-focus-directrix-readout')).toHaveTextContent('左支 · F=(−5.25, 0) · x=−1.714');
  });

  it('点参数进度从顶点开始且受控在合法范围', () => {
    const { container, rerender } = render(
      <HyperbolaFocusDirectrixAnimation params={defaultParams} progress={0} quality="medium" />,
    );
    expect(container.querySelector('[data-testid="hyperbola-focus-directrix-stage"]')).toHaveAttribute('data-progress', '0.00');
    expect(container.querySelector('.hyperbola-focus-directrix-readout')).toHaveTextContent('P=(3, 0)');

    rerender(<HyperbolaFocusDirectrixAnimation params={defaultParams} progress={1.5} quality="medium" />);
    expect(container.querySelector('[data-testid="hyperbola-focus-directrix-stage"]')).toHaveAttribute('data-progress', '1.00');
  });
});
