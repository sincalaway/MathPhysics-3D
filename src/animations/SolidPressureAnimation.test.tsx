import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SolidPressureAnimation from './SolidPressureAnimation';

const renderAnimation = (params: Record<string, number>, progress = 0) => render(
  <SolidPressureAnimation params={params} progress={progress} quality="medium" />,
);

describe('SolidPressureAnimation', () => {
  it('显示力、面积换算、平均压强和面积加倍的比较', () => {
    renderAnimation({ normalForce: 60, contactArea: 20 });
    const readout = screen.getByTestId('solid-pressure-readout');
    expect(readout).toHaveTextContent('60 N');
    expect(readout).toHaveTextContent('20 cm²');
    expect(readout).toHaveTextContent('30,000 Pa');
    expect(screen.getByText('S = 20 cm² = 0.0020 m²')).toBeInTheDocument();
    expect(screen.getByText('平均压强 = 15,000 Pa')).toBeInTheDocument();
    expect(screen.getByTestId('solid-pressure-step')).toHaveTextContent('讲解步骤 1/3');
    expect(screen.getByRole('region', { name: /左右方向键横向查看/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /平均压强 30,000 帕.*面积加倍后，平均压强为 15,000 帕/ })).toBeInTheDocument();
  });

  it('力或面积变化后同步更新公式读数，进度只推进解释步骤', () => {
    renderAnimation({ normalForce: 80, contactArea: 40 }, 0.7);
    expect(screen.getByTestId('solid-pressure-readout')).toHaveTextContent('20,000 Pa');
    expect(screen.getByTestId('solid-pressure-step')).toHaveTextContent('讲解步骤 3/3');
    expect(screen.getByRole('img', { name: /垂直压力 80 牛，实际接触面积 40 平方厘米.*平均压强 20,000 帕/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /局部压强分布未模拟/ })).toBeInTheDocument();
  });

  it('聚焦图形区域后可用方向键横向查看', () => {
    renderAnimation({ normalForce: 60, contactArea: 20 });
    const region = screen.getByRole('region', { name: /左右方向键横向查看/ });
    fireEvent.keyDown(region, { key: 'ArrowRight' });
    expect(region.scrollLeft).toBe(48);
    fireEvent.keyDown(region, { key: 'ArrowLeft' });
    expect(region.scrollLeft).toBe(0);
  });
});
