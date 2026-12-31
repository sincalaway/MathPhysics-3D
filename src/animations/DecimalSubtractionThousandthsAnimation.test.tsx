import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DecimalSubtractionThousandthsAnimation from './DecimalSubtractionThousandthsAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };
const chainedBorrowParams = {
  wholeA: 5, tenthsA: 0, hundredthsA: 0, thousandthsA: 3,
  wholeB: 2, tenthsB: 6, hundredthsB: 7, thousandthsB: 8,
};

describe('千分位小数减法专属动画', () => {
  it('默认完整演示 5.003−2.678=2.325 并呈现逐级借位', () => {
    render(<DecimalSubtractionThousandthsAnimation {...props} params={chainedBorrowParams} />);

    expect(screen.getByRole('img', { name: /5\.003 − 2\.678 = 2\.325.*个位向十分位借 1；十分位向百分位借 1；百分位向千分位借 1/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-thousandths-borrow-tenths')).toBeVisible();
    expect(screen.getByTestId('decimal-thousandths-borrow-hundredths')).toBeVisible();
    expect(screen.getByTestId('decimal-thousandths-borrow-thousandths')).toBeVisible();
    expect(screen.getByTestId('decimal-thousandths-calculation')).toHaveTextContent('3+10−8=5 个千分之一');
    expect(screen.getByTestId('decimal-thousandths-calculation')).toHaveTextContent('0−1+10−7=2 个百分之一');
    expect(screen.getByTestId('decimal-thousandths-calculation')).toHaveTextContent('0−1+10−6=3 个十分之一');
    expect(screen.getByTestId('decimal-thousandths-calculation')).toHaveTextContent('5−1−2=2 个个位');
    expect(screen.getByText('5.003 − 2.678')).toBeInTheDocument();
    expect(screen.getByText('差（固定三位）').parentElement).toHaveTextContent('2.325');
  });

  it('不足位经过零位连续借位仍使用整数千分之一精确得到 3.655', () => {
    render(<DecimalSubtractionThousandthsAnimation {...props} params={{
      wholeA: 6, tenthsA: 0, hundredthsA: 0, thousandthsA: 0,
      wholeB: 2, tenthsB: 3, hundredthsB: 4, thousandthsB: 5,
    }} />);

    expect(screen.getByText('3.655')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-thousandths-borrow-tenths')).toBeVisible();
    expect(screen.getByTestId('decimal-thousandths-borrow-hundredths')).toBeVisible();
    expect(screen.getByTestId('decimal-thousandths-borrow-thousandths')).toBeVisible();
    expect(screen.getByTestId('decimal-thousandths-pending-result')).toHaveTextContent('3.655');
  });

  it('各列够减时不显示虚构的借位标记', () => {
    render(<DecimalSubtractionThousandthsAnimation {...props} params={{
      wholeA: 6, tenthsA: 7, hundredthsA: 8, thousandthsA: 9,
      wholeB: 2, tenthsB: 3, hundredthsB: 4, thousandthsB: 5,
    }} />);

    expect(screen.getByText('4.444')).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-thousandths-borrow-tenths')).not.toBeInTheDocument();
    expect(screen.queryByTestId('decimal-thousandths-borrow-hundredths')).not.toBeInTheDocument();
    expect(screen.queryByTestId('decimal-thousandths-borrow-thousandths')).not.toBeInTheDocument();
    expect(screen.getByTestId('decimal-thousandths-calculation')).toHaveTextContent('9−5=4 个千分之一');
  });

  it('A 小于 B 时明确提示范围且不生成负差或借位动画', () => {
    render(<DecimalSubtractionThousandthsAnimation {...props} params={{
      wholeA: 2, tenthsA: 6, hundredthsA: 7, thousandthsA: 8,
      wholeB: 5, tenthsB: 0, hundredthsB: 0, thousandthsB: 3,
    }} />);

    expect(screen.getByRole('img', { name: /A=2\.678 小于 B=5\.003；本演示只计算非负差/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-thousandths-input-warning')).toHaveTextContent('需要 A≥B');
    expect(screen.queryByTestId('decimal-thousandths-borrow-thousandths')).not.toBeInTheDocument();
    expect(screen.getByText('差（固定三位）').parentElement).toHaveTextContent('—');
  });

  it('随播放进度依次显现千分位、百分位和十分位借位', () => {
    const { rerender } = render(<DecimalSubtractionThousandthsAnimation {...props} params={chainedBorrowParams} progress={0.5} />);
    expect(screen.getByTestId('decimal-thousandths-borrow-thousandths')).toBeVisible();
    expect(screen.queryByTestId('decimal-thousandths-borrow-hundredths')).not.toBeInTheDocument();
    expect(screen.getByTestId('decimal-thousandths-column-thousandths')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('decimal-thousandths-pending-result')).toHaveTextContent('□.□□5');

    rerender(<DecimalSubtractionThousandthsAnimation {...props} params={chainedBorrowParams} progress={0.6} />);
    expect(screen.getByTestId('decimal-thousandths-borrow-hundredths')).toBeVisible();
    expect(screen.queryByTestId('decimal-thousandths-borrow-tenths')).not.toBeInTheDocument();
    expect(screen.getByTestId('decimal-thousandths-column-hundredths')).toHaveAttribute('data-active', 'true');

    rerender(<DecimalSubtractionThousandthsAnimation {...props} params={chainedBorrowParams} progress={0.75} />);
    expect(screen.getByTestId('decimal-thousandths-borrow-tenths')).toBeVisible();
    expect(screen.getByTestId('decimal-thousandths-column-tenths')).toHaveAttribute('data-active', 'true');

    rerender(<DecimalSubtractionThousandthsAnimation {...props} params={chainedBorrowParams} progress={1} />);
    expect(screen.getByTestId('decimal-thousandths-readout-result')).toHaveTextContent('2.325');
    expect(screen.getByTestId('decimal-thousandths-pending-result')).toHaveTextContent('2.325');
  });
});
