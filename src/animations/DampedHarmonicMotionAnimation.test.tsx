import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DampedHarmonicMotionAnimation from './DampedHarmonicMotionAnimation';

const renderAnimation = (dampingCoefficientNsPerM: number, amplitudeM = 0.05, progress = 0.4) => render(<DampedHarmonicMotionAnimation params={{ amplitudeM, massKg: 1, springConstantNPerM: 40, dampingCoefficientNsPerM }} progress={progress} quality="medium" />);

describe('阻尼简谐运动动画', () => {
  it.each([[0, '无阻尼退化'], [4, '欠阻尼'], [12.649110640673518, '临界阻尼'], [20, '过阻尼']] as const)('显示状态 %s', (c, label) => {
    renderAnimation(c);
    expect(screen.getByTestId('damped-harmonic-readouts')).toHaveTextContent(label);
  });
  it('默认释放时显示最大正位移与零速度，并显示临界阻尼值', () => {
    renderAnimation(4, 0.05, 0);
    const readouts = screen.getByTestId('damped-harmonic-readouts');
    expect(readouts).toHaveTextContent('0%');
    expect(readouts).toHaveTextContent('0.050 m · 向右');
    expect(screen.getByText('v=0')).toBeInTheDocument();
    expect(readouts).toHaveTextContent('12.649 N·s/m');
  });
  it('非法进度夹到边界，零振幅明确显示静止', () => {
    const { rerender } = renderAnimation(4, 0.05, Number.NaN);
    expect(screen.getByTestId('damped-harmonic-readouts')).toHaveTextContent('0%');
    rerender(<DampedHarmonicMotionAnimation params={{ amplitudeM: 0, massKg: 1, springConstantNPerM: 40, dampingCoefficientNsPerM: 4 }} progress={1.2} quality="medium" />);
    expect(screen.getByTestId('damped-harmonic-readouts')).toHaveTextContent('100%');
    expect(screen.getByTestId('damped-harmonic-readouts')).toHaveTextContent('0.000 m · 0');
    expect(screen.getByRole('img', { name: /线性阻尼弹簧质点运动/ })).toBeInTheDocument();
  });
});
