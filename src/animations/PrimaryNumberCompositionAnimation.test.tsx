import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PrimaryNumberCompositionAnimation } from './PrimaryNumberCompositionAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryNumberCompositionAnimation', () => {
  it('按进度从整体数展示到十格条、个位块和位值算式', () => {
    const { rerender } = render(<PrimaryNumberCompositionAnimation {...props} params={{ number: 14 }} progress={0} />);
    expect(screen.getByRole('img', { name: /整体数 14；1 个十、4 个一；14 = 10 × 1 \+ 4/ })).toBeInTheDocument();
    expect(screen.getByTestId('primary-number-composition-stage')).toHaveTextContent('第 1 步');
    expect(screen.queryByTestId('primary-number-composition-equation')).not.toBeInTheDocument();

    rerender(<PrimaryNumberCompositionAnimation {...props} params={{ number: 14 }} progress={0.5} />);
    expect(screen.getByTestId('primary-number-composition-stage')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId('primary-number-composition-ten-rod')).toHaveLength(1);
    expect(screen.getAllByTestId('primary-number-composition-ten-cell')).toHaveLength(10);
    expect(screen.getAllByTestId('primary-number-composition-one-unit')).toHaveLength(4);

    rerender(<PrimaryNumberCompositionAnimation {...props} params={{ number: 14 }} progress={1} />);
    expect(screen.getByTestId('primary-number-composition-stage')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('primary-number-composition-equation')).toHaveTextContent('14 = 10 × 1 + 4');
  });

  it('显示零和最大边界的正确十位/个位组成', () => {
    const { rerender } = render(<PrimaryNumberCompositionAnimation {...props} params={{ number: 0 }} progress={0.5} />);
    expect(screen.getByRole('img', { name: /整体数 0；0 个十、0 个一/ })).toBeInTheDocument();
    expect(screen.getByText('还没有完整的一十')).toBeInTheDocument();
    expect(screen.getByText('没有剩余的一个')).toBeInTheDocument();

    rerender(<PrimaryNumberCompositionAnimation {...props} params={{ number: 20 }} progress={1} />);
    expect(screen.getByTestId('primary-number-composition-equation')).toHaveTextContent('20 = 10 × 2 + 0');
    expect(screen.getAllByTestId('primary-number-composition-ten-rod')).toHaveLength(2);
    expect(screen.getAllByTestId('primary-number-composition-ten-cell')).toHaveLength(20);
    expect(screen.queryAllByTestId('primary-number-composition-one-unit')).toHaveLength(0);
  });

  it('无效外层参数回退到安全默认值而不生成无效图形', () => {
    render(<PrimaryNumberCompositionAnimation {...props} params={{ number: 20.5 }} progress={1} />);
    expect(screen.getByTestId('primary-number-composition-equation')).toHaveTextContent('14 = 10 × 1 + 4');
    expect(screen.getAllByTestId('primary-number-composition-ten-cell')).toHaveLength(10);
    expect(screen.getAllByTestId('primary-number-composition-one-unit')).toHaveLength(4);
  });
});
