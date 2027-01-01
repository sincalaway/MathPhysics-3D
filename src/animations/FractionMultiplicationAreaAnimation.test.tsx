import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FractionMultiplicationAreaAnimation } from './FractionMultiplicationAreaAnimation';

const base = { params: { numeratorA: 2, denominatorA: 3, numeratorB: 3, denominatorB: 5 }, progress: 0, quality: 'medium' as const };

describe('FractionMultiplicationAreaAnimation', () => {
  it('starts by dividing the width into equal parts for the second factor', () => {
    render(<FractionMultiplicationAreaAnimation {...base} />);
    expect(screen.getByTestId('fraction-multiplication-area-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('fraction-multiplication-area-bands')).toBeInTheDocument();
    expect(screen.getByTestId('fraction-multiplication-area-formula')).toHaveTextContent('先表示第二个因数：3/5');
    expect(screen.queryByTestId('fraction-multiplication-area-cell')).not.toBeInTheDocument();
    expect(screen.getByTestId('fraction-multiplication-area-live-status')).toHaveTextContent('第 1 步。参数合法。');
  });

  it('shows the cross-section grid and counts six of fifteen equal cells', () => {
    render(<FractionMultiplicationAreaAnimation {...base} progress={0.5} />);
    expect(screen.getByTestId('fraction-multiplication-area-stage')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId('fraction-multiplication-area-cell')).toHaveLength(15);
    expect(screen.getAllByTestId('fraction-multiplication-area-cell').filter((cell) => cell.getAttribute('data-overlap') === 'true')).toHaveLength(6);
    expect(screen.getByTestId('fraction-multiplication-area-operation')).toHaveTextContent('重叠小格 6 个 ÷ 总小格 15 个 = 6/15');
    expect(screen.getByTestId('fraction-multiplication-area-formula')).toHaveTextContent('6/15 个小格表示乘积面积');
  });

  it('multiplies numerators and denominators, then reduces the product', () => {
    render(<FractionMultiplicationAreaAnimation {...base} progress={1} />);
    expect(screen.getByTestId('fraction-multiplication-area-formula')).toHaveTextContent('2/3 × 3/5 = 6/15 = 2/5');
    expect(screen.getByTestId('fraction-multiplication-area-operation')).toHaveTextContent('6 个 ÷ 总小格 15 个 = 6/15');
    expect(screen.getByTestId('fraction-multiplication-area-readout')).toHaveTextContent('乘积最简形式2/5');
    expect(screen.getByTestId('fraction-multiplication-area-accessible-description')).toHaveTextContent('总格数 15，重叠格数 6');
    expect(screen.getByTestId('fraction-multiplication-area-accessible-description')).toHaveTextContent('约分后为 2/5');
  });

  it('keeps an already simplest product and explains that no reduction is needed', () => {
    render(<FractionMultiplicationAreaAnimation {...base} params={{ numeratorA: 1, denominatorA: 2, numeratorB: 1, denominatorB: 3 }} progress={1} />);
    expect(screen.getByTestId('fraction-multiplication-area-formula')).toHaveTextContent('1/2 × 1/3 = 1/6 = 1/6');
    expect(screen.getByText('最大公因数为 1，1/6 已是最简分数')).toBeInTheDocument();
  });

  it('does not draw or report a product for a factor outside the proper-fraction range', () => {
    render(<FractionMultiplicationAreaAnimation {...base} params={{ numeratorA: 3, denominatorA: 3, numeratorB: 3, denominatorB: 5 }} progress={1} />);
    expect(screen.getByTestId('fraction-multiplication-area-error')).toHaveTextContent('1≤a<b≤12');
    expect(screen.getByTestId('fraction-multiplication-area-stage')).toHaveTextContent('参数无效');
    expect(screen.queryByTestId('fraction-multiplication-area-cell')).not.toBeInTheDocument();
    expect(screen.getByTestId('fraction-multiplication-area-formula')).toHaveTextContent('结果暂不显示');
    expect(screen.getByTestId('fraction-multiplication-area-live-status')).toHaveTextContent('参数不合法');
  });
});
