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

  it('展示带整数部分的因数及其重组结果', () => {
    render(<DecimalIntegerMultiplicationAnimation {...props} params={{ wholePart: 1, tenths: 3, hundredths: 8, multiplier: 4 }} />);
    expect(screen.getByRole('img', { name: /1\.38 × 4 = 5\.52.*5 个整单位和 52 个百分之一/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-whole-units')).toHaveAttribute('data-count', '5');
    expect(screen.getByTestId('decimal-integer-whole-units')).toHaveAttribute('data-shown', '5');
    expect(screen.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '52');
  });

  it('十分位模式隐藏百分位值并渲染 1.3=1.30 与 5.20', () => {
    render(<DecimalIntegerMultiplicationAnimation {...props} params={{ precisionMode: 1, wholePart: 1, tenths: 3, hundredths: 8, multiplier: 4 }} />);
    expect(screen.getByRole('img', { name: /1\.30 × 4 = 5\.20/ })).toBeInTheDocument();
    expect(screen.getByText(/1\.3 = 1\.30/)).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-multiplication-calculation')).toHaveTextContent('520/100 = 5.20');
    expect(screen.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '20');
  });

  it('十分位模式最大例 9.9×9=89.10 保留百分位零', () => {
    render(<DecimalIntegerMultiplicationAnimation {...props} params={{ precisionMode: 1, wholePart: 9, tenths: 9, hundredths: 9, multiplier: 9 }} />);
    expect(screen.getByRole('img', { name: /9\.90 × 9 = 89\.10.*89 个整单位和 10 个百分之一/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-precision-note')).toHaveTextContent('9.9 = 9.90');
    expect(screen.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '10');
    expect(screen.getByTestId('decimal-integer-multiplication-calculation')).toHaveTextContent('8910/100 = 89.10');
  });

  it('最大例 9.99×9=89.91 以精确摘要表示 89 个整单位而不溢出画布', () => {
    render(<DecimalIntegerMultiplicationAnimation {...props} params={{ wholePart: 9, tenths: 9, hundredths: 9, multiplier: 9 }} />);
    expect(screen.getByRole('img', { name: /9\.99 × 9 = 89\.91.*89 个整单位和 91 个百分之一/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-whole-units')).toHaveAttribute('data-count', '89');
    expect(screen.getByTestId('decimal-integer-whole-units')).toHaveAttribute('data-shown', '8');
    expect(screen.getByTestId('decimal-integer-whole-unit-overflow')).toHaveTextContent('共 89 个整单位（示出 8 个，另有 81 个）');
    expect(screen.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '91');
    expect(screen.getByTestId('decimal-integer-multiplication-calculation')).toHaveTextContent('8991/100 = 89.91');
  });

  it('零乘数不会伪造重复组', () => {
    render(<DecimalIntegerMultiplicationAnimation {...props} params={{ wholePart: 9, tenths: 9, hundredths: 9, multiplier: 0 }} />);
    expect(screen.getByText('乘数为 0，没有重复组，积为 0.00。')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '0');
    expect(screen.queryByTestId('decimal-integer-whole-units')).not.toBeInTheDocument();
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
