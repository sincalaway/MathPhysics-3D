import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ScaledPictographAnimation from './ScaledPictographAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('ScaledPictographAnimation', () => {
  it('shows four fixed categories, complete symbols, the key, and a one-step comparison', () => {
    render(<ScaledPictographAnimation {...props} />);
    const chart = screen.getByRole('img', { name: /每个完整星形代表 2 票.*香蕉 5 个完整星形，10 票.*橙子 2 个完整星形，4 票/ });
    expect(chart).toBeInTheDocument();
    expect(within(chart).getAllByTestId('scaled-pictograph-row')).toHaveLength(4);
    const symbols = within(chart).getAllByTestId('scaled-pictograph-symbol');
    expect(symbols).toHaveLength(14);
    expect(symbols.every((symbol) => symbol.getAttribute('data-revealed') === 'true')).toBe(true);
    expect(screen.getByTestId('scaled-pictograph-stage')).toHaveTextContent('第 4 步：比较分类数量');
    expect(screen.getByTestId('scaled-pictograph-readout')).toHaveTextContent('苹果6 票');
    expect(screen.getByTestId('scaled-pictograph-readout')).toHaveTextContent('香蕉10 票');
    expect(screen.getByTestId('scaled-pictograph-comparison')).toHaveTextContent('香蕉比橙子多 6 票');
  });

  it('reveals only complete symbols in sequence and recalculates every category when the key changes', () => {
    const { rerender } = render(<ScaledPictographAnimation {...props} progress={0} />);
    expect(screen.getByTestId('scaled-pictograph-stage')).toHaveTextContent('第 1 步：先读图例单位');
    expect(screen.getAllByTestId('scaled-pictograph-symbol').filter((symbol) => symbol.getAttribute('data-revealed') === 'true')).toHaveLength(0);

    rerender(<ScaledPictographAnimation {...props} progress={0.55} />);
    expect(screen.getByTestId('scaled-pictograph-stage')).toHaveTextContent('第 2 步：逐类数完整星形');
    expect(screen.getAllByTestId('scaled-pictograph-symbol').filter((symbol) => symbol.getAttribute('data-revealed') === 'true').length).toBeGreaterThan(0);
    expect(screen.getAllByTestId('scaled-pictograph-symbol')).toHaveLength(14);

    rerender(<ScaledPictographAnimation {...props} params={{ keyUnit: 5 }} progress={1} />);
    expect(screen.getByRole('img', { name: /每个完整星形代表 5 票.*香蕉 5 个完整星形，25 票/ })).toBeInTheDocument();
    expect(screen.getByTestId('scaled-pictograph-readout')).toHaveTextContent('苹果15 票');
    expect(screen.getByTestId('scaled-pictograph-comparison')).toHaveTextContent('香蕉比橙子多 15 票');
  });
});
