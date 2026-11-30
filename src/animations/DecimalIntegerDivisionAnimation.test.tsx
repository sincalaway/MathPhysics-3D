import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DecimalIntegerDivisionAnimation from './DecimalIntegerDivisionAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('小数除以整数百分位竖式动画', () => {
  it('默认 6.48÷3 展示精确的 2.16 和对齐竖式', () => {
    render(<DecimalIntegerDivisionAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /6\.48 ÷ 3 等于 2\.16.*648 ÷ 3 = 216 个百分之一/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-division-operation')).toHaveTextContent('6.48 ÷ 3 = 2.16');
    expect(screen.getByTestId('decimal-integer-division-long-quotient')).toHaveTextContent('2.16');
    expect(screen.getByTestId('decimal-integer-division-long-dividend')).toHaveTextContent('6.48');
    expect(screen.getByTestId('decimal-integer-division-remainder-step')).toHaveTextContent('648 ÷ 3 = 216 个百分之一');
    expect(screen.getByTestId('decimal-integer-division-rounding-step')).toHaveTextContent('按百分之一定位小数点：2.16');
    expect(screen.getByTestId('decimal-integer-division-readout')).toHaveTextContent('2.16');
  });

  it('十分位被除数在竖式中补成百分位零', () => {
    render(<DecimalIntegerDivisionAnimation {...baseProps} params={{ precisionMode: 1, dividendTenths: 64, divisor: 2 }} />);
    expect(screen.getByRole('img', { name: /6\.4 ÷ 2 等于 3\.20.*十分位被除数 6\.4 补写为 6\.40.*640 ÷ 2 = 320 个百分之一/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-division-operation')).toHaveTextContent('6.4 ÷ 2 = 3.20');
    expect(screen.getByTestId('decimal-integer-division-long-dividend')).toHaveTextContent('6.40');
    expect(screen.getByTestId('decimal-integer-division-hundredths-step')).toHaveTextContent('补零对齐：6.4 = 6.40');
  });

  it('随进度依次呈现百分之一份数、整数余数、补零取位与最终读数', () => {
    const { rerender } = render(<DecimalIntegerDivisionAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('decimal-integer-division-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('decimal-integer-division-long-quotient')).toHaveTextContent('□.□□');

    rerender(<DecimalIntegerDivisionAnimation {...baseProps} progress={0.3} />);
    expect(screen.getByTestId('decimal-integer-division-stage')).toHaveTextContent('第 2 步');
    expect(screen.getByTestId('decimal-integer-division-remainder-step')).toHaveTextContent('648 ÷ 3 = 216 个百分之一');

    rerender(<DecimalIntegerDivisionAnimation {...baseProps} params={{ dividendHundredths: 399, divisor: 8 }} progress={0.55} />);
    expect(screen.getByTestId('decimal-integer-division-stage')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('decimal-integer-division-third-digit')).toHaveTextContent('余数 7 补 0：70 ÷ 8，第三位小数是 8，后面仍有余数。');

    rerender(<DecimalIntegerDivisionAnimation {...baseProps} params={{ dividendHundredths: 399, divisor: 8 }} progress={1} />);
    expect(screen.getByTestId('decimal-integer-division-stage')).toHaveTextContent('第 4 步');
    expect(screen.getByTestId('decimal-integer-division-operation')).toHaveTextContent('3.99 ÷ 8 ≈ 0.50');
    expect(screen.getByTestId('decimal-integer-division-rounding-step')).toHaveTextContent('第三位是 8，百分位进 1，约为 0.50');
  });

  it('不整除的正小商以约等号显示，并提醒 0.00 可能是舍入值', () => {
    render(<DecimalIntegerDivisionAnimation {...baseProps} params={{ dividendHundredths: 1, divisor: 9 }} />);
    expect(screen.getByRole('img', { name: /0\.01 ÷ 9 约等于 0\.00/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-division-readout')).toHaveTextContent('≈0.00');
    expect(screen.getByText(/原商仍可能大于零/)).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-division-rounding-step')).toHaveTextContent('第三位是 1，百分位不进位，约为 0.00');
  });

  it('零被除数仍标为精确的零商，而非近似值', () => {
    render(<DecimalIntegerDivisionAnimation {...baseProps} params={{ dividendHundredths: 0, divisor: 7 }} />);
    expect(screen.getByRole('img', { name: /0\.00 ÷ 7 等于 0\.00/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-integer-division-readout')).toHaveTextContent('0.00');
    expect(screen.getByTestId('decimal-integer-division-readout')).not.toHaveTextContent('≈');
  });
});
