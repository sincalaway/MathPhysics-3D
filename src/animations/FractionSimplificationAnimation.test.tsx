import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FractionSimplificationAnimation } from './FractionSimplificationAnimation';

const base = { params: { numerator: 10, denominator: 15 }, progress: 0, quality: 'medium' as const };

describe('FractionSimplificationAnimation', () => {
  it('starts with the unreduced proper fraction and its selected equal parts', () => {
    render(<FractionSimplificationAnimation {...base} />);
    expect(screen.getByTestId('fraction-simplification-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('fraction-simplification-original-bar')).toBeInTheDocument();
    expect(screen.queryByTestId('fraction-simplification-groups')).not.toBeInTheDocument();
    expect(screen.getByTestId('fraction-simplification-formula')).toHaveTextContent('原分数：10/15');
    expect(screen.getByTestId('fraction-simplification-live-status')).toHaveTextContent('第 1 步。参数合法。');
  });

  it('groups equal parts by the GCD and divides numerator and denominator by it', () => {
    render(<FractionSimplificationAnimation {...base} progress={0.5} />);
    expect(screen.getByTestId('fraction-simplification-stage')).toHaveTextContent('每 5 个原等份合成 1 组');
    expect(screen.getByTestId('fraction-simplification-groups')).toBeInTheDocument();
    expect(screen.getByTestId('fraction-simplification-operation')).toHaveTextContent('10÷5=2；15÷5=3');
    expect(screen.getByTestId('fraction-simplification-formula')).toHaveTextContent('10/15 = (10÷5)/(15÷5) = 2/3');
    expect(screen.getByTestId('fraction-simplification-readout')).toHaveTextContent('最大公因数5');
  });

  it('confirms no common factor remains after reducing', () => {
    render(<FractionSimplificationAnimation {...base} progress={1} />);
    expect(screen.getByTestId('fraction-simplification-check')).toHaveTextContent('gcd(2, 3)=1');
    expect(screen.getByTestId('fraction-simplification-accessible-description')).toHaveTextContent('得到 2/3');
    expect(screen.getByTestId('fraction-simplification-accessible-description')).toHaveTextContent('已是最简分数');
  });

  it('keeps an already simplest proper fraction unchanged and reports GCD 1', () => {
    render(<FractionSimplificationAnimation {...base} params={{ numerator: 2, denominator: 3 }} progress={1} />);
    expect(screen.getByTestId('fraction-simplification-formula')).toHaveTextContent('2/3 = (2÷1)/(3÷1) = 2/3');
    expect(screen.getByTestId('fraction-simplification-check')).toHaveTextContent('gcd(2, 3)=1');
  });

  it('does not draw or report a result for an improper fraction', () => {
    render(<FractionSimplificationAnimation {...base} params={{ numerator: 4, denominator: 3 }} progress={1} />);
    expect(screen.getByTestId('fraction-simplification-error')).toHaveTextContent('分子为 1 到分母减 1');
    expect(screen.getByTestId('fraction-simplification-stage')).toHaveTextContent('参数无效');
    expect(screen.queryByTestId('fraction-simplification-original-bar')).not.toBeInTheDocument();
    expect(screen.getByTestId('fraction-simplification-formula')).toHaveTextContent('结果暂不显示');
    expect(screen.getByTestId('fraction-simplification-live-status')).toHaveTextContent('参数不合法');
  });
});
