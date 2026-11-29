import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SoundIntensityLevelAnimation from './SoundIntensityLevelAnimation';

const baseProps = { params: {}, quality: 'medium' as const };

describe('SoundIntensityLevelAnimation', () => {
  it('shows the default sound intensity and intensity level with a point-source cross-section', () => {
    render(<SoundIntensityLevelAnimation {...baseProps} progress={0} />);

    const readouts = screen.getByTestId('sound-intensity-readouts');
    expect(readouts).toHaveTextContent('1.00 m');
    expect(readouts).toHaveTextContent('1.00 × 10⁻⁶ W/m²');
    expect(readouts).toHaveTextContent('60.00 dB');
    expect(screen.getByTestId('sound-intensity-level-svg')).toHaveAttribute('aria-label', expect.stringContaining('不是主观响度'));
    expect(screen.getByTestId('sound-intensity-lesson-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('sound-intensity-current-wavefront')).toHaveAttribute('r', '12');
  });

  it('recalculates intensity and decibel level when the distance changes', () => {
    render(<SoundIntensityLevelAnimation {...baseProps} params={{ referenceLevelDb: 60, distanceM: 2 }} progress={0.5} />);

    const readouts = screen.getByTestId('sound-intensity-readouts');
    expect(readouts).toHaveTextContent('2.00 m');
    expect(readouts).toHaveTextContent('2.50 × 10⁻⁷ W/m²');
    expect(readouts).toHaveTextContent('53.98 dB');
    expect(screen.getByTestId('sound-intensity-current-wavefront')).toHaveAttribute('r', '24');
    expect(screen.getByTestId('sound-intensity-lesson-step')).toHaveTextContent('第 3 步');
  });

  it('reflects a change in the reference level while preserving the distance model', () => {
    render(<SoundIntensityLevelAnimation {...baseProps} params={{ referenceLevelDb: 70, distanceM: 2 }} progress={0.75} />);
    expect(screen.getByTestId('sound-intensity-readouts')).toHaveTextContent('63.98 dB');
    expect(screen.getByTestId('sound-intensity-lesson-step')).toHaveTextContent('第 4 步');
  });

  it('clamps a non-finite progress value to the first explanatory step', () => {
    render(<SoundIntensityLevelAnimation {...baseProps} progress={Number.NaN} />);
    expect(screen.getByTestId('sound-intensity-lesson-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('sound-intensity-readouts')).toHaveTextContent('60.00 dB');
  });
});
