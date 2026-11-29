import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import StaticFrictionAnimation from './StaticFrictionAnimation';

const defaultParams = {
  massKg: 2,
  staticCoefficient: 0.5,
  appliedForceN: 4,
  appliedForceDirection: 1,
};

describe('StaticFrictionAnimation', () => {
  it('显示实际静摩擦小于上限且方向与外力相反', () => {
    render(<StaticFrictionAnimation params={defaultParams} progress={0} quality="medium" />);
    expect(screen.getByTestId('static-friction-readout')).toHaveTextContent('19.6 N');
    expect(screen.getByTestId('static-friction-readout')).toHaveTextContent('9.8 N');
    expect(screen.getByTestId('static-friction-readout')).toHaveTextContent('4 N，向左');
    expect(screen.getByRole('img', { name: /实际静摩擦力 4 牛，方向向左/ })).toBeInTheDocument();
    expect(screen.getByTestId('static-friction-status')).toHaveTextContent('静摩擦与水平外力平衡');
  });

  it('外力达到最大值时显示临界状态，超过时不显示虚构的实际静摩擦', () => {
    const { rerender } = render(
      <StaticFrictionAnimation params={{ ...defaultParams, appliedForceN: 9.8 }} progress={0} quality="medium" />,
    );
    expect(screen.getByTestId('static-friction-status')).toHaveTextContent('临界状态');
    expect(screen.getByTestId('static-friction-response-arrow')).toBeInTheDocument();

    rerender(<StaticFrictionAnimation params={{ ...defaultParams, appliedForceN: 10 }} progress={0} quality="medium" />);
    expect(screen.getByTestId('static-friction-status')).toHaveTextContent('不能保持静止');
    expect(screen.queryByTestId('static-friction-response-arrow')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: /实际静摩擦力 不适用，静摩擦无法平衡/ })).toBeInTheDocument();
  });

  it('零外力和超范围进度仍提供有效读数与步骤', () => {
    render(<StaticFrictionAnimation params={{ ...defaultParams, appliedForceN: 0 }} progress={2} quality="medium" />);
    expect(screen.getByTestId('static-friction-readout')).toHaveTextContent('0 N，为零');
    expect(screen.getByTestId('static-friction-step')).toHaveTextContent('讲解步骤 4/4');
  });
});
