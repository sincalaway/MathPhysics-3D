import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LatentHeatOfFusionAnimation from './LatentHeatOfFusionAnimation';

const baseProps = { params: {}, quality: 'medium' as const };

describe('LatentHeatOfFusionAnimation', () => {
  it.each([
    [0, '0%', '0 J', '未熔化'],
    [0.5, '50%', '83,500 J', '部分熔化'],
    [1, '100%', '167,000 J', '刚完成'],
  ])('shows the %s melt-fraction state', (progress, fraction, heat, stage) => {
    render(<LatentHeatOfFusionAnimation {...baseProps} progress={progress} />);
    expect(screen.getByTestId('latent-fusion-readout')).toHaveTextContent(fraction);
    expect(screen.getByTestId('latent-fusion-readout')).toHaveTextContent(heat);
    expect(screen.getByTestId('latent-fusion-step')).toHaveTextContent(stage);
  });

  it('uses the mass parameter and clamps progress', () => {
    const { rerender } = render(<LatentHeatOfFusionAnimation params={{ initialMassKg: 2 }} progress={0.5} quality="high" />);
    expect(screen.getByTestId('latent-fusion-readout')).toHaveTextContent('2.000 kg');
    expect(screen.getByTestId('latent-fusion-readout')).toHaveTextContent('334,000 J');
    rerender(<LatentHeatOfFusionAnimation params={{ initialMassKg: 2 }} progress={2} quality="high" />);
    expect(screen.getByTestId('latent-fusion-readout')).toHaveTextContent('668,000 J');
    expect(screen.getByTestId('latent-fusion-step')).toHaveTextContent('刚完成');
  });

  it('exposes accessible names and the constant-temperature boundary', () => {
    render(<LatentHeatOfFusionAnimation {...baseProps} progress={0.5} />);
    expect(screen.getByRole('img', { name: /温度恒定为 0 摄氏度/ })).toBeInTheDocument();
    expect(screen.getByTestId('latent-fusion-equation')).toHaveTextContent('Q = m_melt L_f');
    expect(screen.getByText(/不涉及混合、温升/)).toBeInTheDocument();
  });

  it('depicts zero water initially and zero ice at completion', () => {
    const { rerender } = render(<LatentHeatOfFusionAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('latent-fusion-ice')).toHaveAttribute('height', '150');
    expect(screen.getByTestId('latent-fusion-water')).toHaveAttribute('height', '0');
    expect(screen.getByText('尚无液态水')).toBeInTheDocument();
    rerender(<LatentHeatOfFusionAnimation {...baseProps} progress={0.5} />);
    expect(screen.getByTestId('latent-fusion-ice')).toHaveAttribute('height', '75');
    expect(screen.getByTestId('latent-fusion-water')).toHaveAttribute('height', '75');
    rerender(<LatentHeatOfFusionAnimation {...baseProps} progress={1} />);
    expect(screen.getByTestId('latent-fusion-ice')).toHaveAttribute('height', '0');
    expect(screen.getByTestId('latent-fusion-water')).toHaveAttribute('height', '150');
    expect(screen.getByText('冰已融尽')).toBeInTheDocument();
    rerender(<LatentHeatOfFusionAnimation {...baseProps} progress={Number.NaN} />);
    expect(screen.getByTestId('latent-fusion-water')).toHaveAttribute('height', '0');
  });
});
