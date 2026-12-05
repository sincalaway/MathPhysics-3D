import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RightCylinderVolumeAnimation from './RightCylinderVolumeAnimation';

describe('RightCylinderVolumeAnimation', () => {
  it('显示底面积、当前填充体积和总体积且不混淆', () => {
    render(<RightCylinderVolumeAnimation params={{ radius: 2, height: 6 }} progress={0.5} quality="low" />);
    expect(screen.getByTestId('right-cylinder-base-area')).toHaveTextContent('12.57');
    expect(screen.getByTestId('right-cylinder-current-volume')).toHaveTextContent('37.70');
    expect(screen.getByTestId('right-cylinder-total-volume')).toHaveTextContent('75.40');
    expect(screen.getByTestId('right-cylinder-current-volume')).toHaveTextContent('V(p)');
    expect(screen.getByTestId('right-cylinder-volume-readout')).toHaveTextContent('50%');
  });

  it('参数变化会同步到读数和 SVG 几何尺寸', () => {
    render(<RightCylinderVolumeAnimation params={{ radius: 3, height: 5 }} progress={1} quality="low" />);
    expect(screen.getByTestId('right-cylinder-base-area')).toHaveTextContent('28.27');
    expect(screen.getByTestId('right-cylinder-total-volume')).toHaveTextContent('141.37');
    const svg = screen.getByRole('img', { name: /直圆柱，半径 r=3/ });
    expect(within(svg).getByTestId('right-cylinder-top')).toHaveAttribute('rx', '120');
    expect(within(svg).getByTestId('right-cylinder-body-height')).toHaveAttribute('y2', '278');
  });

  it.each([[1, 10], [5, 2]])('参数极值 %s,%s 仍在视窗内且共同缩放', (radius, height) => {
    render(<RightCylinderVolumeAnimation params={{ radius, height }} progress={1} quality="low" />);
    const svg = screen.getByRole('img', { name: new RegExp(`半径 r=${radius}`) });
    const top = within(svg).getByTestId('right-cylinder-top');
    const body = within(svg).getByTestId('right-cylinder-body-height');
    expect(Number(top.getAttribute('rx'))).toBeLessThanOrEqual(120);
    expect(Number(body.getAttribute('y2'))).toBeLessThanOrEqual(358);
  });
});
