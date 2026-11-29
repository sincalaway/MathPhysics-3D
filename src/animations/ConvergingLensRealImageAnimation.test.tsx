import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ConvergingLensRealImageAnimation from './ConvergingLensRealImageAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('理想凸透镜焦距外实像专属 SVG 动画', () => {
  it('默认物体位于 2f，显示另一侧倒立等大实像与带符号放大率', () => {
    render(<ConvergingLensRealImageAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /焦距 1\.00 米，物距 2\.00 米，像距 2\.00 米；物高 1\.00 米，带符号像高 -1\.00 米，放大率 -1\.00，倒立实像/ })).toBeInTheDocument();
    expect(screen.getByTestId('converging-lens-readout')).toHaveTextContent('2.00 m');
    expect(screen.getByTestId('converging-lens-readout')).toHaveTextContent('-1.00');
    expect(screen.getByTestId('converging-lens-classification')).toHaveTextContent('像等大、倒立，可投射到屏幕');
    expect(screen.getByText('薄凸透镜')).toBeInTheDocument();
  });

  it.each([
    [1, 1.5, '物在 f 与 2f 之间，像在 2f 以外；像放大、倒立，可投射到屏幕'],
    [1, 2, '物、像都在 2f 处；像等大、倒立，可投射到屏幕'],
    [1, 4, '物在 2f 以外，像在 f 与 2f 之间；像缩小、倒立，可投射到屏幕'],
  ])('f=%s m、物距=%s m 时给出正确成像区域关系', (focalLength, objectDistance, description) => {
    render(<ConvergingLensRealImageAnimation {...baseProps} params={{ focalLength, objectDistance, objectHeight: 1 }} />);
    expect(screen.getByTestId('converging-lens-classification')).toHaveTextContent(description);
    expect(screen.getByTestId('converging-lens-readout')).toHaveTextContent(/-\d+\.\d{2}/);
  });

  it.each([
    [0.5, 1.5, 0.5],
    [0.5, 4, 2],
    [1, 1.5, 2],
    [1, 4, 0.5],
  ])('参数 f=%s、dₒ=%s、hₒ=%s 时三条主光线的实像端点重合', (focalLength, objectDistance, objectHeight) => {
    const { container } = render(<ConvergingLensRealImageAnimation {...baseProps} params={{ focalLength, objectDistance, objectHeight }} />);
    const rays = ['converging-lens-parallel-ray', 'converging-lens-central-ray', 'converging-lens-focal-ray']
      .map((testId) => screen.getByTestId(testId));
    const endpoints = rays.map((ray) => [ray.getAttribute('x2'), ray.getAttribute('y2')]);
    expect(endpoints).toEqual([endpoints[0], endpoints[0], endpoints[0]]);
    expect(container.querySelector('.converging-lens-image')).toHaveAttribute('y2', endpoints[0][1]);
  });

  it('进度只切换讲解步骤，三条主光线始终存在', () => {
    const { rerender } = render(<ConvergingLensRealImageAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('converging-lens-step')).toHaveTextContent('第 1 步 / 3');
    expect(screen.getByTestId('converging-lens-parallel-ray')).toBeInTheDocument();
    expect(screen.getByTestId('converging-lens-central-ray')).toBeInTheDocument();
    expect(screen.getByTestId('converging-lens-focal-ray')).toBeInTheDocument();
    rerender(<ConvergingLensRealImageAnimation {...baseProps} progress={0.5} />);
    expect(screen.getByTestId('converging-lens-step')).toHaveTextContent('第 2 步 / 3');
    rerender(<ConvergingLensRealImageAnimation {...baseProps} progress={1} />);
    expect(screen.getByTestId('converging-lens-step')).toHaveTextContent('第 3 步 / 3');
  });

  it('拒绝焦距内物体而不伪造实像', () => {
    render(<ConvergingLensRealImageAnimation {...baseProps} params={{ focalLength: 1, objectDistance: 0.9, objectHeight: 1 }} />);
    expect(screen.getByRole('status')).toHaveTextContent('本主题只讨论物距大于焦距的实像情形');
    expect(screen.queryByTestId('converging-lens-readout')).not.toBeInTheDocument();
  });
});
