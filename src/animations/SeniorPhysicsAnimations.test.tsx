import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HorizontalProjectileAnimation from './HorizontalProjectileAnimation';
import MechanicalEnergyAnimation from './MechanicalEnergyAnimation';
import NewtonsSecondLawAnimation from './NewtonsSecondLawAnimation';
import MomentumConservationAnimation from './MomentumConservationAnimation';
import ElasticCollisionAnimation from './ElasticCollisionAnimation';
import UniformCircularMotionAnimation from './UniformCircularMotionAnimation';
import UniformElectricFieldAnimation from './UniformElectricFieldAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('阶段六高中物理专属动画', () => {
  it('平抛动画将水平位移、离地高度和负的竖直速度同步显示', () => {
    render(<HorizontalProjectileAnimation {...baseProps} params={{ initialHeight: 19.6, horizontalSpeed: 10 }} progress={0.5} />);
    expect(screen.getByRole('img', { name: /时刻 1\.00 秒，水平位移 10\.00 米，高度 14\.70 米，水平速度 10\.00 米每秒，竖直速度 -9\.80 米每秒/ })).toBeInTheDocument();
    expect(screen.getByText('10.00 m')).toBeInTheDocument();
    expect(screen.getByText('14.70 m')).toBeInTheDocument();
    expect(screen.getByText('-9.80 m/s')).toBeInTheDocument();
    expect(screen.getByText(/落地射程 R = 20\.00 m/)).toBeInTheDocument();
  });

  it('v₀=0 时不绘制向右速度箭头，并把零分量和位移分解说清楚', () => {
    const { container } = render(<HorizontalProjectileAnimation {...baseProps} params={{ initialHeight: 4.9, horizontalSpeed: 0 }} progress={0} />);
    expect(container.querySelector('.projectile-velocity-x')).toBeNull();
    expect(screen.getByText('vₓ=0：无水平速度')).toBeInTheDocument();
    expect(screen.getByText('vᵧ=0：此刻无竖直速度')).toBeInTheDocument();
    expect(screen.getByText(/灰色虚线包含从抛出点分解当前位移/)).toBeInTheDocument();
    expect(screen.getAllByText('0.00 m/s')).toHaveLength(2);
  });

  it('牛顿动画在合力反向时让加速度、速度和位移保留负号', () => {
    render(<NewtonsSecondLawAnimation {...baseProps} params={{ massKg: 5, netForceN: -10, duration: 2 }} progress={1} />);
    expect(screen.getByRole('img', { name: /合力 -10 牛顿；时刻 2\.00 秒，加速度 -2\.00 米每二次方秒，速度 -4\.00 米每秒，位移 -4\.00 米/ })).toBeInTheDocument();
    expect(screen.getByText('-2.00 m/s²')).toBeInTheDocument();
    expect(screen.getByText('-4.00 m/s')).toBeInTheDocument();
    expect(screen.getByText('-4.00 m')).toBeInTheDocument();
    expect(screen.getByText(/\+x 向右/)).toBeInTheDocument();
  });

  it('机械能动画同步显示重力势能、动能守恒总量和向下速度', () => {
    render(<MechanicalEnergyAnimation {...baseProps} params={{ massKg: 2, initialHeight: 10 }} progress={0.25} />);
    expect(screen.getByRole('img', { name: /当前高度 7\.50 米，重力势能 147\.00 焦耳，动能 49\.00 焦耳，总机械能 196\.00 焦耳，竖直速度 -7\.00 米每秒/ })).toBeInTheDocument();
    expect(screen.getAllByText('147.00 J').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('49.00 J').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('196.00 J').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('-7.00 m/s')).toBeInTheDocument();
    expect(screen.getByText(/不模拟落地碰撞/)).toBeInTheDocument();
  });

  it('动量动画说明假设粘连状态并显示动能减少关系', () => {
    render(<MomentumConservationAnimation {...baseProps} params={{ mass1Kg: 2, mass2Kg: 3, velocity1Before: 6, velocity2Before: 1 }} progress={0.5} />);
    expect(screen.getByRole('img', { name: /模型切换：假设粘连；物体1碰前速度 6\.0 米每秒，物体2碰前速度 1\.0 米每秒；碰前总动量 15\.00 千克米每秒，碰后总动量 15\.00 千克米每秒；共同速度 3\.00 米每秒/ })).toBeInTheDocument();
    expect(screen.getAllByText('15.00 kg·m/s')).toHaveLength(2);
    expect(screen.getByTestId('momentum-collision-readouts')).toHaveTextContent('物体 1 动量变化 Δp₁-6.00 kg·m/s');
    expect(screen.getByTestId('momentum-collision-readouts')).toHaveTextContent('物体 2 动量变化 Δp₂+6.00 kg·m/s');
    expect(screen.getByTestId('momentum-collision-readouts')).toHaveTextContent('系统动量变化 Δp₁+Δp₂0.00 kg·m/s');
    expect(screen.getByRole('img').getAttribute('aria-label')).toMatch(/物体1动量变化 -6\.00.*物体2动量变化 \+6\.00.*系统动量变化 0\.00/);
    expect(screen.getByText('37.50 J')).toBeInTheDocument();
    expect(screen.getByText('22.50 J')).toBeInTheDocument();
    expect(screen.getByText('15.00 J')).toBeInTheDocument();
    expect(screen.getByTestId('momentum-energy-loss')).toHaveTextContent('ΔK=Kᵢ−K_f=½μ(u₁−u₂)²');
    expect(screen.getByTestId('momentum-energy-loss')).toHaveTextContent('1.20 kg×(6.0−1.0)² (m/s)²=15.00 J');
    expect(screen.getByTestId('momentum-energy-loss')).toHaveTextContent('m₁、m₂>0 ⇒ ΔK≥0；u₁=u₂ ⇒ ΔK=0');
  });

  it('碰撞动量与动能读数位于 polite live region 并随参数更新', () => {
    const { rerender } = render(<MomentumConservationAnimation {...baseProps} params={{ mass1Kg: 2, mass2Kg: 3, velocity1Before: 6, velocity2Before: 1 }} progress={0.5} />);
    const readouts = screen.getByTestId('momentum-collision-readouts');
    expect(readouts).toHaveAttribute('aria-live', 'polite');
    expect(readouts).toHaveTextContent('15.00 kg·m/s');
    expect(readouts).toHaveTextContent('15.00 J');

    rerender(<MomentumConservationAnimation {...baseProps} params={{ mass1Kg: 2, mass2Kg: 3, velocity1Before: 2, velocity2Before: 2 }} progress={1} />);
    expect(readouts).toHaveTextContent('10.00 kg·m/s');
    expect(readouts).toHaveTextContent('10.00 J');
    expect(readouts).toHaveTextContent('0.00 J');
  });

  it('同速边界只展示无相对运动且不暗示两车发生碰撞', () => {
    const { container } = render(<MomentumConservationAnimation {...baseProps} params={{ mass1Kg: 2, mass2Kg: 3, velocity1Before: 6, velocity2Before: 6 }} progress={1} />);
    expect(screen.getByRole('img', { name: /零相对速度边界（不表示真实碰撞）.*平动动能减少量 0\.00 焦耳/ })).toBeInTheDocument();
    expect(screen.getByTestId('momentum-energy-loss')).toHaveTextContent('0.00 J');
    expect(screen.getByText('u₁=u₂：无相对运动；不表示真实碰撞')).toBeInTheDocument();
    expect(container.querySelectorAll('.momentum-cart-one')).toHaveLength(1);
    expect(container.querySelectorAll('.momentum-cart-two')).toHaveLength(1);
    expect(container.querySelectorAll('.momentum-cart-merged')).toHaveLength(0);
  });
  it('动量动画显示总动量为零时的静止共同体与反向共同速度', () => {
    const { rerender } = render(<MomentumConservationAnimation {...baseProps} params={{ mass1Kg: 2, mass2Kg: 2, velocity1Before: 4, velocity2Before: -4 }} progress={1} />);
    expect(screen.getByRole('img', { name: /共同速度 0\.00 米每秒/ })).toBeInTheDocument();
    expect(screen.getByText('v_f=0 m/s')).toBeInTheDocument();
    expect(screen.getByTestId('momentum-collision-readouts')).toHaveTextContent('物体 1 动量变化 Δp₁-8.00 kg·m/s');
    expect(screen.getByTestId('momentum-collision-readouts')).toHaveTextContent('物体 2 动量变化 Δp₂+8.00 kg·m/s');
    rerender(<MomentumConservationAnimation {...baseProps} params={{ mass1Kg: 1, mass2Kg: 3, velocity1Before: 4, velocity2Before: -4 }} progress={1} />);
    expect(screen.getByRole('img', { name: /共同速度 -2\.00 米每秒/ })).toBeInTheDocument();
    expect(screen.getByText('v_f=-2.00 m/s')).toBeInTheDocument();
  });

  it('弹性碰撞动画并列显示碰前/碰后状态、两种守恒量和相对速度反向', () => {
    render(<ElasticCollisionAnimation {...baseProps} params={{ mass1Kg: 2, mass2Kg: 3, velocity1Before: 5, velocity2Before: -1 }} progress={0.5} />);
    expect(screen.getByRole('img', { name: /一维理想弹性碰撞状态对照.*碰后物体1速度 -2\.2 米每秒，物体2速度 \+3\.8 米每秒；.*碰前总动量 7\.00、碰后总动量 7\.00/ })).toBeInTheDocument();
    expect(screen.getByText(/m₁u₁ \+ m₂u₂ = m₁v₁′ \+ m₂v₂′/)).toBeInTheDocument();
    expect(screen.getByText(/½m₁u₁² \+ ½m₂u₂² = ½m₁v₁′² \+ ½m₂v₂′²/)).toBeInTheDocument();
    expect(screen.getAllByText('7.00 kg·m/s')).toHaveLength(2);
    expect(screen.getAllByText('26.50 J')).toHaveLength(2);
    expect(screen.getByText('+6.0 m/s')).toBeInTheDocument();
    expect(screen.getByText('-6.0 m/s')).toBeInTheDocument();
    expect(screen.getByText(/不检查位置是否接触\/追及/)).toBeInTheDocument();
  });

  it('等质量碰撞在最终讲解步骤展示速度交换和相对速度的反向关系', () => {
    render(<ElasticCollisionAnimation {...baseProps} params={{ mass1Kg: 1, mass2Kg: 1, velocity1Before: 7, velocity2Before: -2 }} progress={1} />);
    expect(screen.getByRole('img', { name: /碰后物体1速度 -2\.0 米每秒，物体2速度 \+7\.0 米每秒.*相对速度由 \+9\.0 变为 -9\.0/ })).toBeInTheDocument();
    expect(screen.getByText(/v₁′−v₂′ = −\(u₁−u₂\)/)).toBeInTheDocument();
  });

  it('圆周运动动画将速度画为切线方向并显示向心量及周期', () => {
    render(<UniformCircularMotionAnimation {...baseProps} params={{ massKg: 2, radiusM: 4, speedMPerS: 6 }} progress={0.25} />);
    expect(screen.getByRole('img', { name: /当前位置角度 90\.0 度，速率 6\.0 米每秒，向心加速度 9\.00 米每二次方秒，指向圆心；合径向力 18\.00 牛顿/ })).toBeInTheDocument();
    expect(screen.getByText('9.00 m/s²')).toBeInTheDocument();
    expect(screen.getByText('18.00 N')).toBeInTheDocument();
    expect(screen.getByText('1.50 rad/s')).toBeInTheDocument();
    expect(screen.getByText('4.19 s')).toBeInTheDocument();
    expect(screen.getByText(/不是额外力/)).toBeInTheDocument();
  });

  it('匀强电场动画同步显示正电荷轨迹、SI 读数和右端出场边界', () => {
    render(<UniformElectricFieldAnimation {...baseProps} params={{ massMg: 2, chargeNc: 2, fieldStrengthNPerC: 2000, initialSpeed: 4 }} progress={0.5} />);
    expect(screen.getByRole('img', { name: /时刻 0\.050 秒，水平位移 0\.200 米，竖直位移 \+0\.0025 米，竖直速度 \+0\.100 米每秒，竖直加速度 \+2\.00 米每二次方秒；从场区右端离开/ })).toBeInTheDocument();
    expect(screen.getByText('0.200 m')).toBeInTheDocument();
    expect(screen.getByText('+0.0025 m')).toBeInTheDocument();
    expect(screen.getByText('+0.100 m/s')).toBeInTheDocument();
    expect(screen.getByText('+2.00 m/s²')).toBeInTheDocument();
    expect(screen.getByText(/只计算到碰板或右端出场/)).toBeInTheDocument();
  });

  it('负电荷曲率指向负电场方向并在到达下极板时终止', () => {
    render(<UniformElectricFieldAnimation {...baseProps} params={{ massMg: 0.5, chargeNc: -4, fieldStrengthNPerC: 5000, initialSpeed: 4 }} progress={1} />);
    expect(screen.getByRole('img', { name: /竖直位移 -0\.0400 米，竖直速度 -1\.789 米每秒，竖直加速度 -40\.00 米每二次方秒；碰到下极板/ })).toBeInTheDocument();
    expect(screen.getByText('-0.0400 m')).toBeInTheDocument();
    expect(screen.getByText('轨迹终点：碰到下极板')).toBeInTheDocument();
  });
});

