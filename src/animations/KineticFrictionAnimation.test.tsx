import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import KineticFrictionAnimation from './KineticFrictionAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('KineticFrictionAnimation', () => {
  it('呈现水平面已发生滑动、法向力和反向动摩擦力的默认模型', () => {
    render(<KineticFrictionAnimation {...baseProps} params={{ massKg: 2, kineticCoefficient: 0.3, slidingDirection: 1 }} />);
    expect(screen.getByRole('img', { name: /相对水平面向右滑动.*支持力 N=19\.6 牛.*动摩擦因数 μk=0\.3.*动摩擦力大小 5\.88 牛，方向向左/ })).toBeInTheDocument();
    expect(screen.getByTestId('kinetic-friction-readout')).toHaveTextContent('19.6 N');
    expect(screen.getByTestId('kinetic-friction-readout')).toHaveTextContent('5.88 N');
    expect(screen.getByTestId('kinetic-friction-readout')).toHaveTextContent('向右');
    expect(screen.getByTestId('kinetic-friction-readout')).toHaveTextContent('向左');
    expect(screen.getByTestId('kinetic-friction-force-arrow')).toHaveAttribute('x2', '145');
    expect(screen.getByTestId('kinetic-friction-step')).toHaveTextContent('讲解步骤 1/5');
    expect(screen.getAllByText(/经验近似/).length).toBeGreaterThan(0);
  });

  it('反转滑动方向时只反转摩擦力方向，并更新参数计算', () => {
    const { rerender } = render(<KineticFrictionAnimation {...baseProps} params={{ massKg: 2, kineticCoefficient: 0.3, slidingDirection: 1 }} />);
    rerender(<KineticFrictionAnimation {...baseProps} progress={0.8} params={{ massKg: 4, kineticCoefficient: 0.5, slidingDirection: -1 }} />);
    expect(screen.getByTestId('kinetic-friction-readout')).toHaveTextContent('39.2 N');
    expect(screen.getByTestId('kinetic-friction-readout')).toHaveTextContent('19.6 N');
    expect(screen.getByTestId('kinetic-friction-readout')).toHaveTextContent('向左');
    expect(screen.getByTestId('kinetic-friction-readout')).toHaveTextContent('向右');
    expect(screen.getByTestId('kinetic-friction-force-arrow')).toHaveAttribute('x2', '285');
    expect(screen.getByTestId('kinetic-friction-step')).toHaveTextContent('讲解步骤 5/5');
  });

  it('零摩擦因数时不画出误导性的非零摩擦箭头', () => {
    render(<KineticFrictionAnimation {...baseProps} params={{ massKg: 2, kineticCoefficient: 0, slidingDirection: 1 }} />);
    expect(screen.getByTestId('kinetic-friction-readout')).toHaveTextContent('0 N');
    expect(screen.queryByTestId('kinetic-friction-force-arrow')).not.toBeInTheDocument();
    expect(screen.getByText('fₖ = 0 N')).toBeInTheDocument();
  });
});
