import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorParallelPlateFieldEnergyDensityAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.25, quality: 'medium' };

describe('高级物理：平行板间电场能量密度', () => {
  it('使用默认参数呈现 E、u_E、板间体积与总能量', () => {
    render(<Animation {...base} />);
    expect(screen.getByTestId('senior-parallel-plate-field-energy-density-2d')).toBeInTheDocument();
    expect(screen.getByTestId('field-energy-field')).toHaveTextContent('10 kV/m');
    expect(screen.getByTestId('field-energy-density')).toHaveTextContent('0.443 mJ/m³');
    expect(screen.getByTestId('field-energy-volume')).toHaveTextContent('100 cm³');
    expect(screen.getByTestId('field-energy-total')).toHaveTextContent('44.271 nJ');
    expect(screen.getByRole('img')).toHaveAccessibleName(/u_E=0\.443 mJ\/m³/);
    expect(screen.getAllByTestId('field-energy-arrow')).toHaveLength(4);
  });

  it('参数联动体现 u_E 与 E²、U 与板间体积的关系', () => {
    const { rerender } = render(<Animation {...base} params={{ areaM2: 0.2, separationMm: 2, voltageV: 20 }} />);
    expect(screen.getByTestId('field-energy-field')).toHaveTextContent('10 kV/m');
    expect(screen.getByTestId('field-energy-density')).toHaveTextContent('0.443 mJ/m³');
    expect(screen.getByTestId('field-energy-volume')).toHaveTextContent('400 cm³');
    expect(screen.getByTestId('field-energy-total')).toHaveTextContent('177.084 nJ');
    rerender(<Animation {...base} params={{ areaM2: 0.1, separationMm: 2, voltageV: 20 }} />);
    expect(screen.getByTestId('field-energy-density')).toHaveTextContent('0.443 mJ/m³');
    expect(screen.getByTestId('field-energy-total')).toHaveTextContent('88.542 nJ');
  });

  it('零电压时场能密度和总能量为零，不画电场箭头或电荷符号', () => {
    const { container } = render(<Animation {...base} params={{ voltageV: 0 }} />);
    expect(screen.getByTestId('field-energy-field')).toHaveTextContent('0 kV/m');
    expect(screen.getByTestId('field-energy-density')).toHaveTextContent('0 mJ/m³');
    expect(screen.getByTestId('field-energy-total')).toHaveTextContent('0 nJ');
    expect(screen.getByRole('img')).toHaveAccessibleName(/零电压时场能量为零/);
    expect(container.querySelectorAll('[data-testid="field-energy-arrow"]')).toHaveLength(0);
    expect(container.querySelector('[data-testid="field-energy-positive-sign"]')).not.toBeInTheDocument();
    expect(container.querySelector('[data-testid="field-energy-negative-sign"]')).not.toBeInTheDocument();
    expect(screen.getByText(/V=0：E、u_E 与 U 均为零/)).toBeInTheDocument();
  });

  it('进度变化不改变静态公式读数', () => {
    const first = render(<Animation {...base} progress={0} />);
    const initial = screen.getByTestId('field-energy-total').textContent;
    first.unmount();
    render(<Animation {...base} progress={1} />);
    expect(screen.getByTestId('field-energy-total')).toHaveTextContent(initial ?? '');
    expect(screen.getByText(/无需播放进度/)).toBeInTheDocument();
  });
});
