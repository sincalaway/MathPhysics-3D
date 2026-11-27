import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FractionComparisonAnimation } from './FractionComparisonAnimation';
import { RectangleMeasureAnimation } from './RectangleMeasureAnimation';
import { TriangleAreaAnimation } from './TriangleAreaAnimation';
import { ParallelogramAreaAnimation } from './ParallelogramAreaAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0.5, quality: 'medium' };

describe('阶段二小学数学动画', () => {
  it('用相同整体和相同分母比较分数，并显示计算关系', () => {
    render(<FractionComparisonAnimation {...props} params={{ numeratorA: 3, numeratorB: 5 }} />);
    expect(screen.getByRole('img', { name: '同一个整体平均分成八份，比较 3/8 和 5/8' })).toBeInTheDocument();
    expect(screen.getByText('3/8 < 5/8')).toBeInTheDocument();
  });

  it('长方形动画按单位方格数面积，并独立计算周长', () => {
    render(<RectangleMeasureAnimation {...props} params={{ length: 6, width: 4 }} />);
    expect(screen.getByRole('img', { name: /面积 24 平方厘米，周长 20 厘米/ })).toBeInTheDocument();
    expect(screen.getByText('24 cm²')).toBeInTheDocument();
    expect(screen.getByText('20 cm')).toBeInTheDocument();
  });

  it('三角形用两份全等面积推导一半关系', () => {
    render(<TriangleAreaAnimation {...props} params={{ base: 6, height: 4 }} />);
    expect(screen.getByRole('img', { name: /拼合两块全等三角形，单块面积 12 平方厘米/ })).toBeInTheDocument();
    expect(screen.getByText('(6 × 4) ÷ 2 = 12 cm²')).toBeInTheDocument();
  });

  it('平行四边形剪拼后保留相同面积，并显示对应底高', () => {
    render(<ParallelogramAreaAnimation {...props} params={{ base: 6, height: 4 }} />);
    expect(screen.getByRole('img', { name: '底边 6 厘米、对应垂直高 4 厘米的平行四边形，剪拼成长方形，面积 24 平方厘米' })).toBeInTheDocument();
    expect(screen.getByText('24 cm²')).toBeInTheDocument();
    expect(screen.getByText('对应垂直高 h')).toBeInTheDocument();
  });
});
