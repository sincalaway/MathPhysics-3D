import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ElasticCollisionAnimation from './ElasticCollisionAnimation';

describe('一维理想弹性碰撞动画', () => {
  it('显示默认两物体带符号动量变化、单位等价和浮点近零合计', () => {
    render(<ElasticCollisionAnimation params={{ mass1Kg: 2, mass2Kg: 3, velocity1Before: 5, velocity2Before: -1 }} progress={1} quality="low" />);
    expect(screen.getByTestId('elastic-collision-readout')).toHaveTextContent('-14.4 kg·m/s');
    expect(screen.getByTestId('elastic-collision-readout')).toHaveTextContent('+14.4 kg·m/s');
    expect(screen.getByTestId('elastic-collision-readout')).toHaveTextContent('-14.4 N·s');
    expect(screen.getByTestId('elastic-collision-readout')).toHaveTextContent('+14.4 N·s');
    expect(screen.getByTestId('elastic-collision-readout')).toHaveTextContent('Δp₁+Δp₂（浮点误差下近零）0.0 kg·m/s');
    expect(screen.getByRole('img', { name: /Δp1=m1.*-14\.4.*Δp2=m2.*\+14\.4.*浮点误差下近零/ })).toBeInTheDocument();
    expect(screen.getByText(/各自个体的合冲量/)).toBeInTheDocument();
  });

  it('等初速度时两个个体动量变化均为零', () => {
    render(<ElasticCollisionAnimation params={{ mass1Kg: 0.5, mass2Kg: 4, velocity1Before: -3, velocity2Before: -3 }} progress={1} quality="low" />);
    const readout = screen.getByTestId('elastic-collision-readout');
    expect(readout).toHaveTextContent('Δp₁+Δp₂（浮点误差下近零）0.0 kg·m/s');
    expect(readout).toHaveTextContent('0.0 kg·m/s');
    expect(screen.getByRole('img', { name: /物体1动量变化 Δp1=.*0\.0.*物体2动量变化 Δp2=.*0\.0/ })).toBeInTheDocument();
  });
});
