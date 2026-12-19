import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorIdealRlEnergizingAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: { resistanceOhm: 4, inductanceH: 2, sourceVoltageV: 12 }, progress: 0, quality: 'medium' };

describe('高中物理：理想串联 RL 通电动画', () => {
  it('接通瞬间显示 I=0、V_L=ε 和零电感储能', () => {
    render(<Animation {...base} progress={0} />);
    expect(screen.getByTestId('senior-ideal-rl-energizing-2d')).toBeInTheDocument();
    expect(screen.getByTestId('rl-time')).toHaveTextContent('0.000 s = 0.00τ');
    expect(screen.getByTestId('rl-current')).toHaveTextContent('0 A');
    expect(screen.getByTestId('rl-resistor-voltage')).toHaveTextContent('0 V');
    expect(screen.getByTestId('rl-inductor-voltage')).toHaveTextContent('12.000 V');
    expect(screen.getByTestId('rl-induced-emf')).toHaveTextContent('−12.000 V');
    expect(screen.getByTestId('rl-inductor-energy')).toHaveTextContent('0 J');
    expect(screen.queryByTestId('rl-current-arrow')).not.toBeInTheDocument();
  });

  it('电源、R、电感与回线形成单一串联路径，展示归一化I和V_L曲线', () => {
    render(<Animation {...base} progress={0} />);
    const stage = screen.getByTestId('senior-ideal-rl-energizing-2d');
    expect(stage.querySelector('[data-testid="rl-inductor-coil"]')).toBeInTheDocument();
    expect(stage.querySelector('[data-testid="rl-current-curve"]')).toBeInTheDocument();
    expect(stage.querySelector('[data-testid="rl-voltage-curve"]')).toBeInTheDocument();
    expect(stage.querySelector('[data-testid="rl-wire-bypass"]')).toBeNull();
    expect(screen.getByRole('img')).toHaveAccessibleName(/理想串联RL通电/);
  });

  it('progress=0.2 映射为 1τ，并满足KVL与功率平衡', () => {
    render(<Animation {...base} progress={0.2} />);
    const stage = screen.getByTestId('senior-ideal-rl-energizing-2d');
    expect(screen.getByTestId('rl-time')).toHaveTextContent('0.500 s = 1.00τ');
    expect(screen.getByTestId('rl-time-constant')).toHaveTextContent('0.500 s');
    expect(screen.getByTestId('rl-current')).toHaveTextContent('1.896 A');
    expect(screen.getByTestId('rl-resistor-voltage')).toHaveTextContent('7.585 V');
    expect(screen.getByTestId('rl-inductor-voltage')).toHaveTextContent('4.415 V');
    expect(screen.getByTestId('rl-induced-emf')).toHaveTextContent('−4.415 V');
    expect(screen.getByTestId('rl-inductor-energy')).toHaveTextContent('3.596 J');
    expect(stage).toHaveAttribute('data-power-balance-error-w', '0.000000000');
    expect(screen.getByTestId('rl-current-arrow')).toBeInTheDocument();
  });

  it('progress=1 明确显示 5τ 的近似稳态而非精确终值', () => {
    render(<Animation {...base} progress={1} />);
    const stage = screen.getByTestId('senior-ideal-rl-energizing-2d');
    expect(screen.getByTestId('rl-time')).toHaveTextContent('2.500 s = 5.00τ');
    expect(screen.getByTestId('rl-current')).toHaveTextContent('2.980 A');
    expect(screen.getByTestId('rl-inductor-voltage')).toHaveTextContent('0.081 V');
    expect(screen.getByTestId('rl-inductor-energy')).toHaveTextContent('8.879 J');
    expect(stage).toHaveAttribute('data-current-fraction', '0.993262053');
    expect(screen.getByText(/5τ 时电流约为稳态值的 99.326%/)).toBeInTheDocument();
  });

  it('改变R、L和电源会联动时间常数与读数，缺少参数时使用默认值', () => {
    render(<Animation {...base} params={{ resistanceOhm: 8, inductanceH: 2, sourceVoltageV: 24 }} progress={0.2} />);
    expect(screen.getByTestId('rl-time-constant')).toHaveTextContent('0.250 s');
    expect(screen.getByTestId('rl-time')).toHaveTextContent('0.250 s = 1.00τ');
    expect(screen.getByTestId('rl-current')).toHaveTextContent('1.896 A');
    expect(screen.getByTestId('rl-inductor-voltage')).toHaveTextContent('8.829 V');
    render(<Animation params={{}} progress={0} quality="medium" />);
    expect(screen.getAllByTestId('rl-time-constant')[1]).toHaveTextContent('0.500 s');
  });
});
