import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorNumberLineAdditionAnimation from './JuniorNumberLineAdditionAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: { a: 3, b: 2 }, progress: 0, quality: 'medium' };

describe('初中数轴与有理数加法动画', () => {
  it('正加数在端点显示 0→a→a+b，并区分当前点和最终结果点', () => {
    render(<JuniorNumberLineAdditionAnimation {...props} progress={1} />);
    expect(screen.getByRole('img', { name: /先从 0 走到 a=3，再沿 b=\+2 的方向走到 a\+b=5/ })).toBeInTheDocument();
    expect(screen.getByTestId('junior-number-line-addition-readout')).toHaveTextContent('3 +2 → 5');
    expect(screen.getByTestId('junior-number-line-addition-readout')).toHaveTextContent('5 · 向右');
    expect(screen.getByTestId('junior-number-line-addition-status')).toHaveTextContent('两段完成');
    expect(screen.getByTestId('first-step-path')).toHaveAttribute('x1', expect.any(String));
    expect(screen.getByTestId('current-point')).toHaveAttribute('cx', screen.getByTestId('final-point').getAttribute('cx') as string);
  });

  it('进度0时第一段已完成、当前点在a，且进度只控制第二段', () => {
    render(<JuniorNumberLineAdditionAnimation {...props} progress={0} />);
    const currentPoint = screen.getByTestId('current-point');
    expect(currentPoint).toHaveAttribute('cx', screen.getByTestId('first-step-path').getAttribute('x2') as string);
    expect(screen.getByTestId('junior-number-line-addition-readout')).toHaveTextContent('3 · 向右');
    expect(screen.getByTestId('junior-number-line-addition-status')).toHaveTextContent('第一段完成：当前点到达 a；第二段尚未开始');
    expect(screen.getByRole('img')).toHaveAccessibleName(/当前点 3.*进度 0%.*只控制第二段路径/);
  });

  it('负加数反向移动并在中途保留当前点', () => {
    render(<JuniorNumberLineAdditionAnimation {...props} params={{ a: 3, b: -5 }} progress={0.75} />);
    const image = screen.getByRole('img');
    expect(image).toHaveAccessibleName(/a=3.*b=-5.*a\+b=-2.*方向向左/);
    expect(screen.getByTestId('junior-number-line-addition-readout')).toHaveTextContent('3 -5 → -2');
    expect(screen.getByTestId('junior-number-line-addition-readout')).toHaveTextContent('当前点');
    expect(screen.getByTestId('current-point')).not.toHaveAttribute('cx', screen.getByTestId('final-point').getAttribute('cx') as string);
  });

  it('零加数仍显示结果不变且不绘制有方向的零长度第二段', () => {
    render(<JuniorNumberLineAdditionAnimation {...props} params={{ a: -2, b: 0 }} progress={1} />);
    expect(screen.getByRole('img', { name: /a=-2.*b=\+?0.*a\+b=-2.*方向不移动/ })).toBeInTheDocument();
    expect(screen.getByTestId('junior-number-line-addition-readout')).toHaveTextContent('-2 0 → -2');
    expect(screen.getByTestId('junior-number-line-addition-readout')).toHaveTextContent('-2 · 不移动');
    expect(screen.getByTestId('junior-number-line-addition-status')).toHaveTextContent('到达最终结果');
    expect(screen.queryByTestId('second-step-path')).not.toBeInTheDocument();
  });

  it('第一段长度为零时不绘制零长度箭头，结果点仍与当前点重合', () => {
    render(<JuniorNumberLineAdditionAnimation {...props} params={{ a: 0, b: 2 }} progress={0.5} />);
    expect(screen.queryByTestId('first-step-path')).not.toBeInTheDocument();
    expect(screen.getByTestId('current-point')).not.toHaveAttribute('cx', screen.getByTestId('final-point').getAttribute('cx') as string);
  });

  it('进度边界会钳制，且超出范围仍在端点', () => {
    const { rerender } = render(<JuniorNumberLineAdditionAnimation {...props} progress={-0.5} />);
    expect(screen.getByTestId('junior-number-line-addition-status')).toHaveTextContent('第一段完成');
    rerender(<JuniorNumberLineAdditionAnimation {...props} progress={2} />);
    expect(screen.getByTestId('current-point')).toHaveAttribute('cx', screen.getByTestId('final-point').getAttribute('cx') as string);
    expect(screen.getByTestId('junior-number-line-addition-status')).toHaveTextContent('到达最终结果');
  });

  it('非整数有理数使用可读的半单位刻度，并说明进度只控制第二段', () => {
    render(<JuniorNumberLineAdditionAnimation {...props} params={{ a: 1.5, b: -0.5 }} progress={0.5} />);
    expect(screen.getAllByTestId('number-line-tick').length).toBeGreaterThan(4);
    expect(screen.getByText(/进度 50% 只控制第二段路径的位置，不表示真实时间/)).toBeInTheDocument();
  });

  it('大范围数轴自适应减少刻度标签，同时保持均匀刻度', () => {
    render(<JuniorNumberLineAdditionAnimation {...props} params={{ a: -10, b: 20 }} progress={0.5} />);
    const ticks = screen.getAllByTestId('number-line-tick');
    expect(ticks.length).toBeLessThanOrEqual(14);
    expect(ticks.length).toBeGreaterThan(4);
    expect(new Set(ticks.map((tick) => tick.querySelector('text')?.textContent)).size).toBe(ticks.length);
  });

  it('不使用逐帧 aria-live 或 role=status 自动播报', () => {
    render(<JuniorNumberLineAdditionAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('junior-number-line-addition-readout')).not.toHaveAttribute('aria-live');
    expect(screen.getByTestId('junior-number-line-addition-status')).not.toHaveAttribute('role');
  });
});
