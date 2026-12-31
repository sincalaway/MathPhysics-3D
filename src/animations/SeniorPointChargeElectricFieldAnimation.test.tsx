import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorPointChargeElectricFieldAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.8, quality: 'medium' };

describe('高中物理：单个点电荷的电场', () => {
  it('默认参数显示点电荷场强、场点距离和向外方向', () => {
    render(<Animation {...base} />);
    expect(screen.getByTestId('senior-point-charge-electric-field-2d')).toHaveAttribute('data-direction', 'outward');
    expect(screen.getByTestId('point-charge-field-q')).toHaveTextContent('+2 μC');
    expect(screen.getByTestId('point-charge-field-r')).toHaveTextContent('30 cm');
    expect(screen.getByTestId('point-charge-field-magnitude')).toHaveTextContent('199723.37 N/C');
    expect(screen.getByTestId('point-charge-field-direction')).toHaveTextContent('径向向外');
    expect(screen.getByRole('img')).toHaveAccessibleName(/径向向外/);
    expect(screen.getByTestId('point-charge-field-vector')).toHaveAttribute('data-direction', '1');
  });

  it('负源电荷使场线和场点电场方向径向向内', () => {
    render(<Animation {...base} params={{ chargeMicroC: -3, distanceCm: 20 }} />);
    expect(screen.getByTestId('senior-point-charge-electric-field-2d')).toHaveAttribute('data-direction', 'inward');
    expect(screen.getByTestId('point-charge-field-magnitude')).toHaveTextContent('674066.38 N/C');
    expect(screen.getByTestId('point-charge-field-vector')).toHaveAttribute('data-direction', '-1');
    expect(screen.getAllByTestId('point-charge-field-line')).toHaveLength(7);
  });

  it('零源电荷时场强为零且不画方向箭头', () => {
    const { container } = render(<Animation {...base} params={{ chargeMicroC: 0 }} />);
    expect(screen.getByTestId('senior-point-charge-electric-field-2d')).toHaveAttribute('data-direction', 'undefined');
    expect(screen.getByTestId('point-charge-field-magnitude')).toHaveTextContent('0 N/C');
    expect(screen.getByTestId('point-charge-field-direction')).toHaveTextContent('方向无定义');
    expect(container.querySelectorAll('[data-testid="point-charge-field-vector"]')).toHaveLength(0);
    expect(container.querySelectorAll('[data-testid="point-charge-field-line"]')).toHaveLength(0);
    expect(screen.getByRole('img')).toHaveAccessibleName(/方向无定义/);
  });

  it('第一步标场点和距离，第二步显示径向方向，第三步显示反平方关系', () => {
    const { rerender } = render(<Animation {...base} progress={0} />);
    expect(screen.getByTestId('senior-point-charge-electric-field-2d')).toHaveAttribute('data-step', '1');
    expect(screen.queryByTestId('point-charge-field-vector')).not.toBeInTheDocument();
    rerender(<Animation {...base} progress={0.5} />);
    expect(screen.getByTestId('senior-point-charge-electric-field-2d')).toHaveAttribute('data-step', '2');
    expect(screen.getByTestId('point-charge-field-vector')).toBeInTheDocument();
    rerender(<Animation {...base} progress={1} />);
    expect(screen.getByTestId('senior-point-charge-electric-field-2d')).toHaveAttribute('data-step', '3');
    expect(screen.getByText(/r 加倍，E 变为 ¼/)).toBeInTheDocument();
  });
});
