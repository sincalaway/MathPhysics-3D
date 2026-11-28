import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DecimalSubtractionAnimation from './DecimalSubtractionAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('小数减法竖式动画', () => {
  it('显示百分位借位、十分位调整及两位小数答案', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ tenthsA: 4, hundredthsA: 2, tenthsB: 1, hundredthsB: 8 }} />);
    expect(screen.getByRole('img', { name: /0\.42 − 0\.18 = 0\.24；结果：0\.42 − 0\.18 = 0\.24；百分位不够减/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-borrow-hundredths')).toBeVisible();
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('2+10−8=4 个百分之一');
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('4−1−1=2 个十分之一');
    expect(screen.getByText('0.42 − 0.18')).toBeInTheDocument();
    expect(screen.getByText('0.24')).toBeInTheDocument();
  });

  it('百分位够减时不显示借位，并实时更新答案', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ tenthsA: 6, hundredthsA: 8, tenthsB: 2, hundredthsB: 4 }} />);
    expect(screen.getByRole('img', { name: /0\.68 − 0\.24 = 0\.44.*百分位无需退位/ })).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-borrow-hundredths')).not.toBeInTheDocument();
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('8−4=4 个百分之一');
    expect(screen.getByTestId('decimal-subtraction-calculation')).toHaveTextContent('6−2=4 个十分之一');
    expect(screen.getByText('0.44')).toBeInTheDocument();
  });

  it('被减数小于减数时给出边界提示而不伪造结果', () => {
    render(<DecimalSubtractionAnimation {...props} params={{ tenthsA: 1, hundredthsA: 2, tenthsB: 1, hundredthsB: 3 }} />);
    expect(screen.getByRole('img', { name: /0\.12 小于 0\.13；本演示只计算被减数不小于减数/ })).toBeInTheDocument();
    expect(screen.getByText('差（保留两位）').parentElement).toHaveTextContent('—');
    expect(screen.getByText(/请先调节参数，使 A ≥ B/)).toBeInTheDocument();
  });

  it('按播放进度逐步揭示百分位和十分位结果', () => {
    const { rerender } = render(<DecimalSubtractionAnimation {...props} params={{ tenthsA: 4, hundredthsA: 2, tenthsB: 1, hundredthsB: 8 }} progress={0.5} />);
    expect(screen.getByTestId('decimal-borrow-hundredths')).toBeVisible();
    expect(screen.getByTestId('decimal-subtraction-column-hundredths')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('decimal-subtraction-pending-result')).toHaveTextContent('0.□□');
    rerender(<DecimalSubtractionAnimation {...props} params={{ tenthsA: 4, hundredthsA: 2, tenthsB: 1, hundredthsB: 8 }} progress={0.75} />);
    expect(screen.getByTestId('decimal-subtraction-column-tenths')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('decimal-subtraction-pending-result')).toHaveTextContent('0.□4');
    rerender(<DecimalSubtractionAnimation {...props} params={{ tenthsA: 4, hundredthsA: 2, tenthsB: 1, hundredthsB: 8 }} progress={1} />);
    expect(screen.getByTestId('decimal-subtraction-pending-result')).toHaveTextContent('0.24');
  });
});
