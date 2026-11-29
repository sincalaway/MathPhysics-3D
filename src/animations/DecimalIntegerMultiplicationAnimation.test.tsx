import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DecimalIntegerMultiplicationAnimation from './DecimalIntegerMultiplicationAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('小数乘整数位值动画', () => {
  it('默认逐组显示 0.24×3=0.72 与 72 个百分之一', () => {
    render(<DecimalIntegerMultiplicationAnimation {...props} />);
    expect(screen.getByRole('img', { name: /0\.24 × 3 = 0\.72.*72 个百分之一/ })).toBeInTheDocument();
    expect(screen.getAllByTestId('decimal-integer-repeated-group')).toHaveLength(3);
    expect(screen.getByTestId('decimal-integer-multiplication-calculation')).toHaveTextContent('72/100 = 0.72');
    expect(screen.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '72');
    expect(screen.getByTestId('decimal-integer-multiplication-readout')).toHaveTextContent('72');
  });

  it('乘积超过 1 时展示整单位和余下百分之一', () => {
    render(<DecimalIntegerMultiplicationAnimation {...props} params={{ tenths: 3, hundredths: 8, multiplier: 4 }} />);
    expect(screen.getByRole('img', { name: /0\.38 × 4 = 1\.52/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-whole-units')).toHaveAttribute('data-count', '1');
    expect(screen.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '52');
    expect(screen.getByText(/1 个整单位 \+ 52 个百分之一/)).toBeInTheDocument();
  });

  it('最大演示参数对应 8.91，零乘数不会伪造重复组', () => {
    const { rerender } = render(<DecimalIntegerMultiplicationAnimation {...props} params={{ tenths: 9, hundredths: 9, multiplier: 9 }} />);
    expect(screen.getByRole('img', { name: /0\.99 × 9 = 8\.91/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-whole-units')).toHaveAttribute('data-count', '8');
    expect(screen.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '91');

    rerender(<DecimalIntegerMultiplicationAnimation {...props} params={{ tenths: 9, hundredths: 9, multiplier: 0 }} />);
    expect(screen.getByText('乘数为 0，没有重复组，积为 0.00。')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '0');
  });

  it('播放进度分步揭示因数分组、整数乘法和结果小数点位置', () => {
    const { rerender } = render(<DecimalIntegerMultiplicationAnimation {...props} progress={0} />);
    expect(screen.getByTestId('decimal-integer-multiplication-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '0');

    rerender(<DecimalIntegerMultiplicationAnimation {...props} progress={0.6} />);
    expect(screen.getByTestId('decimal-integer-multiplication-stage')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('decimal-integer-multiplication-calculation')).toHaveTextContent('24 × 3 = 72 个百分之一');

    rerender(<DecimalIntegerMultiplicationAnimation {...props} progress={1} />);
    expect(screen.getByTestId('decimal-integer-multiplication-stage')).toHaveTextContent('第 4 步');
    expect(screen.getByTestId('decimal-integer-multiplication-calculation')).toHaveTextContent('72/100 = 0.72');
  });
});
