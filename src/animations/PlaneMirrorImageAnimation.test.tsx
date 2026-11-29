import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PlaneMirrorImageAnimation from './PlaneMirrorImageAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('平面镜成像专属 SVG 动画', () => {
  it('展示竖直镜面、等距等高的物像和虚像说明', () => {
    render(<PlaneMirrorImageAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /物距 2\.00 米，像距 2\.00 米；物高 1\.00 米，像高 1\.00 米；像为镜后虚像/ })).toBeInTheDocument();
    expect(screen.getByTestId('plane-mirror-image-readout')).toHaveTextContent('虚像 · 正立 · 等大');
    expect(screen.getByText('平面镜')).toBeInTheDocument();
    expect(screen.getByTestId('plane-mirror-image-step')).toHaveTextContent('第 3 步 / 3');
  });

  it('参数变化后保持像距等于物距、像高等于物高', () => {
    render(<PlaneMirrorImageAnimation {...baseProps} params={{ objectDistance: 3.5, objectHeight: 1.4 }} />);
    const readout = screen.getByTestId('plane-mirror-image-readout');
    expect(readout).toHaveTextContent('3.50 m');
    expect(readout).toHaveTextContent('1.40 m / 1.40 m');
    expect(screen.getByRole('img', { name: /物距 3\.50 米，像距 3\.50 米/ })).toBeInTheDocument();
  });

  it.each([[0.5, 0.5], [0.5, 2], [3, 0.5], [3, 2]])('物距 %s m、物高 %s m 时光线均位于画布内', (objectDistance, objectHeight) => {
    const { container } = render(<PlaneMirrorImageAnimation {...baseProps} params={{ objectDistance, objectHeight }} />);
    const rays = Array.from(container.querySelectorAll('.plane-mirror-image-ray--reflected'));
    expect(rays).toHaveLength(2);
    for (const ray of rays) {
      const mirrorY = Number(ray.getAttribute('y1'));
      const observerY = Number(ray.getAttribute('y2'));
      expect(mirrorY).toBeGreaterThanOrEqual(28);
      expect(mirrorY).toBeLessThanOrEqual(232);
      expect(observerY).toBeGreaterThanOrEqual(28);
      expect(observerY).toBeLessThanOrEqual(232);
    }
  });

  it('按进度切换讲解步骤但仍保留反射光线和后向延长线', () => {
    render(<PlaneMirrorImageAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('plane-mirror-image-step')).toHaveTextContent('第 1 步 / 3');
    const svg = screen.getByRole('img');
    expect(svg.querySelectorAll('.plane-mirror-image-ray--reflected')).toHaveLength(2);
    expect(svg.querySelectorAll('.plane-mirror-image-extension')).toHaveLength(2);
    expect(svg.querySelector('.plane-mirror-image-ray--reflected')).toHaveAttribute('x1', '310');
    expect(svg.querySelector('.plane-mirror-image-ray--reflected')).toHaveAttribute('x2', '70');
  });

  it('无效参数显示可读错误而不绘制伪造成像', () => {
    render(<PlaneMirrorImageAnimation {...baseProps} params={{ objectDistance: 0, objectHeight: 1 }} />);
    expect(screen.getByRole('status')).toHaveTextContent('物距和物高必须大于 0');
    expect(screen.queryByTestId('plane-mirror-image-readout')).not.toBeInTheDocument();
  });
});
