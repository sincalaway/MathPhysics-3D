import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DecimalDecimalMultiplicationAnimation from './DecimalDecimalMultiplicationAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('小数乘小数面积格动画', () => {
  it('默认逐格显示 0.4×0.6=24/100=0.24', () => {
    render(<DecimalDecimalMultiplicationAnimation {...props} />);
    expect(screen.getByRole('img', { name: /0\.4 × 0\.6 = 0\.24.*24 个百分之一小格/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '24');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '24');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-total', '100');
    expect(screen.getByTestId('decimal-decimal-multiplication-calculation')).toHaveTextContent('4/10 × 6/10 = 24/100 = 0.24');
    expect(screen.getByTestId('decimal-decimal-multiplication-readout')).toHaveTextContent('0.24');
  });

  it('完整单位边长覆盖全部百分格，任一零边长则交叠为零格', () => {
    const { rerender } = render(<DecimalDecimalMultiplicationAnimation {...props} params={{ tenthsA: 10, tenthsB: 10 }} />);
    expect(screen.getByRole('img', { name: /1\.0 × 1\.0 = 1\.00/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '100');

    rerender(<DecimalDecimalMultiplicationAnimation {...props} params={{ tenthsA: 0, tenthsB: 9 }} />);
    expect(screen.getByRole('img', { name: /0\.0 × 0\.9 = 0\.00/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '0');
  });

  it('按播放进度揭示因数、边长刻度、交叠格和最终面积式', () => {
    const { rerender } = render(<DecimalDecimalMultiplicationAnimation {...props} progress={0} />);
    expect(screen.getByTestId('decimal-decimal-multiplication-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '0');

    rerender(<DecimalDecimalMultiplicationAnimation {...props} progress={0.3} />);
    expect(screen.getByTestId('decimal-decimal-multiplication-stage')).toHaveTextContent('第 2 步');
    expect(screen.getByTestId('decimal-decimal-dimensions')).toHaveAttribute('data-width', '4');

    rerender(<DecimalDecimalMultiplicationAnimation {...props} progress={0.6} />);
    expect(screen.getByTestId('decimal-decimal-multiplication-stage')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '8');

    rerender(<DecimalDecimalMultiplicationAnimation {...props} progress={1} />);
    expect(screen.getByTestId('decimal-decimal-multiplication-stage')).toHaveTextContent('第 4 步');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '24');
    expect(screen.getByTestId('decimal-decimal-multiplication-calculation')).toHaveTextContent('24/100 = 0.24');
  });
});
