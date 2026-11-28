import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DecimalAdditionAnimation from './DecimalAdditionAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('小数加法逐列进位动画', () => {
  it('默认以 0.68+0.57 展示百分位和十分位连续进位', () => {
    render(<DecimalAdditionAnimation {...props} />);
    expect(screen.getByRole('img', { name: /0\.68 \+ 0\.57 = 1\.25/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-carry-hundredths')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('decimal-carry-tenths')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('逐步结果：1.25');
    expect(screen.getByTestId('decimal-column-ones')).toHaveAttribute('data-active', 'false');
    expect(screen.getByTestId('decimal-column-tenths')).toHaveAttribute('data-active', 'false');
    expect(screen.getByTestId('decimal-column-hundredths')).toHaveAttribute('data-active', 'false');
  });

  it('进度先显示百分位结果和进位，再显示十分位及向个位进位', () => {
    const { rerender } = render(<DecimalAdditionAnimation {...props} progress={0.49} />);
    expect(screen.getByTestId('decimal-column-hundredths')).toHaveAttribute('data-active', 'true');
    expect(screen.queryByTestId('decimal-carry-hundredths')).not.toBeInTheDocument();

    rerender(<DecimalAdditionAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('decimal-carry-hundredths')).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-carry-tenths')).not.toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('□.□5');

    rerender(<DecimalAdditionAnimation {...props} progress={0.82} />);
    expect(screen.getByTestId('decimal-column-ones')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('decimal-carry-tenths')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('逐步结果：1.25');
  });

  it('无进位时仍能得到 0.37，并且不显示虚假的进位标记', () => {
    render(<DecimalAdditionAnimation {...props} params={{ tenthsA: 2, hundredthsA: 3, tenthsB: 1, hundredthsB: 4 }} />);
    expect(screen.getByRole('img', { name: /0\.23 \+ 0\.14 = 0\.37.*百分位不进位，十分位不进位/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('逐步结果：0.37');
    expect(screen.queryByTestId('decimal-carry-hundredths')).not.toBeInTheDocument();
    expect(screen.queryByTestId('decimal-carry-tenths')).not.toBeInTheDocument();
  });

  it('保留 0.80 的末尾零，并按参数范围处理最大和为 1.98', () => {
    const { rerender } = render(<DecimalAdditionAnimation {...props} params={{ tenthsA: 4, hundredthsA: 2, tenthsB: 3, hundredthsB: 8 }} />);
    expect(screen.getByRole('img', { name: /0\.42 \+ 0\.38 = 0\.80/ })).toBeInTheDocument();
    expect(screen.getByText('0.80')).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-carry-tenths')).not.toBeInTheDocument();

    rerender(<DecimalAdditionAnimation {...props} params={{ tenthsA: 9, hundredthsA: 9, tenthsB: 9, hundredthsB: 9 }} />);
    expect(screen.getByRole('img', { name: /0\.99 \+ 0\.99 = 1\.98/ })).toBeInTheDocument();
    expect(screen.getByText('1.98')).toBeInTheDocument();
  });

  it('零值与进度边界保持有效显示', () => {
    render(<DecimalAdditionAnimation {...props} params={{ tenthsA: 0, hundredthsA: 0, tenthsB: 0, hundredthsB: 0 }} progress={-1} />);
    expect(screen.getByRole('img', { name: /0\.00 \+ 0\.00 = 0\.00.*第一步：把小数点上下对齐/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-column-hundredths')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('逐步结果：□.□□');
  });
});
