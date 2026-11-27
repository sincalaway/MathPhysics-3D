import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LinearFunctionAnimation from './LinearFunctionAnimation';
import LinearEquationAnimation from './LinearEquationAnimation';
import PythagoreanProofAnimation from './PythagoreanProofAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0.9, quality: 'medium' };

describe('阶段三初中数学专属动画', () => {
  it('一次函数图像标出 k=0 时的常值函数退化情形', () => {
    render(<LinearFunctionAnimation {...props} params={{ slope: 0, intercept: 1 }} />);
    expect(screen.getByText(/k = 0 时图像退化为常值函数/)).toBeInTheDocument();
  });

  it('方程动画逐步按等式性质求解并显示代回检验', () => {
    render(<LinearEquationAnimation {...props} params={{ coefficient: 2, addend: 3, rightSide: 11 }} />);
    expect(screen.getByRole('img', { name: /方程 2x 加 3 等于 11；得到解并代回检验；得到 x 等于 4/ })).toBeInTheDocument();
    expect(screen.getByText('x = 4')).toBeInTheDocument();
    expect(screen.getAllByText('2 × 4 + 3 = 11')).toHaveLength(2);
  });

  it('勾股面积拼图按参数计算直角边平方和与斜边', () => {
    render(<PythagoreanProofAnimation {...props} params={{ legA: 3, legB: 4 }} />);
    expect(screen.getByRole('img', { name: /直角边 3 厘米和 4 厘米，斜边 5 厘米；勾股定理 9 \+ 16 = 25/ })).toBeInTheDocument();
    expect(screen.getByText('a² = 9 cm²')).toBeInTheDocument();
    expect(screen.getByText('b² = 16 cm²')).toBeInTheDocument();
    expect(screen.getByText('c² = a² + b² = 25 cm²')).toBeInTheDocument();
  });

  it('勾股动画按时间进度展示面积分解步骤', () => {
    render(<PythagoreanProofAnimation {...props} progress={0.6} params={{ legA: 3, legB: 4 }} />);
    expect(screen.getByText('(3 + 4)² = 4 · (3 × 4 ÷ 2) + 5²')).toBeInTheDocument();
    expect(screen.getByText('49 = 24 + 25')).toBeInTheDocument();
  });
});
