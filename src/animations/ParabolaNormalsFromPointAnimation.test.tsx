import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ParabolaNormalsFromPointAnimation from './ParabolaNormalsFromPointAnimation';

const base = { params: { p: 3, h: 9, k: 0 }, progress: 0, quality: 'medium' as const };

describe('ParabolaNormalsFromPointAnimation', () => {
  it('starts with the curve and Q, then reveals all three normal lines at 100%', () => {
    const { container, rerender } = render(<ParabolaNormalsFromPointAnimation {...base} />);
    expect(screen.getByRole('img', { name: /Q=\(9,0\).*3 条.*已显示 0 条/ })).toBeInTheDocument();
    expect(container.querySelectorAll('[data-testid^="parabola-normals-point-line-"]')).toHaveLength(0);
    expect(container.querySelectorAll('[data-testid^="parabola-normals-point-contact-"]')).toHaveLength(0);
    rerender(<ParabolaNormalsFromPointAnimation {...base} progress={1} />);
    expect(screen.getByText('3/3 条法线已显示')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-testid^="parabola-normals-point-line-"]')).toHaveLength(3);
    expect(container.querySelectorAll('[data-testid^="parabola-normals-point-contact-"]')).toHaveLength(3);
  });

  it('reveals one normal per progress stage without changing the model count', () => {
    const { container, rerender } = render(<ParabolaNormalsFromPointAnimation {...base} progress={0.25} />);
    expect(container.querySelectorAll('[data-testid^="parabola-normals-point-line-"]')).toHaveLength(1);
    rerender(<ParabolaNormalsFromPointAnimation {...base} progress={0.5} />);
    expect(container.querySelectorAll('[data-testid^="parabola-normals-point-line-"]')).toHaveLength(2);
    expect(screen.getByText('3 条；三次方程根的代数重数总计 3（含复根）')).toBeInTheDocument();
  });

  it('marks triple and double roots without multiplying line count', () => {
    const { rerender } = render(<ParabolaNormalsFromPointAnimation {...base} progress={1} params={{ p: 3, h: 6, k: 0 }} />);
    expect(screen.getByText('1 条；三次方程根的代数重数总计 3（含复根）')).toBeInTheDocument();
    rerender(<ParabolaNormalsFromPointAnimation {...base} progress={1} params={{ p: 1, h: 5, k: 2 }} />);
    expect(screen.getByText('2 条；三次方程根的代数重数总计 3（含复根）')).toBeInTheDocument();
    expect(screen.getByText(/（2重）/)).toBeInTheDocument();
  });

  it.each([2 - 1e-12, 2 + 1e-12])('marks both sides of a near-double boundary as estimates in text and SVG aria (%s)', (k) => {
    const { container } = render(<ParabolaNormalsFromPointAnimation {...base} params={{ p: 1, h: 5, k }} />);
    const readout = screen.getByTestId('parabola-normals-point-readout');
    const svg = container.querySelector('svg')!;
    expect(readout).toHaveTextContent(/Δ\s*=\s*[−-\d.]+e[−-\d]+（接近重根，数值分类不确定）/);
    expect(readout).toHaveTextContent(/约 \d+ 条（数值估计，精确分类不确定）/);
    expect(readout).toHaveTextContent(/法线 1（数值估计）.*t≈/);
    expect(svg.getAttribute('aria-label')).toMatch(/判别式 [−-\d.]+e[−-\d]+（接近重根，数值分类不确定）/);
    expect(svg.getAttribute('aria-label')).toMatch(/约 \d+ 条（数值估计，精确分类不确定）不同实法线/);
  });

  it('keeps Q and every contact point inside the SVG viewport for the full demo range', () => {
    const { container } = render(<ParabolaNormalsFromPointAnimation {...base} progress={1} params={{ p: 1, h: 16, k: -12 }} />);
    const svg = container.querySelector('svg')!;
    const inView = (selector: string) => [...container.querySelectorAll<SVGElement>(selector)].every((element) => {
      const x = Number(element.getAttribute('cx'));
      const y = Number(element.getAttribute('cy'));
      return x >= 30 && x <= 650 && y >= 28 && y <= 430;
    });
    expect(inView('[data-testid="parabola-normals-point-q"]')).toBe(true);
    expect(inView('[data-testid^="parabola-normals-point-contact-"]')).toBe(true);
    expect(svg.getAttribute('aria-label')).toContain('已显示 3 条');
  });
});
