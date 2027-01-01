import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ProbabilityFromRelativeFrequencyAnimation from './ProbabilityFromRelativeFrequencyAnimation';
import type { AnimationProps } from './types';

const base: AnimationProps = { params: { m: 13, n: 20 }, progress: 1, quality: 'medium' };

describe('ProbabilityFromRelativeFrequencyAnimation', () => {
  it('shows the supplied finite record count and all three estimate formats without simulation', () => {
    render(<ProbabilityFromRelativeFrequencyAnimation {...base} />);
    expect(screen.getByRole('img', { name: /有限记录数量示意.*m=13.*n=20.*13\/20.*0\.65.*65%.*不生成随机记录/ })).toBeInTheDocument();
    expect(screen.getAllByTestId('relative-frequency-trial')).toHaveLength(20);
    expect(screen.getAllByTestId('relative-frequency-trial').filter((trial) => trial.getAttribute('data-event-occurred') === 'true')).toHaveLength(13);
    expect(screen.getByTestId('relative-frequency-raw')).toHaveTextContent('13/20');
    expect(screen.getByTestId('relative-frequency-fraction')).toHaveTextContent('13/20');
    expect(screen.getByTestId('relative-frequency-decimal')).toHaveTextContent('0.65');
    expect(screen.getByTestId('relative-frequency-percent')).toHaveTextContent('65%');
    expect(screen.getByTestId('relative-frequency-interpretation')).toHaveTextContent('不等于已知的真实概率');
    expect(screen.getByTestId('relative-frequency-interpretation')).toHaveTextContent('不保证未来频率稳定或收敛');
  });

  it('rejects m greater than n without rendering an estimate', () => {
    render(<ProbabilityFromRelativeFrequencyAnimation {...base} params={{ m: 13, n: 10 }} progress={0} />);
    expect(screen.getByRole('alert')).toHaveTextContent('m 必须是 0 到 n');
    expect(screen.getByTestId('relative-frequency-raw')).toHaveTextContent('—');
    expect(screen.getByTestId('relative-frequency-percent')).toHaveTextContent('—');
    expect(screen.queryByTestId('relative-frequency-trial')).not.toBeInTheDocument();
  });

  it('maps progress to four explanation steps, not an experiment timeline', () => {
    const { rerender } = render(<ProbabilityFromRelativeFrequencyAnimation {...base} progress={0} />);
    expect(screen.getByTestId('relative-frequency-stage')).toHaveTextContent('第 1 步');
    rerender(<ProbabilityFromRelativeFrequencyAnimation {...base} progress={0.3} />);
    expect(screen.getByTestId('relative-frequency-stage')).toHaveTextContent('第 2 步');
    rerender(<ProbabilityFromRelativeFrequencyAnimation {...base} progress={0.6} />);
    expect(screen.getByTestId('relative-frequency-stage')).toHaveTextContent('第 3 步');
    rerender(<ProbabilityFromRelativeFrequencyAnimation {...base} progress={1} />);
    expect(screen.getByTestId('relative-frequency-stage')).toHaveTextContent('第 4 步');
    expect(screen.getByTestId('relative-frequency-progress')).toHaveTextContent('不表示随机过程或真实时间');
  });
});
