import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SphereVolumeAnimation from './SphereVolumeAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 0.5, quality: 'medium' };

describe('SphereVolumeAnimation', () => {
  it('显示球体积公式、直径等价式和 p³ 当前体积', () => {
    render(<SphereVolumeAnimation {...baseProps} params={{ radius: 3 }} />);
    expect(screen.getByTestId('sphere-total-volume')).toHaveTextContent('113.10');
    expect(screen.getByTestId('sphere-current-volume')).toHaveTextContent('14.14');
    expect(screen.getByTestId('sphere-current-volume')).toHaveTextContent('p³');
    expect(screen.getByRole('img', { name: /半径 r=3\.00 厘米，直径 d=6\.00 厘米.*体积 14\.14/ })).toBeInTheDocument();
    expect(screen.getByTestId('sphere-current-solid')).toHaveAttribute('r', '71');
  });

  it('p=0 不绘制当前实心球且读数为零，p=1 与外球重合', () => {
    const { rerender } = render(<SphereVolumeAnimation {...baseProps} progress={0} />);
    expect(screen.queryByTestId('sphere-current-solid')).not.toBeInTheDocument();
    expect(screen.getByTestId('sphere-current-volume')).toHaveTextContent('0.00');
    rerender(<SphereVolumeAnimation {...baseProps} progress={1} />);
    expect(screen.getByTestId('sphere-current-solid')).toHaveAttribute('r', '142');
    expect(screen.getByTestId('sphere-total-volume')).toHaveTextContent('113.10');
  });
});
