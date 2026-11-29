import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ArchimedesBuoyancyAnimation from './ArchimedesBuoyancyAnimation';
import DensityMeasurementAnimation from './DensityMeasurementAnimation';
import OhmsLawAnimation from './OhmsLawAnimation';
import PlaneMirrorReflectionAnimation from './PlaneMirrorReflectionAnimation';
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
});
