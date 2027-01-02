import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryAngleMeasurementAnimation from './PrimaryAngleMeasurementAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: { angleDeg: 60 }, progress: 0, quality: 'medium' };

describe('PrimaryAngleMeasurementAnimation', () => {
  it('renders 1° tick marks, labels each 10°, and guides measurement in three steps', () => {
    const { rerender } = render(<PrimaryAngleMeasurementAnimation {...props} />);
    expect(screen.getByTestId('primary-angle-measurement-step')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('primary-angle-protractor-tick')).toHaveLength(181);
    expect(screen.getAllByTestId('primary-angle-protractor-label')).toHaveLength(19);
    expect(screen.getByRole('img', { name: /量角器半圆刻度，中心 O，起始射线 OA 沿 0° 基线/ })).toBeInTheDocument();
    expect(screen.queryByTestId('primary-angle-reading-guide')).not.toBeInTheDocument();

    rerender(<PrimaryAngleMeasurementAnimation {...props} progress={0.34} />);
    expect(screen.getByTestId('primary-angle-measurement-step')).toHaveTextContent('第 2 步');
    expect(screen.getByTestId('primary-angle-reading-guide')).toHaveAttribute('data-testid', 'primary-angle-reading-guide');
    expect(screen.queryByTestId('primary-angle-reading')).not.toBeInTheDocument();

    rerender(<PrimaryAngleMeasurementAnimation {...props} progress={0.67} />);
    expect(screen.getByTestId('primary-angle-measurement-step')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('primary-angle-reading')).toHaveTextContent('60°');
    expect(screen.getByTestId('primary-angle-measurement-value')).toHaveTextContent('60°');
  });

  it('updates the ray and reading for 0°, 120°, and 180° and clamps invalid input', () => {
    const { rerender } = render(<PrimaryAngleMeasurementAnimation {...props} progress={1} />);
    expect(screen.getByTestId('primary-angle-ray')).toHaveAttribute('data-angle', '60');

    rerender(<PrimaryAngleMeasurementAnimation {...props} params={{ angleDeg: 0 }} progress={1} />);
    expect(screen.getByTestId('primary-angle-reading')).toHaveTextContent('0°');
    expect(screen.getByTestId('primary-angle-ray')).toHaveAttribute('data-angle', '0');

    rerender(<PrimaryAngleMeasurementAnimation {...props} params={{ angleDeg: 120 }} progress={1} />);
    expect(screen.getByTestId('primary-angle-reading')).toHaveTextContent('120°');
    expect(screen.getByTestId('primary-angle-ray')).toHaveAttribute('data-angle', '120');

    rerender(<PrimaryAngleMeasurementAnimation {...props} params={{ angleDeg: 180 }} progress={1} />);
    expect(screen.getByTestId('primary-angle-reading')).toHaveTextContent('180°');
    expect(screen.getByTestId('primary-angle-ray')).toHaveAttribute('data-angle', '180');

    rerender(<PrimaryAngleMeasurementAnimation {...props} params={{ angleDeg: 181 }} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-angle-measurement-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-angle-ray')).toHaveAttribute('data-angle', '60');
  });
});
