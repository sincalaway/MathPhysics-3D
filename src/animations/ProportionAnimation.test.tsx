import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ProportionAnimation from './ProportionAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('比例基本性质与解比例动画', () => {
  it('默认依次呈现外项积、内项积及解 x=10', () => {
    render(<ProportionAnimation {...props} />);
    expect(screen.getByRole('img', { name: /解比例 3:5=6:x.*交叉相乘得到 3×x=5×6=30.*x=30÷3=10/ })).toBeInTheDocument();
    expect(screen.getByTestId('proportion-stage')).toHaveTextContent('第 5 步');
    expect(screen.getByTestId('proportion-term-guides')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('proportion-cross-product')).toHaveTextContent('3 × x = 5 × 6');
    expect(screen.getByTestId('proportion-step-substitute')).toHaveTextContent('3 × x = 30');
    expect(screen.getByTestId('proportion-solution')).toHaveTextContent('x = 10');
  });

  it('按进度逐步显示比例、项的位置、交叉乘积和解', () => {
    const { rerender } = render(<ProportionAnimation {...props} progress={0} />);
    expect(screen.getByTestId('proportion-step-identify')).toHaveTextContent('3:5 = 6:x');
    expect(screen.getByTestId('proportion-term-guides')).toHaveAttribute('data-visible', 'false');
    expect(screen.getByTestId('proportion-cross-product')).toHaveAttribute('data-visible', 'false');
    expect(screen.queryByTestId('proportion-solution')).not.toBeInTheDocument();

    rerender(<ProportionAnimation {...props} progress={0.3} />);
    expect(screen.getByTestId('proportion-stage')).toHaveTextContent('找出外项和内项');
    expect(screen.getByTestId('proportion-term-guides')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('proportion-cross-product')).toHaveAttribute('data-visible', 'false');

    rerender(<ProportionAnimation {...props} progress={0.55} />);
    expect(screen.getByTestId('proportion-stage')).toHaveTextContent('外项积等于内项积');
    expect(screen.getByTestId('proportion-cross-product')).toHaveAttribute('data-visible', 'true');
    expect(screen.queryByTestId('proportion-solution')).not.toBeInTheDocument();

    rerender(<ProportionAnimation {...props} progress={0.75} />);
    expect(screen.getByTestId('proportion-stage')).toHaveTextContent('把已知数代入交叉乘积');
    expect(screen.getByTestId('proportion-step-substitute')).toHaveTextContent('3 × x = 30');
    expect(screen.queryByTestId('proportion-solution')).not.toBeInTheDocument();

    rerender(<ProportionAnimation {...props} progress={0.95} />);
    expect(screen.getByTestId('proportion-solution')).toHaveTextContent('x = 10');
  });

  it('参数变化后同步更新内外项乘积与解', () => {
    render(<ProportionAnimation {...props} params={{ a: 4, b: 7, c: 6 }} />);
    expect(screen.getByRole('img', { name: /解比例 4:7=6:x.*4×x=7×6=42.*x=42÷4=21\/2\s*=\s*10\.5/ })).toBeInTheDocument();
    expect(screen.getByTestId('proportion-solution')).toHaveTextContent('x = 21/2 = 10.5');
  });

  it('对无限小数保留精确分数并以约等号标示有限位近似值', () => {
    render(<ProportionAnimation {...props} params={{ a: 3, b: 2, c: 2 }} />);
    expect(screen.getByTestId('proportion-solution')).toHaveTextContent('x = 4/3 ≈ 1.333333');
    expect(screen.getByRole('img', { name: /x=4÷3=4\/3\s*≈\s*1\.333333/ })).toBeInTheDocument();
  });

  it('将异常参数收敛到动画允许的正整数边界', () => {
    render(<ProportionAnimation {...props} params={{ a: 0, b: 120, c: Number.NaN }} />);
    expect(screen.getByRole('img', { name: /解比例 1:99=6:x/ })).toBeInTheDocument();
    expect(screen.getByTestId('proportion-solution')).toHaveTextContent('x = 594');
  });
});
