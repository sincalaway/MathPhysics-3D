import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ConvergingLensVirtualImageAnimation from './ConvergingLensVirtualImageAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('理想凸透镜焦距内虚像专属 SVG 动画', () => {
  it('默认显示同侧、正立放大的虚像和有符号读数', () => {
    render(<ConvergingLensVirtualImageAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /焦距 1\.00 米，物距 0\.20 米，有符号像距 -0\.25 米；物高 1\.00 米，像高 1\.25 米，放大率 1\.25，正立放大的虚像/ })).toBeInTheDocument();
    expect(screen.getByTestId('converging-lens-virtual-readout')).toHaveTextContent('-0.25 m');
    expect(screen.getByTestId('converging-lens-virtual-readout')).toHaveTextContent('1.25');
    expect(screen.getByTestId('converging-lens-virtual-classification')).toHaveTextContent('正立、放大的虚像');
    expect(screen.getByTestId('converging-lens-virtual-image')).toBeInTheDocument();
  });

  it.each([
    [0.5, 0.1, 0.5],
    [0.5, 0.3, 2],
    [1, 0.1, 2],
    [1, 0.3, 0.5],
  ])('f=%s、dₒ=%s、hₒ=%s 时三条反向延长线都从同一虚像点回溯', (focalLength, objectDistance, objectHeight) => {
    const { container } = render(<ConvergingLensVirtualImageAnimation {...baseProps} params={{ focalLength, objectDistance, objectHeight }} />);
    const extensions = ['converging-lens-virtual-parallel-extension', 'converging-lens-virtual-central-extension', 'converging-lens-virtual-focal-extension']
      .map((testId) => screen.getByTestId(testId));
    const origins = extensions.map((line) => [line.getAttribute('x1'), line.getAttribute('y1')]);
    expect(origins).toEqual([origins[0], origins[0], origins[0]]);
    const actualRays = ['converging-lens-virtual-parallel-ray', 'converging-lens-virtual-central-ray', 'converging-lens-virtual-focal-ray']
      .map((testId) => screen.getByTestId(testId));
    expect(actualRays.every((ray) => Number(ray.getAttribute('x1')) === 400 && Number(ray.getAttribute('x2')) > 400)).toBe(true);
    expect(container.querySelector('.converging-lens-virtual-image')).toHaveAttribute('y2', origins[0][1]);
  });

  it('进度只切换讲解步骤，真实光线、延长线及虚像仍各自显示', () => {
    const { rerender } = render(<ConvergingLensVirtualImageAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('converging-lens-virtual-step')).toHaveTextContent('第 1 步 / 3');
    expect(screen.getByTestId('converging-lens-virtual-parallel-ray')).toBeInTheDocument();
    expect(screen.getByTestId('converging-lens-virtual-central-extension')).toBeInTheDocument();
    rerender(<ConvergingLensVirtualImageAnimation {...baseProps} progress={0.5} />);
    expect(screen.getByTestId('converging-lens-virtual-step')).toHaveTextContent('第 2 步 / 3');
    rerender(<ConvergingLensVirtualImageAnimation {...baseProps} progress={1} />);
    expect(screen.getByTestId('converging-lens-virtual-step')).toHaveTextContent('第 3 步 / 3');
  });

  it('拒绝焦外物体，不把前一批倒立实像误画成本主题虚像', () => {
    render(<ConvergingLensVirtualImageAnimation {...baseProps} params={{ focalLength: 1, objectDistance: 1.1, objectHeight: 1 }} />);
    expect(screen.getByRole('status')).toHaveTextContent('本主题只讨论严格位于焦距以内的虚像情形');
    expect(screen.queryByTestId('converging-lens-virtual-readout')).not.toBeInTheDocument();
  });
});
