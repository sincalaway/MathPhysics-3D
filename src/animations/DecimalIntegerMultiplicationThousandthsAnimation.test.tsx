import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DecimalIntegerMultiplicationThousandthsAnimation from './DecimalIntegerMultiplicationThousandthsAnimation';

const base = { params: {}, progress: 1, quality: 'low' as const };

describe('千分位小数乘整数逐列进位动画', () => {
  it('对齐默认因数并显示固定三位积', () => {
    render(<DecimalIntegerMultiplicationThousandthsAnimation {...base} />);
    expect(screen.getByRole('img', { name: /2\.037×4=8\.148/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-result')).toHaveTextContent('8.148');
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-thousandths-result')).toHaveTextContent('8');
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-hundredths-result')).toHaveTextContent('4');
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-tenths-result')).toHaveTextContent('1');
  });

  it('从千分位连续进位并正确显示十位进位', () => {
    const params = { wholePart: 1, tenths: 9, hundredths: 9, thousandths: 9, multiplier: 9 };
    const { rerender } = render(<DecimalIntegerMultiplicationThousandthsAnimation {...base} params={params} progress={0.4} />);
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-carry-hundredths')).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-integer-multiplication-thousandths-carry-tenths')).not.toBeInTheDocument();

    rerender(<DecimalIntegerMultiplicationThousandthsAnimation {...base} params={params} progress={1} />);
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-carry-hundredths')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-carry-tenths')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-carry-ones')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-carry-tens')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-result')).toHaveTextContent('17.991');
  });

  it('按播放进度逐列揭示结果并说明恢复小数点', () => {
    const { rerender } = render(<DecimalIntegerMultiplicationThousandthsAnimation {...base} progress={0} />);
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-stage')).toHaveTextContent('写成整数个千分之一');
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-result')).toHaveTextContent('□.□□□');

    rerender(<DecimalIntegerMultiplicationThousandthsAnimation {...base} progress={0.99} />);
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-stage')).toHaveTextContent('2.037×4=8.148');
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-result')).toHaveTextContent('8.148');
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-calculation')).toHaveTextContent('8148/1000 = 8.148');
  });

  it('零乘数保持结果三位小数', () => {
    render(<DecimalIntegerMultiplicationThousandthsAnimation {...base} params={{ multiplier: 0 }} />);
    expect(screen.getByRole('img', { name: /2\.037×0=0\.000/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-multiplication-thousandths-result')).toHaveTextContent('0.000');
  });
});
