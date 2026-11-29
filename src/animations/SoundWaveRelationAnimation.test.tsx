import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SoundWaveRelationAnimation from './SoundWaveRelationAnimation';

const baseProps = { params: {}, quality: 'medium' as const };

describe('SoundWaveRelationAnimation', () => {
  it('shows the default air values and the longitudinal compression-spacing relation', () => {
    render(<SoundWaveRelationAnimation {...baseProps} progress={0} />);

    const readouts = screen.getByTestId('sound-wave-readouts');
    expect(readouts).toHaveTextContent('343 m/s');
    expect(readouts).toHaveTextContent('500 Hz');
    expect(readouts).toHaveTextContent('0.686 m');
    expect(screen.getByText('v = fλ')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /空气.*声速 343 米每秒.*声源频率 500 赫兹.*波长 0\.686 米.*不是上下振动曲线/i })).toBeInTheDocument();
    expect(screen.getByTestId('sound-wave-lesson-step')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('sound-wave-compression').length).toBeGreaterThan(2);
  });

  it('recalculates the wavelength when the medium speed changes but source frequency stays fixed', () => {
    render(<SoundWaveRelationAnimation {...baseProps} params={{ soundSpeedMPerS: 1480, frequencyHz: 500 }} progress={0.5} />);

    const readouts = screen.getByTestId('sound-wave-readouts');
    expect(readouts).toHaveTextContent('1480 m/s');
    expect(readouts).toHaveTextContent('500 Hz');
    expect(readouts).toHaveTextContent('2.960 m');
    expect(screen.getByTestId('sound-wave-relation-svg')).toHaveAttribute('aria-label', expect.stringContaining('淡水'));
    expect(screen.getByTestId('sound-wave-lesson-step')).toHaveTextContent('第 3 步');
  });

  it('shows shorter spacing and more compression marks at a higher frequency in the same medium', () => {
    const { rerender } = render(<SoundWaveRelationAnimation {...baseProps} params={{ soundSpeedMPerS: 343, frequencyHz: 200 }} progress={0} />);
    const lowFrequencyMarks = screen.getAllByTestId('sound-wave-compression').length;
    expect(screen.getByTestId('sound-wave-readouts')).toHaveTextContent('1.715 m');

    rerender(<SoundWaveRelationAnimation {...baseProps} params={{ soundSpeedMPerS: 343, frequencyHz: 1000 }} progress={0} />);
    expect(screen.getByTestId('sound-wave-readouts')).toHaveTextContent('0.343 m');
    expect(screen.getAllByTestId('sound-wave-compression').length).toBeGreaterThan(lowFrequencyMarks);
  });

  it('clamps invalid progress to the first explanatory step', () => {
    render(<SoundWaveRelationAnimation {...baseProps} progress={Number.NaN} />);
    expect(screen.getByTestId('sound-wave-lesson-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('sound-wave-readouts')).toHaveTextContent('0.686 m');
  });
});
