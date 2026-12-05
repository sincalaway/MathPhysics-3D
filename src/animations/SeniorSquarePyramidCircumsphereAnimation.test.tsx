import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorSquarePyramidCircumsphereAnimation from './SeniorSquarePyramidCircumsphereAnimation';

describe('SeniorSquarePyramidCircumsphereAnimation', () => {
  it('显示默认值、底面下方球心和真实比例对角线轴截面说明', () => {
    render(<SeniorSquarePyramidCircumsphereAnimation params={{ side: 6, height: 4 }} progress={1} quality="low" />);
    expect(screen.getByTestId('circumsphere-center')).toHaveTextContent('-0.25');
    expect(screen.getByTestId('circumsphere-center')).toHaveTextContent('底面下方');
    expect(screen.getByTestId('circumsphere-radius')).toHaveTextContent('4.25');
    expect(screen.getByTestId('circumsphere-circle')).toHaveAttribute('r', expect.stringMatching(/^\d/));
    expect(screen.getByTestId('circumsphere-section-triangle')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /底面两个角截距为 ±a\/√2/ })).toBeInTheDocument();
    expect(screen.getByText(/不是透视图/)).toBeInTheDocument();
  });
  it('正确标注临界球心，并随进度逐步展示轴截面、外接圆和半径', () => {
    render(<SeniorSquarePyramidCircumsphereAnimation params={{ side: 6, height: 6 / Math.sqrt(2) }} progress={1} quality="low" />);
    expect(screen.getByTestId('circumsphere-center')).toHaveTextContent('在底面上');
  });
  it('高于临界值时显示底面上方，并分阶段展示几何构造', () => {
    const { rerender } = render(<SeniorSquarePyramidCircumsphereAnimation params={{ side: 6, height: 10 }} progress={0} quality="low" />);
    expect(screen.getByTestId('circumsphere-center')).toHaveTextContent('底面上方');
    expect(screen.getByTestId('circumsphere-readout')).toHaveTextContent('0%');
    expect(screen.getByTestId('circumsphere-circle')).toHaveAttribute('visibility', 'hidden');
    expect(screen.getByTestId('circumsphere-section-triangle')).toHaveAttribute('visibility', 'hidden');
    rerender(<SeniorSquarePyramidCircumsphereAnimation params={{ side: 6, height: 10 }} progress={0.5} quality="low" />);
    expect(screen.getByTestId('circumsphere-readout')).toHaveTextContent('50%');
    expect(screen.getByTestId('circumsphere-section-triangle')).toHaveAttribute('visibility', 'visible');
    expect(screen.getByTestId('circumsphere-circle')).toHaveAttribute('visibility', 'hidden');
    rerender(<SeniorSquarePyramidCircumsphereAnimation params={{ side: 6, height: 10 }} progress={0.9} quality="low" />);
    expect(screen.getByTestId('circumsphere-circle')).toHaveAttribute('visibility', 'visible');
    expect(screen.getByTestId('circumsphere-radius-line')).toHaveAttribute('visibility', 'visible');
  });
});
