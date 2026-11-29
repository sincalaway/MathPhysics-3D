import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AtmosphericPressureAnimation from './AtmosphericPressureAnimation';

const baseProps = { params: {}, quality: 'medium' as const };

describe('AtmosphericPressureAnimation', () => {
  it('shows standard pressure and the Torricelli mercury-column height', () => {
    render(<AtmosphericPressureAnimation {...baseProps} progress={0} />);
    const readout = screen.getByTestId('atmospheric-pressure-readout');
    expect(readout).toHaveTextContent('101.325 kPa');
    expect(readout).toHaveTextContent('759.47 mm');
    expect(readout).toHaveTextContent('0.75947 m');
    expect(readout).toHaveTextContent('10.33 m');
    expect(screen.getByTestId('atmospheric-pressure-barometer-svg')).toHaveAttribute('aria-label', expect.stringContaining('管顶近似真空'));
    expect(screen.getByTestId('atmospheric-pressure-lesson-step')).toHaveTextContent('第 1 步');
  });

  it('shows the equivalent water column when water is selected', () => {
    render(<AtmosphericPressureAnimation {...baseProps} params={{ liquidMode: 1 }} progress={0.5} />);
    expect(screen.getByTestId('atmospheric-pressure-readout')).toHaveTextContent('当前选择：水（等效比较）柱高10.32875 m');
    expect(screen.getByTestId('atmospheric-pressure-barometer-svg')).toHaveAttribute('aria-label', expect.stringContaining('水（等效比较）柱高 10.32875 米'));
    expect(screen.getByTestId('atmospheric-pressure-lesson-step')).toHaveTextContent('第 3 步');
  });

  it('updates pressure and both liquid heights together', () => {
    render(<AtmosphericPressureAnimation {...baseProps} params={{ atmosphericPressureKPa: 100 }} progress={1} />);
    const readout = screen.getByTestId('atmospheric-pressure-readout');
    expect(readout).toHaveTextContent('100.000 kPa');
    expect(readout).toHaveTextContent('749.54 mm');
    expect(readout).toHaveTextContent('10.19 m');
    expect(screen.getByTestId('atmospheric-pressure-lesson-step')).toHaveTextContent('第 4 步');
  });

  it('falls back to default pressure and first step for non-finite progress', () => {
    render(<AtmosphericPressureAnimation {...baseProps} progress={Number.NaN} />);
    expect(screen.getByTestId('atmospheric-pressure-readout')).toHaveTextContent('101.325 kPa');
    expect(screen.getByTestId('atmospheric-pressure-lesson-step')).toHaveTextContent('第 1 步');
  });
});
