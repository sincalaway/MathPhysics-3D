import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorAcGeneratorAnimation from './SeniorAcGeneratorAnimation';

const params = { turns: 20, fieldMagnitudeT: 0.5, areaM2: 0.02, angularVelocityRadPerS: 10, resistanceOhm: 5 };

function stage() {
  return screen.getByTestId('senior-ac-generator-2d');
}

describe('交流发电机专属SVG动画', () => {
  it('以四分之一周期读数和同步波形展示正峰值', () => {
    render(<SeniorAcGeneratorAnimation params={params} progress={0.25} quality="high" />);
    expect(stage()).toHaveAttribute('data-angle-rad', '1.570796');
    expect(stage()).toHaveAttribute('data-time-s', '0.157080');
    expect(stage()).toHaveAttribute('data-flux-wb', '0.000000');
    expect(stage()).toHaveAttribute('data-emf-v', '2.000000');
    expect(stage()).toHaveAttribute('data-current-a', '0.400000');
    expect(stage()).toHaveAttribute('data-current-direction', 'positive');
    expect(screen.getByTestId('ac-generator-coil')).toBeInTheDocument();
    expect(screen.getByTestId('ac-generator-emf-curve')).toBeInTheDocument();
    expect(screen.getByTestId('ac-generator-emf-point')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /理想交流发电机示意/ })).toBeInTheDocument();
  });

  it('四分之三周期显示反向电动势与负载电流', () => {
    render(<SeniorAcGeneratorAnimation params={params} progress={0.75} quality="high" />);
    expect(stage()).toHaveAttribute('data-angle-rad', '4.712389');
    expect(stage()).toHaveAttribute('data-emf-v', '-2.000000');
    expect(stage()).toHaveAttribute('data-current-a', '-0.400000');
    expect(stage()).toHaveAttribute('data-current-direction', 'negative');
  });

  it('零磁场时磁通、电动势和电流均为零', () => {
    render(<SeniorAcGeneratorAnimation params={{ ...params, fieldMagnitudeT: 0 }} progress={0.25} quality="high" />);
    expect(stage()).toHaveAttribute('data-flux-wb', '0.000000');
    expect(stage()).toHaveAttribute('data-emf-v', '0.000000');
    expect(stage()).toHaveAttribute('data-current-direction', 'none');
  });

  it('零角速度时保留初始磁通但不伪造时间或周期', () => {
    render(<SeniorAcGeneratorAnimation params={{ ...params, angularVelocityRadPerS: 0 }} progress={0.75} quality="high" />);
    expect(stage()).toHaveAttribute('data-time-s', 'none');
    expect(stage()).toHaveAttribute('data-period-s', 'none');
    expect(stage()).toHaveAttribute('data-angle-rad', '0.000000');
    expect(stage()).toHaveAttribute('data-flux-wb', '0.010000');
    expect(stage()).toHaveAttribute('data-emf-v', '0.000000');
    expect(screen.getByTestId('ac-generator-flux-curve')).toHaveAttribute('d', 'M445 94.00 L773 94.00');
    expect(screen.getByText('静止线圈磁通 Φ=0.0100 Wb')).toBeInTheDocument();
    expect(screen.getByText('静止时电动势 ε=0 V')).toBeInTheDocument();
    expect(screen.getByText('无周期')).toBeInTheDocument();
    expect(screen.queryByText('T')).not.toBeInTheDocument();
    expect(stage()).toHaveTextContent('无周期且时间不由进度定义');
  });
});
