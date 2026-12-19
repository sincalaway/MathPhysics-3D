import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorMotionalEmfAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = {
  params: { fieldMagnitudeT: 0.5, fieldDirection: -1, rodLengthM: 0.4, speedMPerS: 2, resistanceOhm: 4 },
  progress: 0.5,
  quality: 'medium',
};

describe('滑动导体棒动生电动势动画', () => {
  it('显示默认磁通、电动势、电流、力和能量读数', () => {
    render(<Animation {...base} />);
    const stage = screen.getByTestId('senior-motional-emf-2d');
    expect(stage).toHaveAttribute('data-current-direction', 'counterclockwise');
    expect(stage).toHaveAttribute('data-position-m', '1.500000');
    expect(stage).toHaveAttribute('data-flux-wb', '-0.300000');
    expect(stage).toHaveAttribute('data-emf-v', '0.400000');
    expect(stage).toHaveAttribute('data-current-a', '0.100000');
    expect(stage).toHaveAttribute('data-input-power-w', '0.040000');
    expect(screen.getByText('向左 0.020 N')).toBeInTheDocument();
    expect(screen.getByText('F外v=0.040 W；I²R=0.040 W')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /B 入屏/ })).toBeInTheDocument();
  });

  it('磁场反向时电流方向反转，而磁力仍阻碍棒向右运动', () => {
    const { rerender } = render(<Animation {...base} />);
    rerender(<Animation {...base} params={{ ...base.params, fieldDirection: 1 }} />);
    const stage = screen.getByTestId('senior-motional-emf-2d');
    expect(stage).toHaveAttribute('data-current-direction', 'clockwise');
    expect(screen.getByTestId('motional-current-arrow')).toHaveAttribute('data-direction', 'clockwise');
    expect(stage).toHaveAttribute('data-force-direction', 'left');
    expect(screen.getByRole('img', { name: /B 出屏/ })).toBeInTheDocument();
  });

  it('零磁场或零速度不绘制感应电流箭头', () => {
    const { container, rerender } = render(<Animation {...base} params={{ ...base.params, fieldMagnitudeT: 0 }} />);
    expect(screen.getByTestId('senior-motional-emf-2d')).toHaveAttribute('data-current-direction', 'none');
    expect(container.querySelectorAll('[data-testid="motional-field-symbol"]')).toHaveLength(0);
    expect(container.querySelector('[data-testid="motional-current-arrow"]')).not.toBeInTheDocument();
    rerender(<Animation {...base} params={{ ...base.params, speedMPerS: 0 }} />);
    expect(screen.getByTestId('senior-motional-emf-2d')).toHaveAttribute('data-emf-v', '0.000000');
    expect(container.querySelector('[data-testid="motional-motion-arrow"]')).not.toBeInTheDocument();
    expect(container.querySelector('[data-testid="motional-current-arrow"]')).not.toBeInTheDocument();
  });

  it('进度改变位置与磁通但不改变固定速度下的电动势', () => {
    const { rerender } = render(<Animation {...base} progress={0} />);
    const stage = screen.getByTestId('senior-motional-emf-2d');
    const initialEmf = stage.getAttribute('data-emf-v');
    expect(stage).toHaveAttribute('data-position-m', '0.500000');
    rerender(<Animation {...base} progress={1} />);
    expect(stage).toHaveAttribute('data-position-m', '2.500000');
    expect(stage.getAttribute('data-emf-v')).toBe(initialEmf);
    expect(stage).toHaveAttribute('data-flux-wb', '-0.500000');
  });
});
