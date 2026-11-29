import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ArchimedesBuoyancyAnimation from './ArchimedesBuoyancyAnimation';
import DensityMeasurementAnimation from './DensityMeasurementAnimation';
import HookesLawAnimation from './HookesLawAnimation';
import LeverBalanceAnimation from './LeverBalanceAnimation';
import LiquidPressureAnimation from './LiquidPressureAnimation';
import OhmsLawAnimation from './OhmsLawAnimation';
import PlaneMirrorReflectionAnimation from './PlaneMirrorReflectionAnimation';
import MovablePulleyAnimation from './MovablePulleyAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('阶段五初中物理专属动画', () => {
  it('密度动画按排水前后差值计算体积，并显示 g/cm³ 到 kg/m³ 换算', () => {
    render(<DensityMeasurementAnimation {...baseProps} params={{ massGram: 270, volumeCm3: 100 }} />);
    expect(screen.getByRole('img', { name: /质量 270 克，排水前读数 100 立方厘米，物体体积 100 立方厘米，平均密度 2\.70 克每立方厘米/ })).toBeInTheDocument();
    expect(screen.getAllByText('100 cm³')).toHaveLength(2);
    expect(screen.getByText('2.70 g/cm³')).toBeInTheDocument();
    expect(screen.getByText(/2\.70 g\/cm³ = 2700 kg\/m³/)).toBeInTheDocument();
  });

  it('反射动画将角度定义为相对法线且反射角等于入射角', () => {
    render(<PlaneMirrorReflectionAnimation {...baseProps} params={{ incidentAngle: 45 }} />);
    expect(screen.getByRole('img', { name: /入射角相对法线为 45 度，反射角为 45 度/ })).toBeInTheDocument();
    expect(screen.getByText('θᵣ = θᵢ = 45°')).toBeInTheDocument();
  });

  it('欧姆定律动画由 U/R 得到电流，并标出外电路常规电流方向', () => {
    render(<OhmsLawAnimation {...baseProps} params={{ voltage: 4, resistance: 20 }} />);
    expect(screen.getByRole('img', { name: /电压 4\.0 伏，电阻 20 欧姆，电流 0\.20 安培；电源外常规电流从正极经电阻流向负极/ })).toBeInTheDocument();
    expect(screen.getAllByText('0.20 A')).toHaveLength(2);
    expect(screen.getByText('4.0 V')).toBeInTheDocument();
    expect(screen.getByText('20 Ω')).toBeInTheDocument();
  });

  it('阿基米德原理动画随浸入进度增加排液体积并保持浮力等于排液重量', () => {
    render(<ArchimedesBuoyancyAnimation {...baseProps} progress={0.5} params={{ fluidDensity: 1000, objectVolumeLiters: 2 }} />);
    expect(screen.getByRole('img', { name: /浸入 50%，排开液体体积 1\.00 升，浮力 9\.80 牛，排开液体重量 9\.80 牛/ })).toBeInTheDocument();
    expect(screen.getByTestId('buoyancy-readout')).toHaveTextContent('1.00 L');
    expect(screen.getByTestId('buoyancy-readout')).toHaveTextContent('1.00 kg');
    expect(screen.getByTestId('buoyancy-readout')).toHaveTextContent('9.80 N');
    expect(screen.getByText(/1 L = 0\.001 m³/)).toBeInTheDocument();
  });

  it('液体压强动画让深度进度、密度参数和液柱压强增量实时联动', () => {
    const { rerender } = render(<LiquidPressureAnimation {...baseProps} progress={0.5} params={{ liquidDensity: 1000, depth: 5 }} />);
    expect(screen.getByRole('img', { name: /目标深度 5\.0 米，当前深度 2\.50 米，液柱压强增量 24500 帕/ })).toBeInTheDocument();
    expect(screen.getByTestId('liquid-pressure-readout')).toHaveTextContent('2.50 m');
    expect(screen.getByTestId('liquid-pressure-readout')).toHaveTextContent('24,500 Pa');
    expect(screen.getByText('Δp = ρgh')).toBeInTheDocument();
    expect(screen.getByText('液面以下同深处：pA = pB')).toBeInTheDocument();
    expect(screen.getByText(/p总=p₀\+Δp/)).toBeInTheDocument();

    rerender(<LiquidPressureAnimation {...baseProps} progress={1} params={{ liquidDensity: 1200, depth: 2 }} />);
    expect(screen.getByTestId('liquid-pressure-readout')).toHaveTextContent('2.00 m');
    expect(screen.getByTestId('liquid-pressure-readout')).toHaveTextContent('23,520 Pa');
  });

  it('杠杆动画显示力臂和力矩，净力矩符号说明转动趋势并支持键盘横向查看', () => {
    const { rerender } = render(<LeverBalanceAnimation {...baseProps} params={{ leftForce: 20, leftArm: 1.5, rightForce: 30, rightArm: 1 }} />);
    expect(screen.getByRole('img', { name: /左侧逆时针力矩 30 牛米.*右侧顺时针力矩 30 牛米.*净力矩 0 N·m，转动平衡/ })).toBeInTheDocument();
    expect(screen.getByTestId('lever-balance-readout')).toHaveTextContent('30 N·m');
    expect(screen.getByTestId('lever-balance-readout')).toHaveTextContent('0 N·m');
    const scrollRegion = screen.getByRole('region', { name: '杠杆平衡示意图，可横向滚动查看；聚焦后使用左右方向键' });
    expect(scrollRegion).toHaveAttribute('tabindex', '0');
    scrollRegion.focus();
    scrollRegion.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(scrollRegion.scrollLeft).toBe(48);

    rerender(<LeverBalanceAnimation {...baseProps} params={{ leftForce: 15, leftArm: 2, rightForce: 30, rightArm: 0.5 }} />);
    expect(screen.getByRole('img', { name: /左侧逆时针力矩 30 牛米.*右侧顺时针力矩 15 牛米.*净力矩 \+15 N·m，逆时针转动趋势/ })).toBeInTheDocument();
    expect(screen.getByTestId('lever-balance-readout')).toHaveTextContent('+15 N·m');
  });

  it('动滑轮动画联动拉力、双倍绳长和理想功，并用进度展示讲解步骤', () => {
    const { rerender } = render(<MovablePulleyAnimation {...baseProps} progress={0} params={{ weight: 40, height: 0.6 }} />);
    expect(screen.getByTestId('movable-pulley-readout')).toHaveTextContent('20 N');
    expect(screen.getByTestId('movable-pulley-readout')).toHaveTextContent('1.2 m');
    expect(screen.getByTestId('movable-pulley-readout')).toHaveTextContent('24 J');
    expect(screen.getByRole('img', { name: /拉力 F=20 牛，绳端需向下拉 1.2 米.*理想效率 100%/ })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: '动滑轮图形，可用左右方向键横向查看' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByTestId('movable-pulley-step')).toHaveTextContent('讲解步骤 1/4');

    rerender(<MovablePulleyAnimation {...baseProps} progress={1} params={{ weight: 100, height: 1 }} />);
    expect(screen.getByTestId('movable-pulley-readout')).toHaveTextContent('50 N');
    expect(screen.getByTestId('movable-pulley-readout')).toHaveTextContent('2 m');
    expect(screen.getByTestId('movable-pulley-readout')).toHaveTextContent('100 J');
    expect(screen.getByTestId('movable-pulley-step')).toHaveTextContent('讲解步骤 4/4');
  });

  it('胡克定律动画联动位移、恢复力符号、方向箭头与线性图像', () => {
    const { rerender } = render(<HookesLawAnimation {...baseProps} progress={1} params={{ springConstantNPerM: 40, displacementM: 0.05 }} />);
    expect(screen.getByRole('img', { name: /劲度系数 40 牛每米，当前位移 \+0\.050 米，弹簧恢复力 −2\.0 牛，方向向左/ })).toBeInTheDocument();
    expect(screen.getByTestId('hookes-law-readout')).toHaveTextContent('−2.0 N · 向左');
    expect(screen.getByTestId('hookes-law-equation')).toHaveTextContent('Fₛ = −kx = −40 N/m × +0.050 m = −2.0 N');
    expect(screen.getByTestId('hookes-law-graph-line')).toBeInTheDocument();
    const leftArrow = screen.getByTestId('hookes-law-force-arrow');
    expect(Number(leftArrow.getAttribute('x2'))).toBeLessThan(Number(leftArrow.getAttribute('x1')));

    rerender(<HookesLawAnimation {...baseProps} progress={1} params={{ springConstantNPerM: 60, displacementM: -0.05 }} />);
    expect(screen.getByTestId('hookes-law-readout')).toHaveTextContent('+3.0 N · 向右');
    const rightArrow = screen.getByTestId('hookes-law-force-arrow');
    expect(Number(rightArrow.getAttribute('x2'))).toBeGreaterThan(Number(rightArrow.getAttribute('x1')));

    rerender(<HookesLawAnimation {...baseProps} progress={1} params={{ springConstantNPerM: 60, displacementM: 0 }} />);
    expect(screen.getByTestId('hookes-law-readout')).toHaveTextContent('0.0 N · 为零');
    expect(screen.queryByTestId('hookes-law-force-arrow')).not.toBeInTheDocument();
  });
});
