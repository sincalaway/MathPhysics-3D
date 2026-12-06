import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorParallelPlateCapacitorAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.25, quality: 'medium' };

describe('高级物理：平行板电容器', () => {
  it('使用默认参数渲染 SI 模型换算后的读数', () => {
    render(<Animation {...base} />);
    expect(screen.getByTestId('senior-parallel-plate-capacitor-2d')).toBeInTheDocument();
    expect(screen.getByTestId('capacitor-capacitance')).toHaveTextContent('885.419 pF');
    expect(screen.getByTestId('capacitor-charge')).toHaveTextContent('8.854 nC');
    expect(screen.getByTestId('capacitor-energy')).toHaveTextContent('44.271 nJ');
    expect(screen.getByTestId('capacitor-field')).toHaveTextContent('10000.000 V/m');
  });

  it('零电压不显示正负号和电场箭头，并把场强显示为零', () => {
    const { container } = render(<Animation {...base} params={{ voltageV: 0 }} />);
    expect(screen.getByTestId('capacitor-field')).toHaveTextContent('0 V/m');
    expect(screen.getByRole('img')).toHaveAccessibleName(/电场为零，无极板电荷/);
    expect(screen.getByTestId('capacitor-positive-plate')).toHaveAttribute('fill', '#8492a3');
    expect(screen.getByTestId('capacitor-negative-plate')).toHaveAttribute('fill', '#8492a3');
    expect(container.querySelector('[data-testid="capacitor-positive-sign"]')).not.toBeInTheDocument();
    expect(container.querySelector('[data-testid="capacitor-negative-sign"]')).not.toBeInTheDocument();
    expect(container.querySelectorAll('[data-testid="capacitor-field-arrow"]')).toHaveLength(0);
    expect(screen.getByText(/V=0：无电荷符号与电场箭头/)).toBeInTheDocument();
  });

  it('面积、间距和电压联动，并把电场方向固定为正板到负板', () => {
    const { container } = render(<Animation {...base} params={{ areaM2: 0.2, separationMm: 2, voltageV: 20 }} />);
    expect(screen.getByTestId('capacitor-capacitance')).toHaveTextContent('885.419 pF');
    expect(screen.getByTestId('capacitor-charge')).toHaveTextContent('17.708 nC');
    expect(screen.getByTestId('capacitor-energy')).toHaveTextContent('177.084 nJ');
    expect(screen.getByTestId('capacitor-field')).toHaveTextContent('10000.000 V/m');
    expect(container.querySelectorAll('[data-testid="capacitor-field-arrow"]')).toHaveLength(4);
    expect(screen.getByRole('img')).toHaveAccessibleName(/电场从正板指向负板/);
    expect(container.querySelector('.capacitor-field-lines line')?.getAttribute('x1')).toBe('268');
    expect(container.querySelector('.capacitor-field-lines line')?.getAttribute('x2')).toBe('296');
  });

  it('progress 变化不改变静态读数', () => {
    const first = render(<Animation {...base} progress={0} />);
    const initial = screen.getByTestId('capacitor-energy').textContent;
    first.unmount();
    render(<Animation {...base} progress={1} />);
    expect(screen.getByTestId('capacitor-energy')).toHaveTextContent(initial ?? '');
    expect(screen.getByText(/无需播放进度/)).toBeInTheDocument();
  });
});
