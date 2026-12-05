import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FairDieUnionAnimation from './FairDieUnionAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: { preset: 0 }, progress: 0, quality: 'medium' };

describe('公平六面骰事件并集与加法法则动画', () => {
  it('默认预设显示 A、B、交集、并集及互斥时的加法说明', () => {
    render(<FairDieUnionAnimation {...props} />);

    expect(screen.getByText('A = {2, 4, 6} · B = {3}')).toBeInTheDocument();
    expect(screen.getByText('A∩B = {} · A∪B = {2, 3, 4, 6}')).toBeInTheDocument();
    expect(screen.getByText(/3\/6\s*=\s*1\/2/)).toBeInTheDocument();
    expect(screen.getByText(/1\/6\s*=\s*1\/6/)).toBeInTheDocument();
    expect(screen.getByText(/只有 A、B 互斥时交集概率为 0/)).toBeInTheDocument();
    expect(document.querySelectorAll('.fair-die-union-face[data-category="a-only"]')).toHaveLength(3);
    expect(document.querySelectorAll('.fair-die-union-face[data-category="b-only"]')).toHaveLength(1);
    expect(document.querySelectorAll('.fair-die-union-face[data-category="outside"]')).toHaveLength(2);
    expect(screen.getByText(/白色边框表示当前进度结果/)).toBeInTheDocument();
    expect(document.querySelector('g[data-outcome="1"] rect')).toHaveAttribute('stroke', '#ffffff');
  });

  it('非互斥预设保留交集项并明确一般公式', () => {
    render(<FairDieUnionAnimation {...props} params={{ preset: 2 }} />);

    expect(screen.getByText('A = {2, 4, 6} · B = {4, 5, 6}')).toBeInTheDocument();
    expect(screen.getByText('A∩B = {4, 6} · A∪B = {2, 4, 5, 6}')).toBeInTheDocument();
    expect(screen.getByText(/2\/6\s*=\s*1\/3/)).toBeInTheDocument();
    expect(screen.getByText(/当前事件不互斥，必须减去交集/)).toBeInTheDocument();
    expect(document.querySelectorAll('.fair-die-union-face[data-category="intersection"]')).toHaveLength(2);
    expect(screen.getByRole('img', { name: /A 与 B 不互斥，不能省略交集项/ })).toBeInTheDocument();
  });

  it('空事件预设安全显示零计数和空集', () => {
    render(<FairDieUnionAnimation {...props} params={{ preset: 3 }} />);

    expect(screen.getByText('A = {} · B = {1}')).toBeInTheDocument();
    expect(screen.getByText('A∩B = {} · A∪B = {1}')).toBeInTheDocument();
    expect(screen.getAllByText(/0\/6\s*=\s*0\/1/)).toHaveLength(2);
    expect(document.querySelectorAll('.fair-die-union-face[data-category="b-only"]')).toHaveLength(1);
    expect(document.querySelectorAll('.fair-die-union-face[data-category="outside"]')).toHaveLength(5);
    expect(screen.getByRole('img', { name: /A=\{\}，B=\{1\}/ })).toBeInTheDocument();
  });

  it('异常预设和进度按约定安全处理并保留无障碍区域', () => {
    render(<FairDieUnionAnimation {...props} params={{ preset: Number.NaN }} progress={Number.POSITIVE_INFINITY} />);

    expect(screen.getByRole('region', { name: /可横向滚动查看/ })).toHaveAttribute('data-preset', '0');
    expect(screen.getByRole('img', { name: /当前进度正在核查结果 1/ })).toBeInTheDocument();
    expect(screen.getByRole('region')).toHaveAttribute('tabindex', '0');
    expect(screen.getByText(/按结果个数除以 6 只适用于公平骰的等可能模型/)).toBeInTheDocument();
  });
});
