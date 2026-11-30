import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DecimalSubtractionAnimation from './DecimalSubtractionAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };
const chainedBorrowParams = { wholeA: 5, tenthsA: 1, hundredthsA: 3, wholeB: 2, tenthsB: 8, hundredthsB: 7 };

describe('小数减法竖式动画', () => {
  it('显示从个位连续借位到百分位的步骤与两位小数答案', () => {
    render(<DecimalSubtractionAnimation {...props} params={chainedBorrowParams} />);
    expect(screen.getByRole('img', { name: /5\.13 − 2\.87 = 2\.26；结果：5\.13 − 2\.87 = 2\.26；百分位向十分位借一换成十个百分之一；十分位向个位借一换成十个十分之一/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-borrow-hundredths')).toBeVisible();
    expect(screen.getByTestId('decimal-borrow-tenths')).toBeVisible();
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('3+10−7=6 个百分之一');
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('1+10−1−8=2 个十分之一');
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('5−1−2=2 个个位');
    expect(screen.getByText('5.13 − 2.87')).toBeInTheDocument();
    expect(screen.getByText('2.26')).toBeInTheDocument();
  });

  it('混合精度显示 A 的补零并保留连续借位动画', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ precisionMode: 1, wholeA: 5, tenthsA: 1, hundredthsA: 9, wholeB: 2, tenthsB: 8, hundredthsB: 7 }} />);
    expect(screen.getByRole('img', { name: /5\.1 − 2\.87 = 2\.23；结果：5\.1 − 2\.87 = 2\.23/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-subtraction-padded-zero')).toHaveTextContent('0');
    expect(screen.getByText('补 0')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-borrow-hundredths')).toBeVisible();
    expect(screen.getByTestId('decimal-borrow-tenths')).toBeVisible();
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('0+10−7=3 个百分之一');
    expect(screen.getByText('2.23')).toBeInTheDocument();
  });

  it('不需要借位时按列相减并实时输出', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ wholeA: 6, tenthsA: 8, hundredthsA: 8, wholeB: 2, tenthsB: 2, hundredthsB: 4 }} />);
    expect(screen.getByRole('img', { name: /6\.88 − 2\.24 = 4\.64.*百分位不借位；十分位不借位/ })).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-borrow-hundredths')).not.toBeInTheDocument();
    expect(screen.queryByTestId('decimal-borrow-tenths')).not.toBeInTheDocument();
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('8−4=4 个百分之一');
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('8−2=6 个十分之一');
    expect(screen.getByText('4.64')).toBeInTheDocument();
  });

  it('被减数小于减数时给出边界提示而不伪造负差', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ wholeA: 1, tenthsA: 1, hundredthsA: 2, wholeB: 1, tenthsB: 1, hundredthsB: 3 }} />);
    expect(screen.getByRole('img', { name: /1\.12 小于 1\.13；本演示只计算被减数不小于减数/ })).toBeInTheDocument();
    expect(screen.getByText('差（保留两位）').parentElement).toHaveTextContent('—');
    expect(screen.getByText(/请先调节参数，使 A ≥ B/)).toBeInTheDocument();
  });

  it('混合精度下 A 小于 B 时提示边界且不显示负差', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ precisionMode: 1, wholeA: 1, tenthsA: 1, hundredthsA: 9, wholeB: 2, tenthsB: 8, hundredthsB: 7 }} />);
    expect(screen.getByRole('img', { name: /1\.1 小于 2\.87；本演示只计算被减数不小于减数/ })).toBeInTheDocument();
    expect(screen.getByText('差（保留两位）').parentElement).toHaveTextContent('—');
    expect(screen.queryByText('-1.77')).not.toBeInTheDocument();
    expect(screen.getByText(/请先调节参数，使 A ≥ B/)).toBeInTheDocument();
  });

  it('模式 2 忽略 B 的百分位并显示补零，且只在十分位借位', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ precisionMode: 2, wholeA: 5, tenthsA: 1, hundredthsA: 3, wholeB: 2, tenthsB: 8, hundredthsB: 9 }} />);
    expect(screen.getByRole('img', { name: /5\.13 − 2\.8 = 2\.33；结果：5\.13 − 2\.8 = 2\.33/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-subtraction-padded-zero-b')).toHaveTextContent('0');
    expect(screen.getByText('补 0')).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-borrow-hundredths')).not.toBeInTheDocument();
    expect(screen.getByTestId('decimal-borrow-tenths')).toBeVisible();
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('3−0=3 个百分之一');
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('1+10−8=3 个十分之一');
    expect(screen.getByText('2.33')).toBeInTheDocument();
  });

  it('模式 2 使用归零后的 B 百分位进行 A≥B 校验', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ precisionMode: 2, wholeA: 1, tenthsA: 2, hundredthsA: 0, wholeB: 1, tenthsB: 1, hundredthsB: 9 }} />);
    expect(screen.getByRole('img', { name: /1\.20 − 1\.1 = 0\.10；结果：1\.20 − 1\.1 = 0\.10/ })).toBeInTheDocument();
    expect(screen.getByText('0.10')).toBeInTheDocument();
  });

  it('模式 2 在归一化后 A 小于 B 时阻止负差', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ precisionMode: 2, wholeA: 1, tenthsA: 0, hundredthsA: 0, wholeB: 1, tenthsB: 1, hundredthsB: 9 }} />);
    expect(screen.getByRole('img', { name: /1\.00 小于 1\.1；本演示只计算被减数不小于减数/ })).toBeInTheDocument();
    expect(screen.getByText('差（保留两位）').parentElement).toHaveTextContent('—');
    expect(screen.queryByText('-0.10')).not.toBeInTheDocument();
  });

  it('模式 3 把 A、B 的百分位都归零，保留百分位结果并逐一标示补零', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ precisionMode: 3, wholeA: 5, tenthsA: 1, hundredthsA: 9, wholeB: 2, tenthsB: 8, hundredthsB: 7 }} />);
    expect(screen.getByRole('img', { name: /5\.1 − 2\.8 = 2\.30；结果：5\.1 − 2\.8 = 2\.30.*A 和 B 都只到十分位，两个百分位均补零/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-subtraction-padded-zero')).toHaveTextContent('0');
    expect(screen.getByTestId('decimal-subtraction-padded-zero-b')).toHaveTextContent('0');
    expect(screen.getAllByText('补 0')).toHaveLength(2);
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('0−0=0 个百分之一');
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('1+10−8=3 个十分之一');
    expect(screen.getByText('2.30')).toBeInTheDocument();
    expect(screen.getByText(/双十分位模式：A 和 B 都只到十分位/)).toBeInTheDocument();
  });

  it('模式 3 使用归零后的两个百分位执行 A≥B 边界检查', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ precisionMode: 3, wholeA: 1, tenthsA: 0, hundredthsA: 9, wholeB: 1, tenthsB: 1, hundredthsB: 0 }} />);
    expect(screen.getByRole('img', { name: /1\.0 小于 1\.1；本演示只计算被减数不小于减数/ })).toBeInTheDocument();
    expect(screen.getByText('差（保留两位）').parentElement).toHaveTextContent('—');
    expect(screen.queryByText('-0.10')).not.toBeInTheDocument();
    expect(screen.getByText(/请先调节参数，使 A ≥ B/)).toBeInTheDocument();
  });

  it('按进度先后显示百分位与十分位借位', () => {
    const { rerender } = render(<DecimalSubtractionAnimation {...props} params={chainedBorrowParams} progress={0.5} />);
    expect(screen.getByTestId('decimal-borrow-hundredths')).toBeVisible();
    expect(screen.queryByTestId('decimal-borrow-tenths')).not.toBeInTheDocument();
    expect(screen.getByTestId('decimal-subtraction-column-hundredths')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('decimal-subtraction-pending-result')).toHaveTextContent('□.□□');
    rerender(<DecimalSubtractionAnimation {...props} params={chainedBorrowParams} progress={0.75} />);
    expect(screen.getByTestId('decimal-borrow-tenths')).toBeVisible();
    expect(screen.getByTestId('decimal-subtraction-column-tenths')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('decimal-subtraction-pending-result')).toHaveTextContent('□.□6');
    rerender(<DecimalSubtractionAnimation {...props} params={chainedBorrowParams} progress={1} />);
    expect(screen.getByTestId('decimal-subtraction-column-ones')).toHaveAttribute('data-active', 'false');
    expect(screen.getByTestId('decimal-subtraction-pending-result')).toHaveTextContent('2.26');
  });
});
