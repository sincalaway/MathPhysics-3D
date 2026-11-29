import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ObjectBuoyancyConditionAnimation from './ObjectBuoyancyConditionAnimation';

const renderAnimation = (params: Record<string, number>, progress = 0) => render(
  <ObjectBuoyancyConditionAnimation params={params} progress={progress} quality="medium" />,
);

describe('ObjectBuoyancyConditionAnimation', () => {
  it('显示完全浸没默认值、两力、净力和上浮初始趋势', () => {
    renderAnimation({ fluidDensity: 1000, objectDensity: 800, volumeLiters: 2 });
    const readout = screen.getByTestId('buoyancy-condition-readout');
    expect(readout).toHaveTextContent('1000 kg/m³');
    expect(readout).toHaveTextContent('800 kg/m³');
    expect(readout).toHaveTextContent('2.0 L');
    expect(readout).toHaveTextContent('19.60 N');
    expect(readout).toHaveTextContent('15.68 N');
    expect(readout).toHaveTextContent('+3.92 N · 向上');
    expect(screen.getByTestId('buoyancy-condition-step')).toHaveTextContent('① 确认完全浸没');
    expect(screen.getByRole('img', { name: /浮力 19.60 牛，物重 15.68 牛，合力 \+3.92 牛/ })).toBeInTheDocument();
  });

  it('参数联动到下沉；讲解进度推进力箭头与初始趋势', () => {
    renderAnimation({ fluidDensity: 800, objectDensity: 1200, volumeLiters: 0.5 }, 0.8);
    const readout = screen.getByTestId('buoyancy-condition-readout');
    expect(readout).toHaveTextContent('3.92 N');
    expect(readout).toHaveTextContent('5.88 N');
    expect(readout).toHaveTextContent('-1.96 N · 向下');
    expect(screen.getByTestId('buoyancy-condition-step')).toHaveTextContent('④ 判断合力与初始加速度');
    expect(screen.getByText('密度关系：ρ液 < ρ物')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /下沉趋势/ })).toBeInTheDocument();
  });

  it('密度相等时显示中性和零净力，不把进度当成物理时间', () => {
    renderAnimation({ fluidDensity: 1000, objectDensity: 1000, volumeLiters: 2 }, 1);
    expect(screen.getByTestId('buoyancy-condition-readout')).toHaveTextContent('0.00 N · 为零');
    expect(screen.getByText('密度关系：ρ液 = ρ物')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /中性（初始加速度为零）/ })).toBeInTheDocument();
    expect(screen.getByText(/讲解进度只切换说明步骤，不代表物理时间/)).toBeInTheDocument();
  });

  it('提供可聚焦的具名受力图区域以便键盘查看', () => {
    renderAnimation({ fluidDensity: 1000, objectDensity: 800, volumeLiters: 2 });
    const region = screen.getByRole('region', { name: /可横向滚动.*左右方向键查看/ });
    expect(region).toHaveAttribute('tabindex', '0');
  });
});
