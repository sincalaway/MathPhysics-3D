import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LinearFunctionAnimation from './LinearFunctionAnimation';
import LinearEquationAnimation from './LinearEquationAnimation';
import PythagoreanProofAnimation from './PythagoreanProofAnimation';
import QuadraticFunctionAnimation from './QuadraticFunctionAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0.9, quality: 'medium' };

describe('阶段三初中数学专属动画', () => {
  it('二次函数显示顶点、对称轴、判别式和零点', () => {
    render(<QuadraticFunctionAnimation {...props} params={{ a: 1, b: -2, c: -3 }} />);
    expect(screen.getByRole('img', { name: /二次函数.*图窗 x 从 -5 到 5、y 从 -5 到 5.*y轴截距 \(0, -3\).*两个实数零点/ })).toBeInTheDocument();
    expect(screen.getByText(/图窗 x ∈ \[-5, 5\]，y ∈ \[-5, 5\]；y轴截距 \(0, -3\).*顶点 \(1, -4\).*对称轴 x = 1/)).toBeInTheDocument();
    expect(screen.getByText(/Δ 16.*两个实数零点 x = -1，3.*当前对称点对/)).toBeInTheDocument();
  });

  it('a=0 时在动画中明确标注一次函数退化', () => {
    render(<QuadraticFunctionAnimation {...props} params={{ a: 0, b: 2, c: -6 }} />);
    expect(screen.getByText('a = 0，退化为一次函数')).toBeInTheDocument();
    expect(screen.getByText(/Δ 不适用（已退化）/)).toBeInTheDocument();
    expect(screen.getByText(/一个实数零点 x = 3/)).toBeInTheDocument();
    expect(screen.getByText(/a = 0，不绘制二次函数对称点/)).toBeInTheDocument();
  });

  it('常值零函数明确显示所有实数都是零点，并说明对称轴不适用', () => {
    render(<QuadraticFunctionAnimation {...props} params={{ a: 0, b: 0, c: 0 }} />);
    expect(screen.getByText(/二次函数对称轴不适用/)).toBeInTheDocument();
    expect(screen.getByText(/所有实数都是零点/)).toBeInTheDocument();
  });

  it('顶点或零点超出图窗时明确提示而不伪造图内位置', () => {
    render(<QuadraticFunctionAnimation {...props} params={{ a: 1, b: 0, c: -100 }} />);
    expect(screen.getByText(/图窗 x ∈ \[-5, 5\]，y ∈ \[-5, 5\].*y轴截距 \(0, -100\) 超出图窗/)).toBeInTheDocument();
    expect(screen.getByText(/顶点 \(0, -100\) 超出图窗/)).toBeInTheDocument();
  });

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
