import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DivergingLensImageAnimation from './DivergingLensImageAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('DivergingLensImageAnimation', () => {
  it('shows the default signed results and distinguishes real refracted rays from backward extensions', () => {
    render(<DivergingLensImageAnimation {...baseProps} />);

    expect(screen.getByRole('img', { name: /带符号焦距 -1\.00 米，物距 2\.00 米，有符号像距 -0\.67 米.*放大率 0\.33，虚像、正立、缩小/ })).toBeInTheDocument();
    expect(screen.getByTestId('diverging-lens-readout')).toHaveTextContent('-0.67 m');
    expect(screen.getByTestId('diverging-lens-readout')).toHaveTextContent('0.33');
    expect(screen.getByTestId('diverging-lens-classification')).toHaveTextContent('不能直接投射到屏幕');
    expect(screen.getByTestId('diverging-lens-step')).toHaveTextContent('第 3 步 / 3');

    const extensions = screen.getAllByTestId(/diverging-lens-(parallel|focal)-extension/);
    const imagePointCoordinates = extensions.map((line) => [line.getAttribute('x1'), line.getAttribute('y1')].join(','));
    expect(new Set(imagePointCoordinates).size).toBe(1);

    const actualRays = screen.getAllByTestId(/diverging-lens-(parallel|central|focal)-ray/);
    for (const ray of actualRays) {
      expect(Number(ray.getAttribute('x1'))).toBe(400);
      expect(Number(ray.getAttribute('x2'))).toBeGreaterThan(400);
    }
  });

  it('recalculates image position and dimensions when parameters change', () => {
    const { rerender } = render(<DivergingLensImageAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('diverging-lens-step')).toHaveTextContent('第 1 步 / 3');

    rerender(<DivergingLensImageAnimation {...baseProps} params={{ focalLength: -0.5, objectDistance: 0.8, objectHeight: 2 }} progress={0.5} />);
    expect(screen.getByTestId('diverging-lens-readout')).toHaveTextContent('-0.31 m');
    expect(screen.getByTestId('diverging-lens-readout')).toHaveTextContent('0.77 m');
    expect(screen.getByTestId('diverging-lens-step')).toHaveTextContent('第 2 步 / 3');
  });

  it('reports invalid signed parameters rather than drawing a misleading diagram', () => {
    render(<DivergingLensImageAnimation {...baseProps} params={{ focalLength: 1 }} />);
    expect(screen.getByRole('status')).toHaveTextContent('发散透镜的带符号焦距必须小于 0');
  });
});
