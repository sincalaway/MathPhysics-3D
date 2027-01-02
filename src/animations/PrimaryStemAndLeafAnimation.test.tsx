import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryStemAndLeafAnimation from './PrimaryStemAndLeafAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryStemAndLeafAnimation', () => {
  it('reveals raw records, grouped stems, sorted leaves, and the explicit key in order', () => {
    const { rerender } = render(<PrimaryStemAndLeafAnimation {...props} />);
    expect(screen.getByTestId('primary-stem-and-leaf-step')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('primary-stem-and-leaf-record')).toHaveLength(20);
    expect(screen.queryAllByTestId('primary-stem-and-leaf-row')).toHaveLength(0);

    rerender(<PrimaryStemAndLeafAnimation {...props} progress={0.25} />);
    expect(screen.getByTestId('primary-stem-and-leaf-step')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId('primary-stem-and-leaf-row').map((row) => [
      row.getAttribute('data-stem'), row.getAttribute('data-leaves'),
    ])).toEqual([
      ['1', '2,8,5,8,3'], ['2', '7,3,4,1,9,2,5'],
      ['3', '5,1,8,5'], ['4', '2,9,4,7'],
    ]);
    expect(screen.queryByTestId('primary-stem-and-leaf-key')).not.toBeInTheDocument();

    rerender(<PrimaryStemAndLeafAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('primary-stem-and-leaf-step')).toHaveTextContent('第 3 步');
    expect(screen.getAllByTestId('primary-stem-and-leaf-row').map((row) => row.getAttribute('data-leaves'))).toEqual([
      '2,3,5,8,8', '1,2,3,4,5,7,9', '1,5,5,8', '2,4,7,9',
    ]);

    rerender(<PrimaryStemAndLeafAnimation {...props} progress={1} />);
    expect(screen.getByTestId('primary-stem-and-leaf-step')).toHaveTextContent('第 4 步');
    expect(screen.getByTestId('primary-stem-and-leaf-key')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /键：茎2表示20，叶3表示3，所以2竖线3表示23/ })).toBeInTheDocument();
    expect(screen.getByTestId('primary-stem-and-leaf-progress')).toHaveTextContent('20 条记录');
    expect(screen.getAllByTestId('primary-stem-and-leaf-leaf')).toHaveLength(20);
  });

  it('clamps non-finite progress to the first step', () => {
    render(<PrimaryStemAndLeafAnimation {...props} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-stem-and-leaf-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-stem-and-leaf-progress')).toHaveTextContent('目前显示固定原始记录');
  });
});
