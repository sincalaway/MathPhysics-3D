import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DecimalAdditionAnimation from './DecimalAdditionAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('小数加法逐列进位动画', () => {
  it('默认以 6.68+5.57 展示从百分位连续进到十位', () => {
    render(<DecimalAdditionAnimation {...props} />);
    expect(screen.getByRole('img', { name: /6\.68 \+ 5\.57 = 12\.25/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-carry-hundredths')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('decimal-carry-tenths')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('decimal-carry-ones')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('逐步结果：12.25');
    for (const column of ['tens', 'ones', 'tenths', 'hundredths']) {
      expect(screen.getByTestId(`decimal-column-${column}`)).toHaveAttribute('data-active', 'false');
    }
  });

  it('混合精度时将 A 显示为十分位、对齐百分位补 0，并继续正确进位', () => {
    render(<DecimalAdditionAnimation {...props} params={{ precisionMode: 1, wholeA: 6, tenthsA: 6, hundredthsA: 8, wholeB: 5, tenthsB: 5, hundredthsB: 7 }} />);
    expect(screen.getByRole('img', { name: /6\.6 \+ 5\.57 = 12\.17.*百分位缺位，补 0 后计算/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-padded-zero')).toHaveTextContent('0');
    expect(screen.getByText('补 0')).toBeInTheDocument();
    expect(screen.getByText('12.17')).toBeInTheDocument();
    expect(screen.getByText('演示范围：A 为 1.0–9.9，B 为 1.00–9.99，和为 2.00–19.89')).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-carry-hundredths')).not.toBeInTheDocument();
    expect(screen.getByTestId('decimal-carry-tenths')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('decimal-carry-ones')).toHaveAttribute('data-visible', 'true');
  });

  it('反向混合精度时将 B 显示为十分位、给百分位补 0，并继续正确进位', () => {
    render(<DecimalAdditionAnimation {...props} params={{ precisionMode: 2, wholeA: 6, tenthsA: 6, hundredthsA: 8, wholeB: 5, tenthsB: 5, hundredthsB: 7 }} />);
    expect(screen.getByRole('img', { name: /6\.68 \+ 5\.5 = 12\.18.*加数 B 的百分位缺位，补 0 后计算/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-padded-zero')).toHaveTextContent('0');
    expect(screen.getByText('补 0')).toBeInTheDocument();
    expect(screen.getByText('12.18')).toBeInTheDocument();
    expect(screen.getByText('演示范围：A 为 1.00–9.99，B 为 1.0–9.9，和为 2.00–19.89')).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-carry-hundredths')).not.toBeInTheDocument();
    expect(screen.getByTestId('decimal-carry-tenths')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('decimal-carry-ones')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByText(/加数 B 只到十分位.*5\.5 = 5\.50/)).toBeInTheDocument();
  });

  it('模式 3 将 A、B 都显示为十分位，两个百分位均补 0 且保留两位小数结果', () => {
    render(<DecimalAdditionAnimation {...props} params={{ precisionMode: 3, wholeA: 6, tenthsA: 6, hundredthsA: 9, wholeB: 5, tenthsB: 5, hundredthsB: 8 }} />);
    expect(screen.getByRole('img', { name: /6\.6 \+ 5\.5 = 12\.10.*加数 A、B 的百分位缺位，补 0 后计算/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-padded-zero')).toHaveTextContent('0');
    expect(screen.getByTestId('decimal-addition-padded-zero-b')).toHaveTextContent('0');
    expect(screen.getAllByText('补 0')).toHaveLength(2);
    expect(screen.getByText('12.10')).toBeInTheDocument();
    expect(screen.getByText(/双十分位模式：加数 A、B 都只到十分位/)).toBeInTheDocument();
  });

  it('按百分位、十分位、个位、十位的顺序逐步揭示数字与进位', () => {
    const { rerender } = render(<DecimalAdditionAnimation {...props} progress={0.49} />);
    expect(screen.getByTestId('decimal-column-hundredths')).toHaveAttribute('data-active', 'true');
    expect(screen.queryByTestId('decimal-carry-hundredths')).not.toBeInTheDocument();

    rerender(<DecimalAdditionAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('decimal-carry-hundredths')).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-carry-tenths')).not.toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('□□.□5');

    rerender(<DecimalAdditionAnimation {...props} progress={0.65} />);
    expect(screen.getByTestId('decimal-column-ones')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('decimal-carry-tenths')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('□□.25');

    rerender(<DecimalAdditionAnimation {...props} progress={0.78} />);
    expect(screen.getByTestId('decimal-column-tens')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('decimal-carry-ones')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('□2.25');

    rerender(<DecimalAdditionAnimation {...props} progress={0.88} />);
    expect(screen.getByTestId('decimal-column-tens')).toHaveAttribute('data-active', 'false');
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('12.25');
  });

  it('沒有進位時仍按位值正確計算，且不顯示虛假的進位標記', () => {
    render(<DecimalAdditionAnimation {...props} params={{ wholeA: 2, tenthsA: 3, hundredthsA: 1, wholeB: 4, tenthsB: 2, hundredthsB: 4 }} />);
    expect(screen.getByRole('img', { name: /2\.31 \+ 4\.24 = 6\.55.*百分位不进位，十分位不进位，个位不进位/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('逐步结果：6.55');
    expect(screen.queryByTestId('decimal-carry-hundredths')).not.toBeInTheDocument();
    expect(screen.queryByTestId('decimal-carry-tenths')).not.toBeInTheDocument();
    expect(screen.queryByTestId('decimal-carry-ones')).not.toBeInTheDocument();
  });

  it('保留末尾零，并正确显示最大和 19.98', () => {
    const { rerender } = render(<DecimalAdditionAnimation {...props} params={{ wholeA: 2, tenthsA: 4, hundredthsA: 2, wholeB: 3, tenthsB: 3, hundredthsB: 8 }} />);
    expect(screen.getByRole('img', { name: /2\.42 \+ 3\.38 = 5\.80/ })).toBeInTheDocument();
    expect(screen.getByText('5.80')).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-carry-ones')).not.toBeInTheDocument();

    rerender(<DecimalAdditionAnimation {...props} params={{ wholeA: 9, tenthsA: 9, hundredthsA: 9, wholeB: 9, tenthsB: 9, hundredthsB: 9 }} />);
    expect(screen.getByRole('img', { name: /9\.99 \+ 9\.99 = 19\.98/ })).toBeInTheDocument();
    expect(screen.getByText('19.98')).toBeInTheDocument();
  });

  it('零小数位与进度边界保持有效显示，整数部分仍非零', () => {
    render(<DecimalAdditionAnimation {...props} params={{ wholeA: 1, tenthsA: 0, hundredthsA: 0, wholeB: 1, tenthsB: 0, hundredthsB: 0 }} progress={-1} />);
    expect(screen.getByRole('img', { name: /1\.00 \+ 1\.00 = 2\.00.*第一步：把小数点上下对齐/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-column-hundredths')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('decimal-addition-pending-result')).toHaveTextContent('逐步结果：□□.□□');
  });
});
