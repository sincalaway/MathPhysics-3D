import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DecimalDecimalMultiplicationAnimation from './DecimalDecimalMultiplicationAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('小数乘小数百分位面积格动画', () => {
  it('默认逐步显示 0.24×0.36=864/10000=0.0864', () => {
    render(<DecimalDecimalMultiplicationAnimation {...props} />);
    expect(screen.getByRole('img', { name: /0\.24 × 0\.36 = 0\.0864.*864 个万分之一小格/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '864');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '864');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-total', '10000');
    expect(screen.getByTestId('decimal-decimal-multiplication-calculation')).toHaveTextContent('24/100 × 36/100 = 864/10000 = 0.0864');
    expect(screen.getByTestId('decimal-decimal-multiplication-readout')).toHaveTextContent('0.0864');
  });

  it('混合模式明确呈现 0.6 补成 0.60 并按 60 个百分之一定位', () => {
    render(<DecimalDecimalMultiplicationAnimation {...props} params={{ precisionMode: 1, tenthsA: 6, hundredthsA: 24, hundredthsB: 36 }} />);
    expect(screen.getByRole('img', { name: /因数 A 输入 0\.6，补零为 0\.60.*因数 B 为 0\.36，积为 0\.2160/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-decimal-multiplication-padding')).toHaveTextContent('0.6 = 0.60');
    expect(screen.getByTestId('decimal-decimal-dimensions')).toHaveAttribute('data-width', '60');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '2160');
    expect(screen.getByTestId('decimal-decimal-multiplication-calculation')).toHaveTextContent('60/100 × 36/100 = 2160/10000 = 0.2160');
  });

  it('反向混合模式明确呈现 B 的原始十分位、补零百分位和四位积', () => {
    render(<DecimalDecimalMultiplicationAnimation {...props} params={{ precisionMode: 2, hundredthsA: 24, tenthsB: 3, hundredthsB: 99 }} />);
    expect(screen.getByRole('img', { name: /因数 B 输入 0\.3，补零为 0\.30，积为 0\.0720/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-decimal-multiplication-padding')).toHaveTextContent('0.3 = 0.30');
    expect(screen.getByTestId('decimal-decimal-dimensions')).toHaveAttribute('data-height', '30');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '720');
    expect(screen.getByTestId('decimal-decimal-multiplication-calculation')).toHaveTextContent('24/100 × 30/100 = 720/10000 = 0.0720');
  });

  it('双十分位模式呈现两个原始输入、两个补零百分位和 0.1800', () => {
    render(<DecimalDecimalMultiplicationAnimation {...props} params={{ precisionMode: 3, tenthsA: 6, tenthsB: 3, hundredthsA: 99, hundredthsB: 99 }} />);
    expect(screen.getByRole('img', { name: /因数 A 输入 0\.6，补零为 0\.60.*因数 B 输入 0\.3，补零为 0\.30，积为 0\.1800/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-decimal-multiplication-padding')).toHaveTextContent('0.6 = 0.60');
    expect(screen.getByTestId('decimal-decimal-multiplication-padding')).toHaveTextContent('0.3 = 0.30');
    expect(screen.getByTestId('decimal-decimal-dimensions')).toHaveAttribute('data-width', '60');
    expect(screen.getByTestId('decimal-decimal-dimensions')).toHaveAttribute('data-height', '30');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '1800');
    expect(screen.getByTestId('decimal-decimal-multiplication-calculation')).toHaveTextContent('60/100 × 30/100 = 1800/10000 = 0.1800');
  });

  it('完整单位边长覆盖全部万分格，任一零边长则交叠为零格', () => {
    const { rerender } = render(<DecimalDecimalMultiplicationAnimation {...props} params={{ hundredthsA: 100, hundredthsB: 100 }} />);
    expect(screen.getByRole('img', { name: /1\.00 × 1\.00 = 1\.0000/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '10000');

    rerender(<DecimalDecimalMultiplicationAnimation {...props} params={{ hundredthsA: 0, hundredthsB: 90 }} />);
    expect(screen.getByRole('img', { name: /0\.00 × 0\.90 = 0\.0000/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '0');
  });

  it('保留百分位因数和四位小数积的末尾零', () => {
    render(<DecimalDecimalMultiplicationAnimation {...props} params={{ hundredthsA: 5, hundredthsB: 20 }} />);
    expect(screen.getByRole('img', { name: /0\.05 × 0\.20 = 0\.0100/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '100');
    expect(screen.getByTestId('decimal-decimal-multiplication-calculation')).toHaveTextContent('5/100 × 20/100 = 100/10000 = 0.0100');
  });

  it('按播放进度揭示因数、边长刻度、交叠格和最终面积式', () => {
    const { rerender } = render(<DecimalDecimalMultiplicationAnimation {...props} progress={0} />);
    expect(screen.getByTestId('decimal-decimal-multiplication-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '0');

    rerender(<DecimalDecimalMultiplicationAnimation {...props} progress={0.3} />);
    expect(screen.getByTestId('decimal-decimal-multiplication-stage')).toHaveTextContent('第 2 步');
    expect(screen.getByTestId('decimal-decimal-dimensions')).toHaveAttribute('data-width', '24');

    rerender(<DecimalDecimalMultiplicationAnimation {...props} progress={0.6} />);
    expect(screen.getByTestId('decimal-decimal-multiplication-stage')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '282');

    rerender(<DecimalDecimalMultiplicationAnimation {...props} progress={1} />);
    expect(screen.getByTestId('decimal-decimal-multiplication-stage')).toHaveTextContent('第 4 步');
    expect(screen.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '864');
    expect(screen.getByTestId('decimal-decimal-multiplication-calculation')).toHaveTextContent('864/10000 = 0.0864');
  });
});
