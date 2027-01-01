import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ImproperFractionMixedNumberAnimation } from './ImproperFractionMixedNumberAnimation';

const base = {
  params: { direction: 0, numerator: 8, denominator: 5, whole: 1, remainder: 3 },
  progress: 0,
  quality: 'medium' as const,
};

describe('ImproperFractionMixedNumberAnimation', () => {
  it('shows the grouping stage before the remainder and final formula', () => {
    const { rerender } = render(<ImproperFractionMixedNumberAnimation {...base} progress={0} />);
    expect(screen.getByTestId('improper-fraction-mixed-number-stage')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('improper-fraction-mixed-number-whole-group')).toHaveLength(1);
    expect(screen.getByTestId('improper-fraction-mixed-number-formula')).toHaveTextContent('先按分母成组');

    rerender(<ImproperFractionMixedNumberAnimation {...base} progress={0.5} />);
    expect(screen.getByTestId('improper-fraction-mixed-number-stage')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId('improper-fraction-mixed-number-remainder-piece')).toHaveLength(3);
    expect(screen.getByTestId('improper-fraction-mixed-number-formula')).toHaveTextContent('先按分母成组');

    rerender(<ImproperFractionMixedNumberAnimation {...base} progress={1} />);
    expect(screen.getByTestId('improper-fraction-mixed-number-stage')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('improper-fraction-mixed-number-formula')).toHaveTextContent('8/5 = 1 3/5');
  });

  it('converts in the reverse direction using only mixed-number inputs', () => {
    render(
      <ImproperFractionMixedNumberAnimation
        {...base}
        progress={1}
        params={{ direction: 1, numerator: 99, denominator: 5, whole: 1, remainder: 3 }}
      />,
    );
    expect(screen.getByTestId('improper-fraction-mixed-number-formula')).toHaveTextContent('1 3/5 = 8/5');
    expect(screen.getByTestId('improper-fraction-mixed-number-result')).toHaveTextContent('带分数');
  });

  it('shows an integer and no remainder piece when the conversion divides evenly', () => {
    render(
      <ImproperFractionMixedNumberAnimation
        {...base}
        progress={1}
        params={{ direction: 0, numerator: 10, denominator: 5, whole: 1, remainder: 3 }}
      />,
    );
    expect(screen.getByTestId('improper-fraction-mixed-number-formula')).toHaveTextContent('10/5 = 2');
    expect(screen.queryAllByTestId('improper-fraction-mixed-number-remainder-piece')).toHaveLength(0);
    expect(screen.getByTestId('improper-fraction-mixed-number-svg')).toHaveTextContent('不写 0/q');
  });

  it('rejects invalid boundaries and does not render groups or a result equation', () => {
    const { rerender } = render(
      <ImproperFractionMixedNumberAnimation
        {...base}
        progress={1}
        params={{ direction: 0, numerator: 5, denominator: 13, whole: 1, remainder: 3 }}
      />,
    );
    expect(screen.getByTestId('improper-fraction-mixed-number-error')).toHaveTextContent('2 到 12');
    expect(screen.queryByTestId('improper-fraction-mixed-number-whole-group')).not.toBeInTheDocument();
    expect(screen.getByTestId('improper-fraction-mixed-number-formula')).toHaveTextContent('等式暂不显示');

    rerender(<ImproperFractionMixedNumberAnimation {...base} progress={1} params={{ direction: 1, denominator: 5, whole: 1, remainder: 5 }} />);
    expect(screen.getByTestId('improper-fraction-mixed-number-error')).toHaveTextContent('余数为 0 到分母−1');
    rerender(<ImproperFractionMixedNumberAnimation {...base} progress={1} params={{ direction: 1, denominator: 5, whole: 5, remainder: 0 }} />);
    expect(screen.getByTestId('improper-fraction-mixed-number-error')).toHaveTextContent('整数部分为 1 到 4');
  });
});
