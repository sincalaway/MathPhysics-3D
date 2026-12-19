import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import YoungDoubleSlitAnimation, { youngDoubleSlitState } from './YoungDoubleSlitAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.5, quality: 'medium' };
const fringeIntensities = () => screen.getAllByTestId('young-double-slit-fringe').map((fringe) => Number(fringe.getAttribute('data-intensity')));

describe('高中物理：杨氏双缝干涉', () => {
  it('默认参数中央点为零路差、零相位且为亮纹', () => {
    render(<YoungDoubleSlitAnimation {...base} />);
    const stage = screen.getByTestId('young-double-slit-stage');
    expect(stage).toHaveAttribute('data-exact-path-difference-m', '0.00000000e+0');
    expect(stage).toHaveAttribute('data-phase-rad', '0.00000000');
    expect(stage).toHaveAttribute('data-intensity', '1.00000000');
    expect(screen.getByTestId('young-double-slit-readout')).toHaveTextContent('0.00 mm');
    expect(screen.getByTestId('young-double-slit-readout')).toHaveTextContent('亮纹附近（m≈0）');
    expect(screen.getByTestId('young-double-slit-readout')).toHaveTextContent('β≈λD/d');
    expect(screen.getByRole('img')).toHaveAccessibleName(/初相位/);
  });

  it('屏幕条纹左右对称，中央采样点最亮', () => {
    render(<YoungDoubleSlitAnimation {...base} />);
    const fringes = screen.getAllByTestId('young-double-slit-fringe');
    const intensities = fringeIntensities();
    expect(fringes).toHaveLength(401);
    expect(intensities[200]).toBeCloseTo(1, 7);
    intensities.forEach((intensity, index) => expect(intensity).toBeCloseTo(intensities[intensities.length - 1 - index], 7));
  });

  it('半个条纹级次处为暗纹，精确与远场路差保持可读', () => {
    const state = youngDoubleSlitState(0.55, 550, 0.5, 1);
    expect(state.intensity).toBeCloseTo(0, 6);
    render(<YoungDoubleSlitAnimation {...base} progress={0.5 + (0.55 / 6.6) / 2} />);
    expect(screen.getByTestId('young-double-slit-readout')).toHaveTextContent('暗纹附近');
    expect(Number(screen.getByTestId('young-double-slit-stage').getAttribute('data-exact-path-difference-m'))).toBeGreaterThan(0);
  });

  it('改变波长会即时改变屏幕条纹', () => {
    const { rerender } = render(<YoungDoubleSlitAnimation {...base} params={{ wavelengthNm: 450 }} />);
    const shorterWavelength = fringeIntensities();
    rerender(<YoungDoubleSlitAnimation {...base} params={{ wavelengthNm: 650 }} />);
    const longerWavelength = fringeIntensities();
    expect(longerWavelength).not.toEqual(shorterWavelength);
  });

  it('小角默认条纹间距约为 1.10 mm', () => {
    const state = youngDoubleSlitState(1.1, 550, 0.5, 1);
    expect(state.exactPathDifferenceM / (550e-9)).toBeCloseTo(1, 4);
    expect(Math.abs(state.exactPathDifferenceM - state.farPathDifferenceM)).toBeLessThan(1e-12);
  });

  it('不使用高频 aria-live，且 SVG 名称、读数和数据属性一致', () => {
    render(<YoungDoubleSlitAnimation {...base} progress={0.5 + (0.55 / 6.6) / 2} />);
    const stage = screen.getByTestId('young-double-slit-stage');
    const svg = screen.getByRole('img');
    const readout = screen.getByTestId('young-double-slit-readout');
    expect(stage.querySelector('[aria-live]')).toBeNull();
    expect(svg).toHaveAccessibleName(/归一化强度/);
    expect(svg.querySelector('title')).toHaveTextContent(svg.getAttribute('aria-label') ?? '');
    expect(readout).toHaveTextContent(`${(Number(stage.getAttribute('data-intensity')) * 100).toFixed(1)}%`);
    expect(readout).toHaveTextContent('1.10 mm');
  });

  it.each([NaN, Infinity, -Infinity])('非有限参数回退到默认值：%s', (value) => {
    render(<YoungDoubleSlitAnimation {...base} params={{ wavelengthNm: value, slitSeparationMm: value, screenDistanceM: value }} progress={value} />);
    const stage = screen.getByTestId('young-double-slit-stage');
    expect(stage).toHaveAttribute('data-y-mm', '-6.600');
    expect(stage).toHaveAttribute('data-intensity', youngDoubleSlitState(-6.6, 550, 0.5, 1).intensity.toFixed(8));
    expect(screen.getByRole('img')).toHaveAccessibleName(/波长 550 纳米，缝距 0.50 毫米，屏距 1.00 米/);
  });

  it('越界参数裁剪到范围，越界进度裁剪到端点', () => {
    const { rerender } = render(<YoungDoubleSlitAnimation {...base} params={{ wavelengthNm: 1, slitSeparationMm: 2, screenDistanceM: 10 }} progress={2} />);
    expect(screen.getByTestId('young-double-slit-stage')).toHaveAttribute('data-y-mm', '6.600');
    expect(screen.getByRole('img')).toHaveAccessibleName(/波长 450 纳米，缝距 1.00 毫米，屏距 2.00 米/);
    rerender(<YoungDoubleSlitAnimation {...base} progress={-1} />);
    expect(screen.getByTestId('young-double-slit-stage')).toHaveAttribute('data-y-mm', '-6.600');
  });

  it('正负侧相位符号在视觉读数与 SVG 可访问名称中一致', () => {
    const { rerender } = render(<YoungDoubleSlitAnimation {...base} progress={0.5 + (0.55 / 6.6) / 2} />);
    expect(screen.getByTestId('young-double-slit-readout')).toHaveTextContent('1.000π');
    expect(screen.getByRole('img')).toHaveAccessibleName(/相位 1\.000π/);
    rerender(<YoungDoubleSlitAnimation {...base} progress={0.5 - (0.55 / 6.6) / 2} />);
    expect(screen.getByTestId('young-double-slit-readout')).toHaveTextContent('-1.000π');
    expect(screen.getByRole('img')).toHaveAccessibleName(/相位 -1\.000π/);
  });

  it('最小条纹间距仍以足够密度采样，且强度遵循 cos² 模型', () => {
    const wavelengthNm = 450;
    const slitMm = 1;
    const screenM = 0.5;
    render(<YoungDoubleSlitAnimation {...base} params={{ wavelengthNm, slitSeparationMm: slitMm, screenDistanceM: screenM }} />);
    const fringes = screen.getAllByTestId('young-double-slit-fringe');
    const spacingMm = Number(fringes[1].getAttribute('data-y-mm')) - Number(fringes[0].getAttribute('data-y-mm'));
    const beta = (wavelengthNm * 1e-9 * screenM / (slitMm * 1e-3)) * 1000;
    expect(fringes).toHaveLength(401);
    expect(spacingMm).toBeLessThan(beta / 6);
    fringes.forEach((fringe) => {
      const yMm = Number(fringe.getAttribute('data-y-mm'));
      const expected = youngDoubleSlitState(yMm, wavelengthNm, slitMm, screenM).intensity;
      expect(Number(fringe.getAttribute('data-intensity'))).toBeCloseTo(expected, 7);
    });
  });
});
