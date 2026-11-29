import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorNewtonsSecondLawAnimation from './JuniorNewtonsSecondLawAnimation';

describe('初中牛顿第二定律 SVG 动画', () => {
  it('展示合外力、质量和同方向加速度的默认读数', () => {
    render(<JuniorNewtonsSecondLawAnimation params={{ massKg: 2, forceRightN: 20, forceLeftN: 10 }} progress={0} quality="medium" />);
    expect(screen.getByTestId('second-law-readout')).toHaveTextContent('+10 N');
    expect(screen.getByTestId('second-law-readout')).toHaveTextContent('2 kg');
    expect(screen.getByTestId('second-law-readout')).toHaveTextContent('+5 m/s² · 向右');
    expect(screen.getByTestId('second-law-acceleration')).toHaveAttribute('x2', '410');
    expect(screen.getByRole('img')).toHaveAccessibleName(/合外力 \+10 牛，加速度 \+5 米每二次方秒，方向向右/);
  });

  it('展示零合力、零加速度且不把物体说成必定静止', () => {
    render(<JuniorNewtonsSecondLawAnimation params={{ massKg: 5, forceRightN: 20, forceLeftN: 20 }} progress={0.75} quality="medium" />);
    expect(screen.getByTestId('second-law-readout')).toHaveTextContent('0 N');
    expect(screen.getByTestId('second-law-readout')).toHaveTextContent('0 m/s² · 无水平加速度');
    expect(screen.queryByTestId('second-law-acceleration')).not.toBeInTheDocument();
    expect(screen.getByTestId('second-law-status')).toHaveTextContent('物体不一定静止');
    expect(screen.getByTestId('second-law-step')).toHaveTextContent('讲解步骤 4/4');
  });

  it('保留向左的合力和加速度方向，并安全回退越界输入', () => {
    render(<JuniorNewtonsSecondLawAnimation params={{ massKg: 5, forceRightN: 0, forceLeftN: 50 }} progress={Number.NaN} quality="medium" />);
    expect(screen.getByTestId('second-law-readout')).toHaveTextContent('-50 N');
    expect(screen.getByTestId('second-law-readout')).toHaveTextContent('-10 m/s² · 向左');
    expect(screen.getByTestId('second-law-force-left')).toHaveAttribute('x2', '300');
    expect(screen.queryByTestId('second-law-force-right')).not.toBeInTheDocument();
    expect(screen.getByTestId('second-law-acceleration')).toHaveAttribute('x2', '310');
    expect(screen.getByTestId('second-law-step')).toHaveTextContent('讲解步骤 1/4');
  });
});
