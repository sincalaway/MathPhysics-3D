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
  it('90° 交叉时理想透射为零且不绘制传播光线，0° 时全透', () => {
    const { rerender } = render(<MalusLawAnimation {...base} progress={1} params={{ relativeAngleDeg: 90, incidentIntensity: 100 }} />);
    expect(screen.getByTestId('malus-law-stage')).toHaveAttribute('data-transmitted-intensity', '0.00000000');
    expect(screen.queryByTestId('malus-transmitted-ray')).not.toBeInTheDocument();
    rerender(<MalusLawAnimation {...base} params={{ relativeAngleDeg: 0, incidentIntensity: 80 }} />);
    expect(screen.getByTestId('malus-law-stage')).toHaveAttribute('data-transmitted-intensity', '80.00000000');
    expect(screen.getByTestId('malus-transmitted-ray')).toBeInTheDocument();
  });
  it('进度按三步讲解改变视觉状态而非模拟时间', () => {
    const { rerender } = render(<MalusLawAnimation {...base} progress={0} />);
    const stage = screen.getByTestId('malus-law-stage');
    expect(stage).toHaveAttribute('data-step', '0');
    expect(screen.getByText(/进度是讲解步骤，不表示光传播的物理时间/)).toBeInTheDocument();
    rerender(<MalusLawAnimation {...base} progress={0.5} />);
    expect(stage).toHaveAttribute('data-step', '1');
    expect(screen.getByText(/透射分量：E₀ 在透振轴方向的投影 E = E₀ cos θ/)).toBeInTheDocument();
    rerender(<MalusLawAnimation {...base} progress={1} />);
    expect(stage).toHaveAttribute('data-step', '2');
    expect(screen.getByText(/I \/ I₀ = cos²θ/)).toBeInTheDocument();
  });
});
