import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SimpleHarmonicMotionAnimation from './SimpleHarmonicMotionAnimation';

const base = { params: { amplitudeM: 0.05, massKg: 1, springConstantNPerM: 40 }, quality: 'medium' as const };
const arrowDirection = (testId: string) => {
  const arrow = screen.getByTestId(testId);
  return Math.sign(Number(arrow.getAttribute('x2')) - Number(arrow.getAttribute('x1')));
};

describe('简谐运动动画', () => {
  it('默认相位显示最大正位移释放与零速度', () => {
    render(<SimpleHarmonicMotionAnimation {...base} progress={0} />);
    expect(screen.getByTestId('simple-harmonic-readouts')).toHaveTextContent('0%');
    expect(screen.getByText('v=0')).toBeInTheDocument();
    expect(screen.getByTestId('simple-harmonic-readouts')).toHaveTextContent('0.000 s / T=0.993 s');
    expect(arrowDirection('shm-acceleration-arrow')).toBe(-1);
  });
  it('四个关键相位的读数、方向及秒数彼此一致', () => {
    const { rerender } = render(<SimpleHarmonicMotionAnimation {...base} progress={0.25} />);
    const readouts = screen.getByTestId('simple-harmonic-readouts');
    expect(readouts).toHaveTextContent('平衡位置，向左');
    expect(readouts).toHaveTextContent('0.248 s / T=0.993 s');
    expect(arrowDirection('shm-velocity-arrow')).toBe(-1);
    expect(screen.getByText('a=0')).toBeInTheDocument();

    rerender(<SimpleHarmonicMotionAnimation {...base} progress={0.5} />);
    expect(readouts).toHaveTextContent('最大负位移');
    expect(screen.getByText('v=0')).toBeInTheDocument();
    expect(arrowDirection('shm-acceleration-arrow')).toBe(1);

    rerender(<SimpleHarmonicMotionAnimation {...base} progress={0.75} />);
    expect(readouts).toHaveTextContent('平衡位置，向右');
    expect(arrowDirection('shm-velocity-arrow')).toBe(1);
    expect(screen.getByText('a=0')).toBeInTheDocument();

    rerender(<SimpleHarmonicMotionAnimation {...base} progress={1} />);
    expect(readouts).toHaveTextContent('100%');
    expect(readouts).toHaveTextContent('最大正位移');
  });
  it('识别播放经过关键相位时的邻近相位，并对非法进度统一夹取', () => {
    const { rerender } = render(<SimpleHarmonicMotionAnimation {...base} progress={0.248} />);
    const readouts = screen.getByTestId('simple-harmonic-readouts');
    expect(readouts).toHaveTextContent('接近平衡位置，向左');
    rerender(<SimpleHarmonicMotionAnimation {...base} progress={Number.NaN} />);
    expect(readouts).toHaveTextContent('0% · 最大正位移');
    expect(screen.getByRole('img', { name: /进度 0%/ })).toBeInTheDocument();
    rerender(<SimpleHarmonicMotionAnimation {...base} progress={1.2} />);
    expect(readouts).toHaveTextContent('100% · 最大正位移');
  });
  it('参数改变时同步更新角频率和周期', () => {
    render(<SimpleHarmonicMotionAnimation params={{ amplitudeM: 0.1, massKg: 2, springConstantNPerM: 20 }} progress={0} quality="medium" />);
    const readouts = screen.getByTestId('simple-harmonic-readouts');
    expect(readouts).toHaveTextContent('3.162 rad/s');
    expect(readouts).toHaveTextContent('1.987 s');
  });
});
