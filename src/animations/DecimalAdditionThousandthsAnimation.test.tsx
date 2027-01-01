import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DecimalAdditionThousandthsAnimation from './DecimalAdditionThousandthsAnimation';

const base = { params: {}, progress: 1, quality: 'low' as const };

describe('千分位小数加法逐列进位动画', () => {
  it('对齐默认加数并显示固定三位和', () => {
    render(<DecimalAdditionThousandthsAnimation {...base} />);
    expect(screen.getByRole('img', { name: /5\.997 \+ 2\.006 = 8\.003/ })).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-thousandths-readout-result')).toHaveTextContent('8.003');
    expect(screen.getByTestId('decimal-addition-thousandths-column-thousandths-result')).toHaveTextContent('3');
    expect(screen.getByTestId('decimal-addition-thousandths-column-hundredths-result')).toHaveTextContent('0');
    expect(screen.getByTestId('decimal-addition-thousandths-column-tenths-result')).toHaveTextContent('0');
    expect(screen.getByTestId('decimal-addition-thousandths-column-ones-result')).toHaveTextContent('8');
    expect(screen.queryByTestId('decimal-addition-thousandths-carry-tens')).not.toBeInTheDocument();
  });

  it('从千分位连续进到十位，并逐阶段显示进位', () => {
    const params = {
      wholeA: 1, tenthsA: 9, hundredthsA: 9, thousandthsA: 9,
      wholeB: 8, tenthsB: 0, hundredthsB: 0, thousandthsB: 1,
    };
    const { rerender } = render(<DecimalAdditionThousandthsAnimation {...base} params={params} progress={0.4} />);
    expect(screen.getByTestId('decimal-addition-thousandths-carry-hundredths')).toBeInTheDocument();
    expect(screen.queryByTestId('decimal-addition-thousandths-carry-tenths')).not.toBeInTheDocument();

    rerender(<DecimalAdditionThousandthsAnimation {...base} params={params} progress={1} />);
    expect(screen.getByTestId('decimal-addition-thousandths-carry-hundredths')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-thousandths-carry-tenths')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-thousandths-carry-ones')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-thousandths-carry-tens')).toBeInTheDocument();
    expect(screen.getByTestId('decimal-addition-thousandths-readout-result')).toHaveTextContent('10.000');
    expect(screen.getByRole('img', { name: /1\.999 \+ 8\.001 = 10\.000/ })).toBeInTheDocument();
  });

  it('进度从对齐步骤推进到逐列计算并更新结果', () => {
    const { rerender } = render(<DecimalAdditionThousandthsAnimation {...base} progress={0} />);
    expect(screen.getByTestId('decimal-addition-thousandths-stage')).toHaveTextContent('小数点上下对齐');
    expect(screen.getByTestId('decimal-addition-thousandths-readout-result')).toHaveTextContent('□□.□□□');

    rerender(<DecimalAdditionThousandthsAnimation {...base} params={{
      wholeA: 6, tenthsA: 9, hundredthsA: 9, thousandthsA: 5,
      wholeB: 1, tenthsB: 0, hundredthsB: 0, thousandthsB: 5,
    }} progress={1} />);
    expect(screen.getByTestId('decimal-addition-thousandths-readout-result')).toHaveTextContent('8.000');
    expect(screen.getByTestId('decimal-addition-thousandths-stage')).toHaveTextContent('6.995 + 1.005 = 8.000');
  });
});
