import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DiffractionGratingAnimation from './DiffractionGratingAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.5, quality: 'medium' };

function readouts() {
  return screen.getByTestId('diffraction-grating-readouts');
}

describe('高中物理：衍射光栅', () => {
  it('默认法向入射显示正确周期、±二级角度、有限屏级次和无障碍说明', () => {
    render(<DiffractionGratingAnimation {...base} />);
    const stage = screen.getByTestId('diffraction-grating-stage');
    expect(stage).toHaveAttribute('data-spacing-m', '2.00000000e-6');
    expect(stage).toHaveAttribute('data-order-status', 'propagating');
    expect(stage).toHaveAttribute('data-selected-angle-deg', '33.36701297');
    expect(stage).toHaveAttribute('data-max-finite-order', '3');
    expect(stage).toHaveAttribute('data-scan-angle-deg', '0.000000');
    expect(readouts()).toHaveTextContent('2.000 μm');
    expect(readouts()).toHaveTextContent('θₘ=±33.367°');
    expect(readouts()).toHaveTextContent('0.068604 °/nm');
    expect(screen.getByRole('img')).toHaveAccessibleName(/法向入射理想透射光栅/);
    expect(screen.getByRole('img').querySelector('title')).toHaveTextContent(/归一化干涉强度 100.00%/);
    expect(stage).toHaveTextContent(/不等于谱线的实际可分辨性/);
  });

  it('扫描进度改变观察角与强度，端点和中点分别对应 ±75° 与 0°', () => {
    const { rerender } = render(<DiffractionGratingAnimation {...base} progress={0} />);
    const stage = screen.getByTestId('diffraction-grating-stage');
    expect(stage).toHaveAttribute('data-scan-angle-deg', '-75.000000');
    expect(Number(stage.getAttribute('data-scan-intensity'))).toBeGreaterThanOrEqual(0);
    expect(Number(stage.getAttribute('data-scan-intensity'))).toBeLessThanOrEqual(1);
    rerender(<DiffractionGratingAnimation {...base} progress={1} />);
    expect(stage).toHaveAttribute('data-scan-angle-deg', '75.000000');
    rerender(<DiffractionGratingAnimation {...base} progress={0.5} />);
    expect(stage).toHaveAttribute('data-scan-angle-deg', '0.000000');
    expect(stage).toHaveAttribute('data-scan-intensity', '1.00000000');
    expect(stage.querySelector('[aria-live]')).toBeNull();
  });

  it('准确展示掠射与不传播级次，而不伪造有限角度', () => {
    const { rerender } = render(<DiffractionGratingAnimation {...base} params={{ linesPerMm: 500, wavelengthNm: 500, diffractionOrder: 4 }} />);
    const stage = screen.getByTestId('diffraction-grating-stage');
    expect(stage).toHaveAttribute('data-order-status', 'grazing');
    expect(stage).toHaveAttribute('data-selected-angle-deg', '90.00000000');
    expect(readouts()).toHaveTextContent('掠射边界 θ=±90°');
    expect(readouts()).toHaveTextContent('掠射处不适用');
    rerender(<DiffractionGratingAnimation {...base} params={{ linesPerMm: 500, wavelengthNm: 500, diffractionOrder: 5 }} />);
    expect(stage).toHaveAttribute('data-order-status', 'non-propagating');
    expect(stage).toHaveAttribute('data-selected-angle-deg', 'null');
    expect(readouts()).toHaveTextContent('不传播');
  });

  it('狭缝数只改变干涉曲线宽度参数，不改变同一主峰角度', () => {
    const { rerender } = render(<DiffractionGratingAnimation {...base} params={{ slitCount: 4 }} />);
    const stage = screen.getByTestId('diffraction-grating-stage');
    const angleAtFourSlits = stage.getAttribute('data-selected-angle-deg');
    const pathAtFourSlits = screen.getByTestId('diffraction-grating-intensity-curve').getAttribute('d');
    const positiveMarkerXAtFour = screen.getByTestId('diffraction-grating-order-marker-1').querySelector('line')?.getAttribute('x1');
    rerender(<DiffractionGratingAnimation {...base} params={{ slitCount: 24 }} />);
    expect(stage).toHaveAttribute('data-selected-angle-deg', angleAtFourSlits);
    expect(stage).toHaveAttribute('data-slit-count', '24');
    const pathAtTwentyFourSlits = screen.getByTestId('diffraction-grating-intensity-curve').getAttribute('d');
    expect(pathAtTwentyFourSlits).not.toBe(pathAtFourSlits);
    expect(screen.getByTestId('diffraction-grating-order-marker-1').querySelector('line')).toHaveAttribute('x1', positiveMarkerXAtFour);
  });

  it.each([NaN, Infinity, -Infinity])('非有限输入与进度回退到默认范围：%s', (value) => {
    render(<DiffractionGratingAnimation {...base} params={{ linesPerMm: value, wavelengthNm: value, slitCount: value, diffractionOrder: value }} progress={value} />);
    const stage = screen.getByTestId('diffraction-grating-stage');
    expect(stage).toHaveAttribute('data-lines-per-mm', '500');
    expect(stage).toHaveAttribute('data-wavelength-nm', '550');
    expect(stage).toHaveAttribute('data-slit-count', '8');
    expect(stage).toHaveAttribute('data-order', '2');
    expect(stage).toHaveAttribute('data-scan-angle-deg', '-75.000000');
  });
});
