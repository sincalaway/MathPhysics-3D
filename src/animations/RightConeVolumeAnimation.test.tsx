import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RightConeVolumeAnimation from './RightConeVolumeAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 0.5, quality: 'medium' };

describe('RightConeVolumeAnimation', () => {
  it('显示 πr²h/3 总体积和顶点起 p³ 当前体积', () => {
    render(<RightConeVolumeAnimation {...baseProps} params={{ radius: 4, height: 9 }} />);
    expect(screen.getByTestId('right-cone-total-volume')).toHaveTextContent('150.80');
    expect(screen.getByTestId('right-cone-current-volume')).toHaveTextContent('18.85');
    expect(screen.getByTestId('right-cone-current-volume')).toHaveTextContent('p³');
    expect(screen.getByRole('img', { name: /高度比例 p=50%，相似小圆锥半径 2\.00 厘米，高 4\.50 厘米，体积 18\.85/ })).toBeInTheDocument();
  });
  it('进度为 0 时不绘制相似小圆锥', () => {
    render(<RightConeVolumeAnimation {...baseProps} progress={0} />);
    expect(screen.queryByTestId('right-cone-current-solid')).not.toBeInTheDocument();
    expect(screen.getByTestId('right-cone-current-volume')).toHaveTextContent('0.00');
  });
  it.each([[1, 2], [1, 10], [6, 2], [6, 10], [4, 10]])(
    'r=%s h=%s 的图形尺寸按统一比例显示，半程半径与高均减半',
    (radius, height) => {
      render(<RightConeVolumeAnimation {...baseProps} params={{ radius, height }} />);
      const base = screen.getByTestId('right-cone-base');
      const currentBase = screen.getByTestId('right-cone-current-base');
      const axis = screen.getByTestId('right-cone-height');
      const n = (el: Element, attr: string) => Number(el.getAttribute(attr));
      const rx = n(base, 'rx');
      const top = n(axis, 'y1');
      const bottom = n(axis, 'y2');
      expect(rx / radius).toBeCloseTo((bottom - top) / height);
      expect(n(currentBase, 'rx')).toBeCloseTo(rx / 2);
      expect(n(currentBase, 'cy')).toBeCloseTo((top + bottom) / 2);
      expect(n(base, 'cx') - rx).toBeGreaterThanOrEqual(0);
      expect(n(base, 'cx') + rx).toBeLessThanOrEqual(680);
      expect(bottom + n(base, 'ry')).toBeLessThanOrEqual(430);
    },
  );
});
