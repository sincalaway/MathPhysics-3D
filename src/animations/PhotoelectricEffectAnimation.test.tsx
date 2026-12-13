import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PhotoelectricEffectAnimation from './PhotoelectricEffectAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('高中物理：单色光单一金属光电效应草稿', () => {
  it('默认参数显示能量、阈值和截止电压', () => {
    render(<PhotoelectricEffectAnimation {...base} />);
    expect(screen.getByTestId('photoelectric-effect-stage')).toHaveAttribute('data-emitted', 'true');
    expect(screen.getByText('3.0996 eV')).toBeInTheDocument();
    expect(screen.getByText('504.0008 nm')).toBeInTheDocument();
    expect(screen.getByText('0.6396 V')).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAccessibleName(/发生光电发射/);
    expect(screen.getByTestId('photoelectric-electron')).toBeInTheDocument();
  });
  it('低于阈值时不绘制电子且 Kmax、Vs 均不适用', () => {
    render(<PhotoelectricEffectAnimation {...base} params={{ wavelengthNm: 800 }} />);
    expect(screen.getByTestId('photoelectric-effect-stage')).toHaveAttribute('data-emitted', 'false');
    expect(screen.queryByTestId('photoelectric-electron')).not.toBeInTheDocument();
    expect(screen.getAllByText('不适用')).toHaveLength(2);
    expect(screen.getByRole('img')).toHaveAccessibleName(/无光电子/);
  });
  it('阈波长边界显示理想临界状态而不靠四舍五入判断', () => {
    const threshold = 1239.841984 / 2.46;
    render(<PhotoelectricEffectAnimation {...base} params={{ wavelengthNm: threshold }} />);
    expect(screen.getByTestId('photoelectric-effect-stage')).toHaveAttribute('data-at-threshold', 'true');
    expect(screen.getByRole('img')).toHaveAccessibleName(/理想临界/);
    expect(screen.getByText('0 eV')).toBeInTheDocument();
  });
  it('讲解进度不暗示真实时间，未显现时不画光子或电子', () => {
    render(<PhotoelectricEffectAnimation {...base} progress={0} />);
    expect(screen.queryByTestId('photoelectric-photon')).not.toBeInTheDocument();
    expect(screen.queryByTestId('photoelectric-electron')).not.toBeInTheDocument();
    expect(screen.getByText(/进度仅控制讲解显现/)).toBeInTheDocument();
  });
});
