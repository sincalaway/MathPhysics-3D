import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DopplerEffectAnimation } from './DopplerEffectAnimation';

const defaultParams = {
  soundSpeedMPerS: 343,
  sourceFrequencyHz: 440,
  sourceVelocityMPerS: 30,
  observerVelocityMPerS: -10,
};

function renderAnimation(progress = 0, params = defaultParams) {
  return render(<DopplerEffectAnimation params={params} progress={progress} quality="medium" />);
}

describe('多普勒效应专属交互动画', () => {
  it('以当前参数展示压缩波峰、符号方向及可访问的计算读数', () => {
    renderAnimation();
    const stage = screen.getByTestId('senior-doppler-effect-2d');
    expect(Number(stage.getAttribute('data-forward-wavelength-m'))).toBeCloseTo(0.7113636363636364, 12);
    expect(Number(stage.getAttribute('data-observed-frequency-hz'))).toBeCloseTo(496.23003194888177, 10);
    expect(stage).toHaveAttribute('data-source-velocity-m-per-s', '30');
    expect(stage).toHaveAttribute('data-observer-velocity-m-per-s', '-10');
    expect(screen.getByTestId('doppler-source-motion')).toHaveAttribute('data-direction', 'right');
    expect(screen.getByTestId('doppler-observer-motion')).toHaveAttribute('data-direction', 'left');
    expect(screen.getByRole('region', { name: /多普勒效应示意图，可横向滚动查看/ })).toBeVisible();
    expect(screen.getByRole('img', { name: /接收频率 496\.23 赫兹/ })).toBeVisible();
    expect(screen.getByTestId('doppler-readouts')).toHaveTextContent('0.711 m');
    expect(screen.getByTestId('doppler-readouts')).toHaveTextContent('496.23 Hz');
    expect(screen.getByTestId('doppler-explanation')).toHaveTextContent('静止声源的参考波长');
    expect(screen.getAllByTestId('doppler-wavefront')).toHaveLength(2);
  });

  it('讲解进度逐步揭示波列与计算链，不被解释成物理时间', () => {
    const { rerender } = renderAnimation(0.25);
    const stage = screen.getByTestId('senior-doppler-effect-2d');
    expect(stage).toHaveAttribute('data-step', '1');
    expect(screen.getByTestId('doppler-explanation')).toHaveTextContent('声源速度改变前方波峰间距');
    expect(screen.getAllByTestId('doppler-wavefront')).toHaveLength(4);

    rerender(<DopplerEffectAnimation params={defaultParams} progress={0.5} quality="medium" />);
    expect(stage).toHaveAttribute('data-step', '2');
    expect(screen.getByTestId('doppler-explanation')).toHaveTextContent('相对遇波速度');
    expect(screen.getAllByTestId('doppler-wavefront')).toHaveLength(6);

    rerender(<DopplerEffectAnimation params={defaultParams} progress={1} quality="medium" />);
    expect(stage).toHaveAttribute('data-step', '3');
    expect(screen.getByTestId('doppler-explanation')).toHaveTextContent('fₒ=(v−vₒ)/λ₊');
    expect(screen.getAllByTestId('doppler-wavefront')).toHaveLength(8);
    expect(screen.getByText(/不代表物理时间/)).toBeVisible();
  });

  it('声源反向远离时前方波长增大，观察者静止则遇波频率降低', () => {
    renderAnimation(0.75, { ...defaultParams, sourceVelocityMPerS: -30, observerVelocityMPerS: 0 });
    const stage = screen.getByTestId('senior-doppler-effect-2d');
    expect(Number(stage.getAttribute('data-wavefront-spacing-ratio'))).toBeCloseTo(1.0874635568513119, 12);
    expect(Number(stage.getAttribute('data-observed-frequency-hz'))).toBeCloseTo(404.6112600536193, 10);
    expect(screen.getByTestId('doppler-source-motion')).toHaveAttribute('data-direction', 'left');
    expect(screen.getByTestId('doppler-observer-motion')).toHaveAttribute('data-direction', 'stationary');
    expect(screen.getByTestId('doppler-readouts')).toHaveTextContent('404.61 Hz');
  });
});
