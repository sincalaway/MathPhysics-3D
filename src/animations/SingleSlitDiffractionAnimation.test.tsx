import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SingleSlitDiffractionAnimation, { centralWidthApproxMm, firstDarkYmm, singleSlitDiffractionState } from './SingleSlitDiffractionAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.5, quality: 'medium' };
const intensities = () => screen.getAllByTestId('single-slit-diffraction-fringe').map((node) => Number(node.getAttribute('data-intensity')));
const intensityNearY = (yMm: number) => {
  const nodes = screen.getAllByTestId('single-slit-diffraction-fringe');
  const nearest = nodes.reduce((best, node) => Math.abs(Number(node.getAttribute('data-y-mm')) - yMm) < Math.abs(Number(best.getAttribute('data-y-mm')) - yMm) ? node : best);
  return { yMm: Number(nearest.getAttribute('data-y-mm')), intensity: Number(nearest.getAttribute('data-intensity')) };
};

 describe('高中物理：单缝夫琅禾费衍射', () => {
  it('中央点 β=0 取极限，强度为 1，默认中央宽度约 55 mm', () => {
    render(<SingleSlitDiffractionAnimation {...base} />);
    const stage = screen.getByTestId('single-slit-diffraction-stage');
    expect(stage).toHaveAttribute('data-beta', '0.00000000');
    expect(stage).toHaveAttribute('data-intensity', '1.00000000');
    expect(screen.getByTestId('single-slit-diffraction-readout')).toHaveTextContent('55.00 mm');
    expect(screen.getByRole('img')).toHaveAccessibleName(/远场归一化模型/);
    expect(centralWidthApproxMm(550, 20, 1)).toBeCloseTo(55, 8);
  });

  it('提供 601 个对称采样点，中央点最亮且曲线左右对称', () => {
    render(<SingleSlitDiffractionAnimation {...base} />);
    const fringes = screen.getAllByTestId('single-slit-diffraction-fringe');
    const values = intensities();
    expect(fringes).toHaveLength(601);
    expect(values[300]).toBeCloseTo(1, 7);
    values.forEach((value, index) => expect(value).toBeCloseTo(values[values.length - 1 - index], 7));
  });

  it('第一暗纹使用精确几何位置，分类明确为靠近而非声称精确暗纹', () => {
    const y1 = firstDarkYmm(550, 20, 1);
    const state = singleSlitDiffractionState(y1, 550, 20, 1);
    expect(state.beta / Math.PI).toBeCloseTo(1, 8);
    expect(state.intensity).toBeLessThan(1e-12);
    render(<SingleSlitDiffractionAnimation {...base} progress={0.5 + y1 / 165} />);
    expect(screen.getByTestId('single-slit-diffraction-readout')).toHaveTextContent('靠近第 1 级暗纹（近似）');
    expect(screen.getByTestId('single-slit-diffraction-readout')).not.toHaveTextContent(/^第 1 级暗纹$/);
    const halfOrder = singleSlitDiffractionState(0.5 * 550e-9 / (20e-6) * 1000, 550, 20, 1);
    expect(halfOrder.intensity).toBeGreaterThan(0.4);
  });

  it('强度严格遵循 sinc 平方模型，并在同一实例相同物理屏位比较波长变化', () => {
    const yMm = 20;
    const state = singleSlitDiffractionState(yMm, 550, 20, 1);
    const beta = Math.PI * 20e-6 * Math.sin(Math.atan(yMm * 1e-3)) / 550e-9;
    expect(state.beta).toBeCloseTo(beta, 12);
    expect(state.intensity).toBeCloseTo((Math.sin(beta) / beta) ** 2, 12);
    const { rerender } = render(<SingleSlitDiffractionAnimation {...base} params={{ wavelengthNm: 450 }} progress={0.5 + yMm / 165} />);
    const short = intensityNearY(yMm);
    rerender(<SingleSlitDiffractionAnimation {...base} params={{ wavelengthNm: 650 }} progress={0.5 + yMm / 165} />);
    const long = intensityNearY(yMm);
    expect(short.yMm).toBeCloseTo(yMm, 1);
    expect(long.yMm).toBeCloseTo(yMm, 0);
    expect(long.intensity).toBeGreaterThan(short.intensity);
  });

  it('缝宽和屏距变化在相同进度下改变物理屏位，且扫描端点按 3λD/a', () => {
    const { rerender } = render(<SingleSlitDiffractionAnimation {...base} progress={1} params={{ slitWidthUm: 20, screenDistanceM: 1 }} />);
    expect(screen.getByTestId('single-slit-diffraction-stage')).toHaveAttribute('data-y-mm', '82.500');
    rerender(<SingleSlitDiffractionAnimation {...base} progress={1} params={{ slitWidthUm: 10, screenDistanceM: 0.5 }} />);
    expect(screen.getByTestId('single-slit-diffraction-stage')).toHaveAttribute('data-y-mm', '82.500');
    rerender(<SingleSlitDiffractionAnimation {...base} progress={-1} />);
    expect(screen.getByTestId('single-slit-diffraction-stage')).toHaveAttribute('data-y-mm', '-82.500');
  });

  it.each([NaN, Infinity, -Infinity])('非有限参数与进度回退到默认值：%s', (value) => {
    render(<SingleSlitDiffractionAnimation {...base} params={{ wavelengthNm: value, slitWidthUm: value, screenDistanceM: value }} progress={value} />);
    const stage = screen.getByTestId('single-slit-diffraction-stage');
    expect(stage).toHaveAttribute('data-y-mm', '-82.500');
    expect(screen.getByRole('img')).toHaveAccessibleName(/波长 550 纳米，缝宽 20\.0 微米，屏距 1\.00 米/);
  });

  it('helper 对非有限、非正输入抛出明确异常，λ/a=1 返回无穷远且不可达级次不伪造位置', () => {
    expect(() => singleSlitDiffractionState(NaN, 550, 20, 1)).toThrow(RangeError);
    expect(() => singleSlitDiffractionState(0, 0, 20, 1)).toThrow(RangeError);
    expect(() => centralWidthApproxMm(550, -1, 1)).toThrow(RangeError);
    expect(firstDarkYmm(1000, 1, 1)).toBe(Infinity);
    expect(() => firstDarkYmm(2000, 1, 1)).toThrow(/unreachable/);
    expect(() => firstDarkYmm(550, 20, NaN)).toThrow(RangeError);
  });

  it('边界参数裁剪并保持有效强度，且不使用高频 aria-live', () => {
    render(<SingleSlitDiffractionAnimation {...base} params={{ wavelengthNm: 1, slitWidthUm: 100, screenDistanceM: 10 }} progress={2} />);
    const stage = screen.getByTestId('single-slit-diffraction-stage');
    expect(stage).toHaveAttribute('data-y-mm', '54.000');
    expect(Number(stage.getAttribute('data-intensity'))).toBeGreaterThanOrEqual(0);
    expect(Number(stage.getAttribute('data-intensity'))).toBeLessThanOrEqual(1);
    expect(stage.querySelector('[aria-live]')).toBeNull();
    const svg = screen.getByRole('img');
    expect(svg.querySelector('title')).toHaveTextContent(svg.getAttribute('aria-label') ?? '');
    expect(screen.getByTestId('single-slit-diffraction-readout')).toHaveTextContent('中央宽度小角近似');
  });

  it('显式说明远场、远场参数、几何精确边界、归一化、非实际尺度与不模拟范围', () => {
    render(<SingleSlitDiffractionAnimation {...base} />);
    expect(screen.getByText(/理想长直单缝和 Fraunhofer 远场/)).toBeInTheDocument();
    expect(screen.getByText(/最坏约 0\.0112/)).toBeInTheDocument();
    expect(screen.getByText(/该远场模型下由角度到平面屏的几何精确位置/)).toBeInTheDocument();
    expect(screen.getByText(/不模拟近场、多缝、有限缝长、偏振或绝对强度/)).toBeInTheDocument();
    expect(screen.getByText(/旁瓣极大不按半整数级次当作精确位置/)).toBeInTheDocument();
  });
});
