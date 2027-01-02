import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryAngleClassificationAnimation from './PrimaryAngleClassificationAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: { angleDeg: 60 }, progress: 0, quality: 'medium' };

describe('PrimaryAngleClassificationAnimation', () => {
  it('用 90°基准逐步揭示角度，并标出四类互斥范围', () => {
    const { rerender } = render(<PrimaryAngleClassificationAnimation {...props} />);
    expect(screen.getByTestId('primary-angle-classification-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-angle-classification-category')).toHaveTextContent('锐角');
    expect(screen.getAllByTestId('primary-angle-classification-card')).toHaveLength(4);
    expect(screen.queryByTestId('primary-angle-classification-reference-ray')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: /角 AOB 为 60°，分类为锐角/ })).toBeInTheDocument();

    rerender(<PrimaryAngleClassificationAnimation {...props} progress={0.26} />);
    expect(screen.getByTestId('primary-angle-classification-step')).toHaveTextContent('第 2 步');
    expect(screen.getByTestId('primary-angle-classification-reference-ray')).toBeInTheDocument();
    rerender(<PrimaryAngleClassificationAnimation {...props} progress={0.51} />);
    expect(screen.getByTestId('primary-angle-classification-step')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('primary-angle-classification-value')).toHaveTextContent('60°');
    rerender(<PrimaryAngleClassificationAnimation {...props} progress={0.76} />);
    expect(screen.getByTestId('primary-angle-classification-step')).toHaveTextContent('第 4 步');
    expect(screen.getByTestId('primary-angle-classification-note')).toHaveTextContent('0°是零角');
  });

  it('在 89°/90°/91°与 179°/180°边界两侧更新分类', () => {
    const { rerender } = render(<PrimaryAngleClassificationAnimation {...props} progress={1} />);
    for (const [angle, kind, label] of [
      [89, 'acute', '锐角'],
      [90, 'right', '直角'],
      [91, 'obtuse', '钝角'],
      [179, 'obtuse', '钝角'],
      [180, 'straight', '平角'],
    ] as const) {
      rerender(<PrimaryAngleClassificationAnimation {...props} params={{ angleDeg: angle }} progress={1} />);
      expect(screen.getByTestId('primary-angle-classification-angle')).toHaveTextContent(`${angle}°`);
      expect(screen.getByTestId('primary-angle-classification-category')).toHaveTextContent(label);
      expect(screen.getByTestId('primary-angle-classification-ray')).toHaveAttribute('data-kind', kind);
      expect(screen.getByTestId('primary-angle-classification-ray')).toHaveAttribute('data-angle', String(angle));
    }
  });

  it('把超出范围的参数和非法进度夹回安全状态', () => {
    render(<PrimaryAngleClassificationAnimation {...props} params={{ angleDeg: 0 }} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-angle-classification-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-angle-classification-angle')).toHaveTextContent('60°');
    expect(screen.getByTestId('primary-angle-classification-category')).toHaveTextContent('锐角');
  });
});
