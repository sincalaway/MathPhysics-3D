import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorCongruentTriangleCorrespondenceAnimation from './JuniorCongruentTriangleCorrespondenceAnimation';

const baseProps = { params: {}, quality: 'medium' as const };

describe('JuniorCongruentTriangleCorrespondenceAnimation', () => {
  it('按全等记号顺序说明顶点对应，并提供可访问图示', () => {
    render(<JuniorCongruentTriangleCorrespondenceAnimation {...baseProps} progress={0} />);
    const stage = screen.getByTestId('junior-congruent-triangle-correspondence-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('A↔D、B↔E、C↔F'));
    expect(screen.getByTestId('junior-congruent-triangle-correspondence-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('junior-congruent-triangle-correspondence-readout')).toHaveTextContent('AB↔DE、BC↔EF、AC↔DF');
  });

  it.each([
    [0.3, '第 2 步', 'AB↔DE、BC↔EF、AC↔DF'],
    [0.55, '第 3 步', '∠A↔∠D、∠B↔∠E、∠C↔∠F'],
  ])('逐步高亮对应元素并保留 %s 的完整映射', (progress, stepText, pairText) => {
    render(<JuniorCongruentTriangleCorrespondenceAnimation {...baseProps} progress={progress} />);
    expect(screen.getByTestId('junior-congruent-triangle-correspondence-step')).toHaveTextContent(stepText);
    expect(screen.getByTestId('junior-congruent-triangle-correspondence-readout')).toHaveTextContent(pairText);
  });

  it('最后一步以叠合说明对应边长与角度相等，不展开判定定理', () => {
    render(<JuniorCongruentTriangleCorrespondenceAnimation {...baseProps} progress={1} />);
    expect(screen.getByTestId('junior-congruent-triangle-correspondence-overlay')).toBeInTheDocument();
    expect(screen.getByTestId('junior-congruent-triangle-correspondence-step')).toHaveTextContent('对应边长相等，对应角度相等');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('第 4 步'));
  });
});
