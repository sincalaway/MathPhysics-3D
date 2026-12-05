import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SphereSurfaceAreaAnimation from './SphereSurfaceAreaAnimation';

describe('SphereSurfaceAreaAnimation', () => {
  it('显示 4πr²、πd² 和平方单位，且不把表面积当体积', () => {
    render(<SphereSurfaceAreaAnimation params={{ radius: 3 }} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('sphere-total-surface-area')).toHaveTextContent('113.10');
    expect(screen.getByTestId('sphere-total-surface-area')).toHaveTextContent('cm²');
    expect(screen.getByTestId('sphere-total-surface-area')).toHaveTextContent('πd²');
    expect(screen.getByTestId('sphere-current-surface-area')).toHaveTextContent('不是体积');
    expect(screen.getByRole('img', { name: /半径 r=3\.00 厘米，直径 d=6\.00 厘米.*总表面积 S=113\.10/ })).toBeInTheDocument();
  });

  it('半径改变时球面轮廓按比例缩放，进度 100% 覆盖整个投影', () => {
    const { rerender } = render(<SphereSurfaceAreaAnimation params={{ radius: 1 }} progress={1} quality="low" />);
    const smallRadius = Number(screen.getByTestId('sphere-surface-outline').getAttribute('r'));
    rerender(<SphereSurfaceAreaAnimation params={{ radius: 6 }} progress={1} quality="low" />);
    const largeRadius = Number(screen.getByTestId('sphere-surface-outline').getAttribute('r'));
    expect(largeRadius).toBeCloseTo(6 * smallRadius);
    expect(screen.getByTestId('sphere-surface-covered')).toHaveAttribute('height', String(2 * largeRadius));
    expect(screen.getByTestId('sphere-surface-covered')).toHaveAttribute('y', String(205 - largeRadius));
  });

  it.each([0, 0.5, 1])('进度 p=%s 只改变球面覆盖示意，不改变总表面积', (progress) => {
    render(<SphereSurfaceAreaAnimation params={{ radius: 3 }} progress={progress} quality="low" />);
    const covered = screen.queryByTestId('sphere-surface-covered');
    if (progress === 0) expect(covered).not.toBeInTheDocument();
    else {
      expect(covered).toHaveAttribute('height', String(142 * progress));
      expect(covered).toHaveAttribute('y', String(276 - 142 * progress));
    }
    expect(screen.getByTestId('sphere-total-surface-area')).toHaveTextContent('113.10');
  });
});
