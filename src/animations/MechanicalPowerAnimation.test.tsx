import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MechanicalPowerAnimation from './MechanicalPowerAnimation';

const renderAnimation = (params: Record<string, number>, progress = 0) => render(
  <MechanicalPowerAnimation params={params} progress={progress} quality="medium" />,
);

describe('MechanicalPowerAnimation', () => {
  it('默认显示 W=100 J、P_avg=10 W，并以讲解步骤作为进度语义', () => {
    renderAnimation({ force: 20, displacement: 5, duration: 10 });
    expect(screen.getByTestId('mechanical-power-readout')).toHaveTextContent('100 J');
    expect(screen.getByTestId('mechanical-power-readout')).toHaveTextContent('10 W');
    expect(screen.getByTestId('mechanical-power-step')).toHaveTextContent('讲解步骤 1/4');
    expect(screen.getByRole('img', { name: /平均机械功率示意.*方向向右.*讲解进度表示公式讲解步骤，不代表物理时间/ })).toBeInTheDocument();
  });

  it('参数变化后重新计算，进度末端显示最后的平均功率步骤', () => {
    renderAnimation({ force: 30, displacement: 6, duration: 3 }, 1);
    expect(screen.getByTestId('mechanical-power-readout')).toHaveTextContent('180 J');
    expect(screen.getByTestId('mechanical-power-readout')).toHaveTextContent('60 W');
    expect(screen.getByTestId('mechanical-power-step')).toHaveTextContent('讲解步骤 4/4');
    expect(screen.getByTestId('mechanical-power-step')).toHaveTextContent('P_avg');
    expect(screen.getByRole('img', { name: /恒力大小 30 牛.*直线位移大小 6\.0 米.*时间间隔 3 秒/ })).toBeInTheDocument();
  });

  it('零力和零位移都给出零值，并避免将不存在的方向画成力或位移箭头', () => {
    const { rerender } = renderAnimation({ force: 0, displacement: 5, duration: 10 });
    expect(screen.getByTestId('mechanical-power-readout')).toHaveTextContent('0 W');
    expect(screen.getByRole('img', { name: /零力无方向/ })).toBeInTheDocument();
    expect(screen.queryByTestId('mechanical-power-force-arrow')).not.toBeInTheDocument();
    expect(screen.getByTestId('mechanical-power-displacement-arrow')).toBeInTheDocument();
    expect(screen.getByTestId('mechanical-power-object')).toBeInTheDocument();

    rerender(<MechanicalPowerAnimation params={{ force: 20, displacement: 0, duration: 10 }} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('mechanical-power-readout')).toHaveTextContent('0 J');
    expect(screen.getByRole('img', { name: /位移方向未定义/ })).toBeInTheDocument();
    expect(screen.getByTestId('mechanical-power-force-arrow')).toBeInTheDocument();
    expect(screen.queryByTestId('mechanical-power-displacement-arrow')).not.toBeInTheDocument();
    expect(screen.getByTestId('mechanical-power-step')).toHaveTextContent('讲解步骤 3/4');
  });
});
