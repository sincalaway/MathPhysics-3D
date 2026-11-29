import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MechanicalEfficiencyAnimation from './MechanicalEfficiencyAnimation';

const renderAnimation = (params: Record<string, number>, progress = 0) => render(
  <MechanicalEfficiencyAnimation params={params} progress={progress} quality="medium" />,
);

describe('MechanicalEfficiencyAnimation', () => {
  it('默认把斜面几何、推力和功账目联动，且进度表示四个讲解步骤', () => {
    renderAnimation({ weight: 30, height: 2, slopeLength: 5, resistance: 5 });
    const readout = screen.getByTestId('mechanical-efficiency-readout');
    expect(readout).toHaveTextContent('17 N');
    expect(readout).toHaveTextContent('85 J');
    expect(readout).toHaveTextContent('60 J');
    expect(readout).toHaveTextContent('25 J');
    expect(readout).toHaveTextContent('70.59%');
    expect(screen.getByTestId('mechanical-efficiency-step')).toHaveTextContent('讲解步骤 1/4');
    expect(screen.getByTestId('mechanical-efficiency-load')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /负载重力 G=30 牛.*推力 F=17 牛.*输入功 85 焦耳.*有用输出功 60 焦耳.*效率 70\.59%/ })).toBeInTheDocument();
  });

  it('阻力为零时显示理想 100% 边界，末端步骤仍标明无损假设', () => {
    renderAnimation({ weight: 30, height: 2, slopeLength: 5, resistance: 0 }, 1);
    expect(screen.getByTestId('mechanical-efficiency-readout')).toHaveTextContent('100%');
    expect(screen.getByTestId('mechanical-efficiency-readout')).toHaveTextContent('0 J');
    expect(screen.getByTestId('mechanical-efficiency-step')).toHaveTextContent('讲解步骤 4/4');
    expect(screen.getByRole('img', { name: /100% 为理想无损边界/ })).toBeInTheDocument();
    expect(screen.queryByText('阻力 R')).not.toBeInTheDocument();
  });

  it('变化参数和进度后重新计算，保留模型限制说明', () => {
    renderAnimation({ weight: 50, height: 4, slopeLength: 5, resistance: 10 }, 0.5);
    expect(screen.getByTestId('mechanical-efficiency-readout')).toHaveTextContent('50 N');
    expect(screen.getByTestId('mechanical-efficiency-readout')).toHaveTextContent('200 J');
    expect(screen.getByTestId('mechanical-efficiency-readout')).toHaveTextContent('80%');
    expect(screen.getByTestId('mechanical-efficiency-step')).toHaveTextContent('讲解步骤 3/4');
    expect(screen.getByText(/G>0、h>0、s>h/)).toBeInTheDocument();
    expect(screen.getByText(/不是摩擦系数/)).toBeInTheDocument();
  });
});
