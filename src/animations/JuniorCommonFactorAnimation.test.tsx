import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorCommonFactorAnimation from './JuniorCommonFactorAnimation';

const props = { params: { a: 6, b: 9 }, progress: 1, quality: 'medium' as const };

describe('初中提取公因式专属动画', () => {
  it('默认展示 6x+9x²=3x(2+3x) 并含乘回验证', () => {
    render(<JuniorCommonFactorAnimation {...props} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/最大公约数为 3.*变量最低指数为 1.*x¹=x.*公因式是 3x.*6x=3x×2.*9x²=3x×3x.*所有实数 x（包括 x=0）/));
    expect(screen.getByTestId('junior-common-factor-readout')).toHaveTextContent('3x(2 + 3x)');
    expect(screen.getByTestId('junior-common-factor-readout')).toHaveTextContent('6x + 9x²');
    expect(screen.getByRole('img')).not.toHaveAttribute('aria-label', expect.stringContaining('6x÷3x'));
  });

  it('按识别、提出、展开验证三阶段显示，不宣称时间', () => {
    const { rerender } = render(<JuniorCommonFactorAnimation {...props} progress={0} />);
    expect(screen.getByTestId('junior-common-factor-progress')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('junior-common-factor-status')).toHaveTextContent('识别');
    rerender(<JuniorCommonFactorAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('junior-common-factor-progress')).toHaveTextContent('第 2 步');
    expect(screen.getByTestId('junior-common-factor-status')).toHaveTextContent('提出公因式');
    rerender(<JuniorCommonFactorAnimation {...props} progress={1} />);
    expect(screen.getByTestId('junior-common-factor-progress')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('junior-common-factor-status')).toHaveTextContent('乘回');
    expect(screen.getByTestId('junior-common-factor-status')).toHaveTextContent('不表示真实时间');
  });

  it('把控件输入规范为 1 至 12 的正整数', () => {
    render(<JuniorCommonFactorAnimation {...props} params={{ a: 12.7, b: -3 }} />);
    expect(screen.getByTestId('common-factor-input')).toHaveTextContent('12x + x²');
  });
});
