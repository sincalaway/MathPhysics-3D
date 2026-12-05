import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SquarePyramidParallelSectionAnimation from './SquarePyramidParallelSectionAnimation';

describe('SquarePyramidParallelSectionAnimation', () => {
  it('显示垂直高度、平行正方形截面边长和面积', () => {
    render(<SquarePyramidParallelSectionAnimation params={{ side: 6, height: 4 }} progress={0.25} quality="low" />);
    expect(screen.getByTestId('section-z')).toHaveTextContent('1.00');
    expect(screen.getByTestId('section-side')).toHaveTextContent('4.50');
    expect(screen.getByTestId('section-area')).toHaveTextContent('20.25');
    expect(screen.getByRole('region', { name: /平行底面正方形截面/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /z 是距底面垂直高度/ })).toBeInTheDocument();
  });
  it.each([[0, '36.00', true], [1, '0.00', false]])('端点 p=%s 的面积为 %s', (progress, area, hasSection) => {
    render(<SquarePyramidParallelSectionAnimation params={{ side: 6, height: 4 }} progress={progress} quality="low" />);
    expect(screen.getByTestId('section-area')).toHaveTextContent(area);
    if (hasSection) expect(screen.getByTestId('parallel-square-section')).toBeInTheDocument();
    else expect(screen.queryByTestId('parallel-square-section')).not.toBeInTheDocument();
  });
});
