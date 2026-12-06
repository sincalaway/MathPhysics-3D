import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import StandingWaveStringAnimation from './StandingWaveStringAnimation';
const renderAnimation = (params: Record<string, number>, progress = 0.25) => render(<StandingWaveStringAnimation params={{ lengthM: 1, tensionN: 40, linearDensityKgPerM: 0.01, amplitudeM: 0.0005, mode: 2, ...params }} progress={progress} quality="medium" />);
describe('两端固定均匀弦驻波动画', () => {
  it('显示模式、波速、波长、频率和 2A 说明', () => {
    renderAnimation({});
    expect(screen.getByTestId('standing-wave-readouts')).toHaveTextContent('模式 n2');
    expect(screen.getByTestId('standing-wave-readouts')).toHaveTextContent('63.2456 m/s');
    expect(screen.getByTestId('standing-wave-readouts')).toHaveTextContent('1.0000 m');
    expect(screen.getByTestId('standing-wave-readouts')).toHaveTextContent('0.0010 m = 2A');
    expect(screen.getByText(/行波振幅 A；腹最大振幅 2A/)).toBeInTheDocument();
    expect(screen.getByText(/纵向每米绘为 45000 个图形单位/)).toBeInTheDocument();
    expect(screen.getByText(/腹 x=0.25m/)).toBeInTheDocument();
  });
  it('模式变化时节点和腹点数量正确，且固定端节点存在', () => {
    renderAnimation({ mode: 4 });
    expect(screen.getAllByTestId('standing-wave-node')).toHaveLength(5);
    expect(screen.getAllByTestId('standing-wave-antinode')).toHaveLength(4);
    expect(screen.getByRole('img', { name: /第 4 模驻波/ })).toBeInTheDocument();
  });
  it('零振幅仍渲染节点结构并显示零腹振幅', () => {
    renderAnimation({ amplitudeM: 0 }, 1);
    expect(screen.getByTestId('standing-wave-readouts')).toHaveTextContent('0.0000 m = 2A');
    expect(screen.getAllByTestId('standing-wave-node')).toHaveLength(3);
    expect(screen.getByText(/A=0 时弦静止/)).toBeInTheDocument();
  });
});
