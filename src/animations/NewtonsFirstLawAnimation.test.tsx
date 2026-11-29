import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NewtonsFirstLawAnimation from './NewtonsFirstLawAnimation';

const defaultParams = { forceLeftN: 20, forceRightN: 20, initialVelocityMS: 2 };

function renderAnimation(params = defaultParams, progress = 0) {
  return render(<NewtonsFirstLawAnimation params={params} progress={progress} quality="medium" />);
}

describe('NewtonsFirstLawAnimation', () => {
  it('shows balanced forces and preserves the initial rightward velocity', () => {
    renderAnimation();
    expect(screen.getByTestId('first-law-readout')).toHaveTextContent('0 N · 为零');
    expect(screen.getByTestId('first-law-readout')).toHaveTextContent('保持向右匀速直线运动');
    expect(screen.getByTestId('first-law-force-left')).toHaveAttribute('x2', '274');
    expect(screen.getByTestId('first-law-force-right')).toHaveAttribute('x2', '446');
    expect(screen.getByRole('img', { name: /水平合外力 0 牛.*初速度 \+2 米每秒/ })).toBeInTheDocument();
  });

  it('shows rest as the zero-speed case and draws no zero-length velocity vector', () => {
    renderAnimation({ forceLeftN: 0, forceRightN: 0, initialVelocityMS: 0 });
    expect(screen.getByTestId('first-law-readout')).toHaveTextContent('保持静止');
    expect(screen.queryByTestId('first-law-velocity')).not.toBeInTheDocument();
  });

  it('marks nonzero net force without inventing acceleration or a later velocity', () => {
    renderAnimation({ forceLeftN: 0, forceRightN: 50, initialVelocityMS: -5 }, 1);
    expect(screen.getByTestId('first-law-readout')).toHaveTextContent('+50 N · 不为零');
    expect(screen.getByTestId('first-law-readout')).toHaveTextContent('后续速度不由本模型计算');
    expect(screen.getByTestId('first-law-status')).toHaveTextContent('本页不计算速度变化');
    expect(screen.getByTestId('first-law-step')).toHaveTextContent('讲解步骤 4/4');
    expect(screen.queryByTestId('first-law-force-left')).not.toBeInTheDocument();
    expect(screen.getByTestId('first-law-force-right')).toHaveAttribute('x2', '500');
  });
});