import UniformElectricPotentialAnimation from './UniformElectricPotentialAnimation';
describe('匀强电场电势专属动画', () => {
  it('默认位置与单位读数正确，并把播放进度解释为位置扫描', () => {
    render(<UniformElectricPotentialAnimation {...baseProps} params={{ separationM: 0.08, fieldY_NPerC: 500, chargeMicroC: 2 }} progress={0.5} />);
    expect(screen.getByRole('img', { name: /位置进度 50%，y=0\.040 米，电势 -20\.00 伏.*电势能 -40\.00 微焦.*电场力 \+1\.00 毫牛/ })).toBeInTheDocument();
    expect(screen.getByText('B（低电势）')).toBeInTheDocument();
    expect(screen.getByText('A（高电势，V=0）')).toBeInTheDocument();
    expect(screen.getByText('-20.00 V')).toBeInTheDocument();
    expect(screen.getByText('-40.00 μJ')).toBeInTheDocument();
    expect(screen.getByText('+1.00 mN')).toBeInTheDocument();
    expect(screen.getByText(/不是时间，不模拟粒子运动/)).toBeInTheDocument();
  });
  it('负场、负电荷、零场和两个位置端点均保持符号与无箭头约定', () => {
    const { container, rerender } = render(<UniformElectricPotentialAnimation {...baseProps} params={{ separationM: 0.08, fieldY_NPerC: -1000, chargeMicroC: -2 }} progress={1} />);
    expect(screen.getAllByText('+80.00 V')).toHaveLength(2);
    expect(screen.getByText('B（高电势）')).toBeInTheDocument();
    expect(screen.getByText('A（低电势，V=0）')).toBeInTheDocument();
    expect(screen.getByText('-160.00 μJ')).toBeInTheDocument();
    expect(container.querySelectorAll('line[marker-end="url(#potential-arrow)"]').length).toBeGreaterThan(0);
    rerender(<UniformElectricPotentialAnimation {...baseProps} params={{ separationM: 0.08, fieldY_NPerC: 0, chargeMicroC: 2 }} progress={0} />);
    expect(screen.getByText('Eᵧ=0：无箭头，板间电势处处相同')).toBeInTheDocument();
    expect(screen.getByText('B（V=0）')).toBeInTheDocument();
    expect(screen.getByText('A（V=0）')).toBeInTheDocument();
    expect(screen.getAllByText('0.00 V')).toHaveLength(2);
  });
});
