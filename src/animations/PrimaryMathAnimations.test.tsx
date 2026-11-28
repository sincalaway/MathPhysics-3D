import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CircleAreaAnimation } from './CircleAreaAnimation';
import { CircleCircumferenceAnimation } from './CircleCircumferenceAnimation';
import { DecimalNumberLineAnimation } from './DecimalNumberLineAnimation';
import { DecimalPlaceValueAnimation } from './DecimalPlaceValueAnimation';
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

  it('数轴动画把一位小数拆为整数部分和十分位，并按进度定位', () => {
    render(<DecimalNumberLineAnimation {...props} params={{ value: 1.4 }} progress={1} />);
    expect(screen.getByRole('img', { name: '数轴范围 0 到 2；每个单位等分为 10 份；目标值 1.4；当前刻度 1.4' })).toBeInTheDocument();
    expect(screen.getByText('1 + 4/10')).toBeInTheDocument();
    expect(screen.getByText(/一小格 = 0\.1 = 1\/10/)).toBeInTheDocument();
  });

  it('百分格动画用整列和同一后续列的小格表示 0.34，并区分目标与当前读数', () => {
    render(<DecimalPlaceValueAnimation {...props} params={{ tenths: 3, hundredths: 4 }} progress={1} />);
    expect(screen.getByRole('img', { name: /百分格范围 0\.00 到 0\.99；目标值 0\.34；当前读数 0\.34/ })).toBeInTheDocument();
    expect(screen.getByText('目标读数')).toBeInTheDocument();
    expect(screen.getAllByText('0.34')).toHaveLength(2);
    expect(screen.getByText('3 个十分之一 + 4 个百分之一')).toBeInTheDocument();
    expect(screen.getAllByTestId('hundred-grid-cell')).toHaveLength(100);
    expect(screen.getAllByTestId('hundred-grid-cell').filter((cell) => cell.getAttribute('data-current-filled') === 'true')).toHaveLength(34);
    expect(screen.getByText('0.10')).toBeInTheDocument();
    expect(screen.getByText('0.90')).toBeInTheDocument();
    expect(screen.getByText('1.00')).toBeInTheDocument();
    expect(screen.queryByText('0.1.0')).not.toBeInTheDocument();
  });

  it('百分格动画覆盖零值、最大值，并按进度显示当前值', () => {
    const { rerender } = render(<DecimalPlaceValueAnimation {...props} params={{ tenths: 0, hundredths: 0 }} progress={0.5} />);
    expect(screen.getByText('当前读数').parentElement).toHaveTextContent('0.00');
    expect(screen.getAllByTestId('hundred-grid-cell').filter((cell) => cell.getAttribute('data-current-filled') === 'true')).toHaveLength(0);

    rerender(<DecimalPlaceValueAnimation {...props} params={{ tenths: 9, hundredths: 9 }} progress={0.5} />);
    expect(screen.getByText('目标读数').parentElement).toHaveTextContent('0.99');
    expect(screen.getByText('当前读数').parentElement).toHaveTextContent('0.49');
    expect(screen.getAllByTestId('hundred-grid-cell').filter((cell) => cell.getAttribute('data-current-filled') === 'true')).toHaveLength(49);
  });

  it('百分格动画在位值切换时保持整数百分格计算', () => {
    render(<DecimalPlaceValueAnimation {...props} params={{ tenths: 1, hundredths: 0 }} progress={0.5} />);
    expect(screen.getByText('当前读数').parentElement).toHaveTextContent('0.05');
    expect(screen.getByText('位值拆分').parentElement).toHaveTextContent('0 个十分之一 + 5 个百分之一');
  });

  it('圆面积动画按半径与偶数分割数更新读数，并在极限下显示 πr²', () => {
    render(<CircleAreaAnimation {...props} params={{ radius: 4, sectors: 32 }} progress={1} />);
    expect(screen.getByRole('img', { name: /圆半径 4 厘米，等分为 32 个扇形.*有限分割的顶点间高度 3\.98 厘米趋近半径 4 厘米；圆面积 πr² 约为 50\.27 平方厘米/ })).toBeInTheDocument();
    expect(screen.getByText('扇形与半径')).toBeInTheDocument();
    expect(screen.getByText('32 份 · r = 4 cm')).toBeInTheDocument();
    expect(screen.getByText('S = πr² ≈ 50.27 cm²')).toBeInTheDocument();
    expect(screen.getByText(/bₙ = 12\.\d+ → πr = 12\.57 cm；hₙ = 3\.98 → r = 4 cm/)).toBeInTheDocument();
    expect(screen.getByText(/有限扇形拼出的边缘仍呈波浪形/)).toBeInTheDocument();
    const sectors = screen.getAllByTestId('rearranged-sector');
    expect(sectors).toHaveLength(32);
    expect(sectors.every((sector) => sector.getAttribute('d')?.includes(' A '))).toBe(true);
    const topTip = Number(sectors[0].getAttribute('d')?.split(' ')[2]);
    const bottomTip = Number(sectors[1].getAttribute('d')?.split(' ')[2]);
    expect(bottomTip).toBeGreaterThan(topTip);
  });

  it('圆面积动画在扇形数最大值仍趋近半圆弧长，且按进度显示拼合步骤', () => {
    render(<CircleAreaAnimation {...props} params={{ radius: 6, sectors: 64 }} progress={0.5} />);
    expect(screen.getByRole('img', { name: /等分为 64 个扇形.*扇形正在交错排列/ })).toBeInTheDocument();
    expect(screen.getByText('第二步：扇形一正一倒交错排列')).toBeInTheDocument();
    expect(screen.getByText(/bₙ = 18\.\d+ → πr = 18\.85 cm/)).toBeInTheDocument();
  });

  it('圆周长动画把周长展开与直径比较，并明确标记理想圆和实验示意', () => {
    render(<CircleCircumferenceAnimation {...props} params={{ diameter: 8, readingError: 0 }} progress={1} />);
    expect(screen.getByRole('img', { name: /直径 8 厘米，半径 4\.00 厘米；精确圆周长 C=πd=2πr，约 25\.13 厘米/ })).toBeInTheDocument();
    expect(screen.getByText('C = πd = 2πr')).toBeInTheDocument();
    expect(screen.getByText('C = π × 8 ≈ 25.13 cm')).toBeInTheDocument();
    expect(screen.getByText(/Ĉ ÷ d ≈ 3\.14/)).toBeInTheDocument();
    expect(screen.getByText('3 个 d')).toBeInTheDocument();
    expect(screen.getByText(/按理想圆的几何关系精确计算周长/)).toBeInTheDocument();
    expect(screen.getByText(/ε 仅模拟读数误差/)).toBeInTheDocument();
  });

  it('圆周长动画随直径、模拟读数偏差和进度更新计算', () => {
    render(<CircleCircumferenceAnimation {...props} params={{ diameter: 12, readingError: -0.2 }} progress={0.5} />);
    expect(screen.getByRole('img', { name: /直径 12 厘米，半径 6\.00 厘米/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /模拟测量读数 37\.50 厘米，比值约 3\.12/ })).toBeInTheDocument();
    expect(screen.getByText('第二步：沿圆边走一整圈，周长摊成直线')).toBeInTheDocument();
    expect(screen.getByText(/ε = -0\.2 cm/)).toBeInTheDocument();
  });
});
