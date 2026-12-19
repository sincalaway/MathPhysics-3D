import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ComptonScatteringAnimation } from './ComptonScatteringAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('康普顿散射专属交互动画', () => {
  it('默认参数显示波长位移、光子能量、电子动能与反冲方向', () => {
    render(<ComptonScatteringAnimation {...base} />);
    const stage = screen.getByTestId('compton-scattering-stage');
    expect(stage).toHaveAttribute('data-wavelength-shift-pm', '2.4263102354');
    expect(stage).toHaveAttribute('data-scattered-wavelength-pm', '73.4263102354');
    expect(stage).toHaveAttribute('data-electron-kinetic-energy-ev', '577.03561003');
    expect(stage).toHaveAttribute('data-electron-recoil-angle-deg', '-44.03754198');
    expect(screen.getByTestId('compton-scattered-photon')).toBeInTheDocument();
    expect(screen.getByTestId('compton-recoil-electron')).toBeInTheDocument();
    expect(screen.getByTestId('compton-momentum-components')).toBeInTheDocument();
    expect(screen.getByTestId('compton-readouts')).toHaveTextContent('2.4263 pm');
    expect(screen.getByTestId('compton-readouts')).toHaveTextContent('577.036 eV');
    expect(screen.getByRole('img')).toHaveAccessibleName(/初始静止自由电子的康普顿散射示意/);
    expect(screen.getByText(/假设电子初始静止/)).toBeInTheDocument();
  });

  it('前向散射不画电子反冲，背散射时电子沿 +x 方向', () => {
    const { rerender } = render(<ComptonScatteringAnimation {...base} params={{ scatteringAngleDeg: 0 }} />);
    expect(screen.getByTestId('compton-scattering-stage')).toHaveAttribute('data-wavelength-shift-pm', '0.0000000000');
    expect(screen.queryByTestId('compton-recoil-electron')).not.toBeInTheDocument();
    expect(screen.getByText('θ=0°：无波长位移与电子反冲')).toBeInTheDocument();
    expect(screen.getByTestId('compton-readouts')).toHaveTextContent('未定义');
    expect(screen.getByTestId('compton-explanation')).toHaveTextContent('无反冲，方向未定义');
    expect(screen.getByRole('img')).toHaveAccessibleName(/无反冲，方向未定义/);

    rerender(<ComptonScatteringAnimation {...base} params={{ scatteringAngleDeg: 180 }} />);
    expect(screen.getByTestId('compton-scattering-stage')).toHaveAttribute('data-wavelength-shift-pm', '4.8526204708');
    expect(screen.getByTestId('compton-recoil-electron')).toBeInTheDocument();
    expect(screen.getByTestId('compton-scattering-stage')).toHaveAttribute('data-electron-recoil-angle-deg', '0.00000000');
    expect(screen.getByTestId('compton-explanation')).toHaveTextContent('电子沿 +x 方向反冲');
  });

  it('讲解进度逐步揭示散射光子和反冲分量，且不代表真实时间', () => {
    const { rerender } = render(<ComptonScatteringAnimation {...base} progress={0} />);
    expect(screen.queryByTestId('compton-scattered-photon')).not.toBeInTheDocument();
    expect(screen.queryByTestId('compton-recoil-electron')).not.toBeInTheDocument();
    expect(screen.getByText(/讲解进度只切换说明，不代表真实时间/)).toBeInTheDocument();

    rerender(<ComptonScatteringAnimation {...base} progress={0.25} />);
    expect(screen.getByTestId('compton-scattered-photon')).toBeInTheDocument();
    expect(screen.queryByTestId('compton-recoil-electron')).not.toBeInTheDocument();
    rerender(<ComptonScatteringAnimation {...base} progress={0.5} />);
    expect(screen.getByTestId('compton-recoil-electron')).toBeInTheDocument();
    expect(screen.queryByTestId('compton-momentum-components')).not.toBeInTheDocument();
    rerender(<ComptonScatteringAnimation {...base} progress={0.75} />);
    expect(screen.getByTestId('compton-momentum-components')).toBeInTheDocument();
  });

  it('参数变化会同步更新出射波长和电子反冲能量', () => {
    const { rerender } = render(<ComptonScatteringAnimation {...base} params={{ incidentWavelengthPm: 71, scatteringAngleDeg: 90 }} />);
    const stage = screen.getByTestId('compton-scattering-stage');
    const initialEnergy = stage.getAttribute('data-electron-kinetic-energy-ev');
    rerender(<ComptonScatteringAnimation {...base} params={{ incidentWavelengthPm: 80, scatteringAngleDeg: 120 }} />);
    expect(stage).toHaveAttribute('data-scattering-angle-deg', '120.00000000');
    expect(stage.getAttribute('data-electron-kinetic-energy-ev')).not.toBe(initialEnergy);
    expect(screen.getByTestId('compton-readouts')).toHaveTextContent(/keV\/c/);
    expect(stage).not.toHaveAttribute('aria-live');
  });
});
