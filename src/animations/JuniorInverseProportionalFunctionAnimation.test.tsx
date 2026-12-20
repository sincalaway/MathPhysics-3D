import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorInverseProportionalFunctionAnimation, { sampleInverseBranchPath } from './JuniorInverseProportionalFunctionAnimation';

describe('JuniorInverseProportionalFunctionAnimation', () => {
  it('renders linked point, quadrants, asymptotes and accessibility text', () => {
    render(<JuniorInverseProportionalFunctionAnimation params={{ k: 2, x: 2 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('junior-inverse-proportional-function-stage')).toHaveAttribute('role', 'region');
    expect(screen.getByRole('img').getAttribute('aria-label')).toMatch(/渐近线.*不与坐标轴相交/);
    expect(screen.getByTestId('junior-inverse-proportional-function-readout')).toHaveTextContent('(2, 1)');
    expect(screen.getByTestId('junior-inverse-proportional-function-readout')).toHaveTextContent('第一象限');
  });
  it('renders two separate branches with parameter-dependent sampled geometry', () => {
    const positive = sampleInverseBranchPath(2, 1);
    const negative = sampleInverseBranchPath(-2, 1);
    expect(positive).not.toBe(negative);
    expect(positive).toContain('M ');
    expect(positive).toContain(' L ');
    render(<JuniorInverseProportionalFunctionAnimation params={{ k: 2, x: 6 }} progress={1} quality="medium" />);
    const paths = screen.getAllByTestId(/junior-inverse-proportional-function-branch/);
    expect(paths).toHaveLength(2);
    expect(paths[0].getAttribute('d')).toBe(sampleInverseBranchPath(2, 1));
    expect(paths[1].getAttribute('d')).toBe(sampleInverseBranchPath(2, -1));
    expect(paths[0].getAttribute('d')).not.toContain('C');
  });
  it('samples both real branches to the window edge and contains every allowed point', () => {
    const nonzero = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];
    for (const k of nonzero) {
      for (const sign of [-1, 1] as const) {
        const path = sampleInverseBranchPath(k, sign);
        const pairs = [...path.matchAll(/[ML]\s+(-?\d+\.\d+)\s+(-?\d+\.\d+)/g)]
          .map((match) => [(Number(match[1]) - 380) / 40, (320 - Number(match[2])) / 40]);
        expect(pairs.length).toBeGreaterThan(100);
        for (const [x, y] of pairs) {
          expect(Math.sign(x)).toBe(sign);
          expect(Math.sign(y)).toBe(Math.sign(k) * sign);
          expect(Math.abs(x)).toBeLessThanOrEqual(6.00002);
          expect(Math.abs(y)).toBeLessThanOrEqual(6.00002);
          expect(Math.abs(x * y - k)).toBeLessThan(0.001);
        }
        expect(Math.max(...pairs.map(([, y]) => Math.abs(y)))).toBeCloseTo(6, 4);
        for (const x of nonzero.filter((value) => Math.sign(value) === sign)) {
          const coordinate = `${(380 + x * 40).toFixed(3)} ${(320 - (k / x) * 40).toFixed(3)}`;
          expect(path).toContain(coordinate);
        }
      }
    }
    expect(sampleInverseBranchPath(1, 1)).not.toBe(sampleInverseBranchPath(2, 1));
  });
  it('updates negative k branch and preserves exact point display', () => {
    render(<JuniorInverseProportionalFunctionAnimation params={{ k: -2, x: 3 }} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('junior-inverse-proportional-function-readout')).toHaveTextContent('第四象限');
    expect(screen.getByTestId('junior-inverse-proportional-function-readout')).toHaveTextContent('(3, -2/3 ≈ -0.666667)');
    expect(screen.getByTestId('junior-inverse-proportional-function-stage')).toHaveTextContent('有限示例，不是数学定义域');
  });
});
