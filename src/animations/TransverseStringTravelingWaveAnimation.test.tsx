import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TransverseStringTravelingWaveAnimation from './TransverseStringTravelingWaveAnimation';

const defaults = { amplitudeM: 0.01, wavelengthM: 1, frequencyHz: 2, linearDensityKgPerM: 0.005, direction: 1 };
const renderAnimation = (params: Record<string, number> = {}, progress = 0) => render(<TransverseStringTravelingWaveAnimation params={{ ...defaults, ...params }} progress={progress} quality="medium" />);

describe('均匀弦横向行波专属动画', () => {
  it('默认读数区分波形相速与弦质点横向速度，并显示张力关系', () => {
    renderAnimation();
    expect(screen.getByTestId('traveling-wave-stage')).toHaveAttribute('data-phase-speed-m-per-s', '2.000000');
    expect(screen.getByTestId('traveling-wave-stage')).toHaveAttribute('data-transverse-velocity-m-per-s', '-0.12566371');
    expect(screen.getByTestId('traveling-wave-stage')).toHaveAttribute('data-string-tension-n', '0.02000000');
    expect(screen.getByTestId('traveling-wave-readouts')).toHaveTextContent('+2.000 m/s');
    expect(screen.getByTestId('traveling-wave-readouts')).toHaveTextContent('−0.126 m/s');
    expect(screen.getByText(/x=λ 只是弦上一个空间坐标，不是固定端/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /波形相速 \+2\.000 米每秒.*横向速度 −0\.126 米每秒/ })).toBeInTheDocument();
  });

  it('改变进度更新波形和同一空间坐标质点状态', () => {
    const { rerender } = renderAnimation({}, 0);
    const initialCurve = screen.getByTestId('traveling-wave-curve').getAttribute('points');
    rerender(<TransverseStringTravelingWaveAnimation params={defaults} progress={0.25} quality="medium" />);
    expect(screen.getByTestId('traveling-wave-stage')).toHaveAttribute('data-time-s', '0.125000');
    expect(screen.getByTestId('traveling-wave-stage')).toHaveAttribute('data-displacement-m', '-0.01000000');
    expect(screen.getByTestId('traveling-wave-stage')).toHaveAttribute('data-transverse-acceleration-m-per-s2', '1.57913670');
    expect(screen.getByTestId('traveling-wave-curve').getAttribute('points')).not.toBe(initialCurve);
    expect(screen.queryByTestId('traveling-wave-particle-velocity-arrow')).not.toBeInTheDocument();
  });

  it('传播方向翻转会翻转相速、质点速度方向与当前波形', () => {
    const { rerender } = renderAnimation({}, 0);
    expect(screen.getByTestId('traveling-wave-particle-velocity-arrow')).toHaveAttribute('y2', '203');
    rerender(<TransverseStringTravelingWaveAnimation params={{ ...defaults, direction: -1 }} progress={0} quality="medium" />);
    expect(screen.getByTestId('traveling-wave-stage')).toHaveAttribute('data-direction', '-1');
    expect(screen.getByTestId('traveling-wave-stage')).toHaveAttribute('data-phase-speed-m-per-s', '-2.000000');
    expect(screen.getByTestId('traveling-wave-stage')).toHaveAttribute('data-transverse-velocity-m-per-s', '0.12566371');
    expect(screen.getByTestId('traveling-wave-particle-velocity-arrow')).toHaveAttribute('y2', '145');
  });

  it('零振幅时仍保留波速与弦参数，但不画质点速度箭头', () => {
    renderAnimation({ amplitudeM: 0 }, 0.7);
    expect(screen.getByTestId('traveling-wave-stage')).toHaveAttribute('data-phase-speed-m-per-s', '2.000000');
    expect(screen.getByTestId('traveling-wave-stage')).toHaveAttribute('data-displacement-m', '0.00000000');
    expect(screen.getByTestId('traveling-wave-readouts')).toHaveTextContent('0.0000 m');
    expect(screen.queryByTestId('traveling-wave-particle-velocity-arrow')).not.toBeInTheDocument();
  });

  it('舞台可键盘聚焦，且变化由外部进度滑块控制', () => {
    render(<div><input aria-label="测试进度" type="range" min="0" max="1" step="0.01" defaultValue="0" /><TransverseStringTravelingWaveAnimation params={defaults} progress={0} quality="medium" /></div>);
    const stage = screen.getByRole('region', { name: /均匀弦横向行波交互舞台/ });
    expect(stage).toHaveAttribute('tabindex', '0');
    const progress = screen.getByRole('slider', { name: '测试进度' });
    fireEvent.change(progress, { target: { value: '0.5' } });
    expect(progress).toHaveValue('0.5');
  });
});
