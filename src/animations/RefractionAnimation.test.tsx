import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RefractionAnimation from './RefractionAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('光的折射专属 SVG 动画', () => {
  it('显示默认空气到水折射角、法线和第一讲解步骤', () => {
    render(<RefractionAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /入射角相对法线 45\.00 度，折射角相对法线 32\.04 度/ })).toBeInTheDocument();
    expect(screen.getByTestId('refraction-readout')).toHaveTextContent('32.04°');
    expect(screen.getByTestId('refraction-step')).toHaveTextContent('第 1 步 / 3');
    expect(screen.getByText('法线')).toBeInTheDocument();
  });
  it('参数联动并在进度末尾显示第三步', () => {
    render(<RefractionAnimation {...baseProps} progress={1} params={{ n1: 1.5, n2: 1, incidentAngle: 30 }} />);
    expect(screen.getByTestId('refraction-readout')).toHaveTextContent('48.59°');
    expect(screen.getByTestId('refraction-step')).toHaveTextContent('第 3 步 / 3');
  });
  it('全反射时不显示伪造折射角而显示清楚条件', () => {
    render(<RefractionAnimation {...baseProps} params={{ n1: 1.5, n2: 1, incidentAngle: 60 }} />);
    expect(screen.getByTestId('refraction-condition')).toHaveTextContent('发生全反射；本批不模拟反射光');
    expect(screen.getByTestId('refraction-readout')).toHaveTextContent('—');
    expect(screen.getByRole('img', { name: /发生全反射/ })).toBeInTheDocument();
  });
  it.each([
    [0, 0, 1, 1.5, 310, 20, 310, 250],
    [45, 32.036723, 1, 1.333, 310 - 115 * Math.sin(Math.PI / 4), 135 - 115 * Math.cos(Math.PI / 4), 310 + 115 * Math.sin(32.036723 * Math.PI / 180), 135 + 115 * Math.cos(32.036723 * Math.PI / 180)],
    [Math.asin(1 / 1.5) * 180 / Math.PI, 90, 1.5, 1, 310 - 115 * Math.sin(Math.asin(1 / 1.5)), 135 - 115 * Math.cos(Math.asin(1 / 1.5)), 425, 135],
  ])('以 (310,135) 为交点绘制 %s° 入射和 %s° 折射方向', (incident, _refracted, n1, n2, incomingX, incomingY, outgoingX, outgoingY) => {
    render(<RefractionAnimation {...baseProps} params={{ n1, n2, incidentAngle: incident }} />);
    const rays = screen.getByRole('img').querySelectorAll<SVGLineElement>('.refraction-ray');
    const incoming = rays[0];
    expect(Number(incoming.getAttribute('x2'))).toBe(310);
    expect(Number(incoming.getAttribute('y2'))).toBe(135);
    expect(Number(incoming.getAttribute('x1'))).toBeCloseTo(incomingX, 5);
    expect(Number(incoming.getAttribute('y1'))).toBeCloseTo(incomingY, 5);
    if (incident < 89.999) {
      const outgoing = rays[1];
      expect(Number(outgoing.getAttribute('x1'))).toBe(310);
      expect(Number(outgoing.getAttribute('y1'))).toBe(135);
      expect(Number(outgoing.getAttribute('x2'))).toBeCloseTo(outgoingX, 5);
      expect(Number(outgoing.getAttribute('y2'))).toBeCloseTo(outgoingY, 5);
    }
  });
});
