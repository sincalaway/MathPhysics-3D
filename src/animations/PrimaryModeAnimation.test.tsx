import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryModeAnimation from './PrimaryModeAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryModeAnimation', () => {
  it('reveals fixed records, sorted values, frequencies, and all three mode outcomes in order', () => {
    const { rerender } = render(<PrimaryModeAnimation {...props} />);
    expect(screen.getByTestId('primary-mode-step')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('primary-mode-case')).toHaveLength(3);
    expect(screen.getAllByTestId('primary-mode-value').map((item) => item.getAttribute('data-value'))).toEqual([
      '4', '6', '3', '6', '5', '6', '3', '1', '1', '2', '2', '3', '4', '2', '5', '7', '9',
    ]);
    expect(screen.queryAllByTestId('primary-mode-frequency-row')).toHaveLength(0);

    rerender(<PrimaryModeAnimation {...props} progress={0.25} />);
    expect(screen.getByTestId('primary-mode-step')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId('primary-mode-value').map((item) => item.getAttribute('data-value'))).toEqual([
      '3', '3', '4', '5', '6', '6', '6', '1', '1', '2', '2', '3', '4', '2', '5', '7', '9',
    ]);

    rerender(<PrimaryModeAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('primary-mode-step')).toHaveTextContent('第 3 步');
    expect(screen.getAllByTestId('primary-mode-frequency-row')).toHaveLength(3);
    expect(screen.getAllByTestId('primary-mode-frequency').map((item) => [
      item.getAttribute('data-case'), item.getAttribute('data-value'), item.getAttribute('data-frequency'),
    ])).toEqual([
      ['unique', '3', '2'], ['unique', '4', '1'], ['unique', '5', '1'], ['unique', '6', '3'],
      ['multiple', '1', '2'], ['multiple', '2', '2'], ['multiple', '3', '1'], ['multiple', '4', '1'],
      ['none', '2', '1'], ['none', '5', '1'], ['none', '7', '1'], ['none', '9', '1'],
    ]);

    rerender(<PrimaryModeAnimation {...props} progress={1} />);
    expect(screen.getByTestId('primary-mode-step')).toHaveTextContent('第 4 步');
    expect(screen.getAllByTestId('primary-mode-result').map((item) => [
      item.getAttribute('data-case'), item.getAttribute('data-mode'), item.getAttribute('data-maximum-frequency'), item.textContent,
    ])).toEqual([
      ['unique', '6', '3', '众数：6（最高频数 3）'],
      ['multiple', '1,2', '2', '众数：1、2（最高频数 2）'],
      ['none', 'none', '1', '无众数（四个不同值各出现 1 次）'],
    ]);
    expect(screen.getAllByTestId('primary-mode-highlight').map((item) => [
      item.closest('[data-testid="primary-mode-value"]')?.getAttribute('data-case'),
      item.closest('[data-testid="primary-mode-value"]')?.getAttribute('data-value'),
    ])).toEqual([
      ['unique', '6'], ['unique', '6'], ['unique', '6'],
      ['multiple', '1'], ['multiple', '1'], ['multiple', '2'], ['multiple', '2'],
    ]);
    expect(screen.getByRole('img', { name: /唯一众数为 6；并列众数为 1 和 2；最后一组无众数/ })).toBeInTheDocument();
    expect(screen.getByTestId('primary-mode-progress')).toHaveTextContent('众数分别为 6、1 和 2；最后一组无众数');
  });

  it('clamps non-finite progress to the first step', () => {
    render(<PrimaryModeAnimation {...props} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-mode-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-mode-progress')).toHaveTextContent('展示三组固定整数记录');
  });
});
