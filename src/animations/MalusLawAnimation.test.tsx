import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MalusLawAnimation from './MalusLawAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.5, quality: 'medium' };

describe('理想检偏器马吕斯定律动画', () => {
  it('默认 45° 显示 50% 透射并提供完整可访问名称', () => {
    render(<MalusLawAnimation {...base} />);
    const stage = screen.getByTestId('malus-law-stage');
    expect(stage).toHaveAttribute('data-transmission-fraction', '0.50000000');
    expect(screen.getByTestId('malus-law-readouts')).toHaveTextContent('50.0%');
    expect(screen.getByRole('img')).toHaveAccessibleName(/马吕斯定律.*夹角 45 度.*透射强度 50\.0/);
    expect(screen.getByText(/未偏振光先过第一片理想偏振片/)).toBeInTheDocument();
  });
  it('90° 交叉时理想透射为零，0° 时全透', () => {
    const { rerender } = render(<MalusLawAnimation {...base} params={{ relativeAngleDeg: 90, incidentIntensity: 100 }} />);
    expect(screen.getByTestId('malus-law-stage')).toHaveAttribute('data-transmitted-intensity', '0.00000000');
    rerender(<MalusLawAnimation {...base} params={{ relativeAngleDeg: 0, incidentIntensity: 80 }} />);
    expect(screen.getByTestId('malus-law-stage')).toHaveAttribute('data-transmitted-intensity', '80.00000000');
  });
});
