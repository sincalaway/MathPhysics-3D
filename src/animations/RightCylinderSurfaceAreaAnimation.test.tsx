import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RightCylinderSurfaceAreaAnimation from './RightCylinderSurfaceAreaAnimation';

const renderAnimation = (radius: number, height: number, progress: number) => {
  render(<RightCylinderSurfaceAreaAnimation params={{ radius, height }} progress={progress} quality="low" />);
  return within(screen.getByRole('img', { name: new RegExp(`半径 r=${radius}`) }));
};

const extrema = [[1, 2], [1, 10], [5, 2], [5, 10]] as const;
const progressValues = [0, 0.5, 1] as const;

describe('RightCylinderSurfaceAreaAnimation', () => {
  it('显示侧面长方形、两个圆底面以及固定的侧面积和总表面积', () => {
    const svg = renderAnimation(2, 6, 0.5);
    expect(screen.getByTestId('right-cylinder-lateral-area')).toHaveTextContent('75.40');
    expect(screen.getByTestId('right-cylinder-total-surface-area')).toHaveTextContent('100.53');
    expect(screen.getByTestId('right-cylinder-current-surface-area')).toHaveTextContent('50%');
    expect(screen.getByTestId('right-cylinder-current-surface-area')).toHaveTextContent('已展开侧面积 37.70 cm²');
    expect(screen.getByTestId('right-cylinder-current-surface-area')).not.toHaveTextContent('已显示表面');
    expect(Number(svg.getByTestId('right-cylinder-lateral-rectangle').getAttribute('width'))).toBeCloseTo(110);
    expect(svg.getByTestId('right-cylinder-net-top-base')).toHaveAttribute('fill-opacity', '0.5');
    expect(svg.getByTestId('right-cylinder-net-bottom-base')).toHaveAttribute('fill-opacity', '0.5');
  });

  it.each(progressValues)('p=%s 只改变侧面展开宽度和底面显示强度', (progress) => {
    const svg = renderAnimation(2, 6, progress);
    expect(Number(svg.getByTestId('right-cylinder-lateral-rectangle').getAttribute('width'))).toBeCloseTo(220 * progress);
    expect(svg.getByTestId('right-cylinder-net-top-base')).toHaveAttribute('fill-opacity', String(progress));
    expect(svg.getByTestId('right-cylinder-net-bottom-base')).toHaveAttribute('fill-opacity', String(progress));
    expect(screen.getByTestId('right-cylinder-current-surface-area')).toHaveTextContent(`已展开侧面积 ${(75.39822368615504 * progress).toFixed(2)} cm²`);
  });

  it.each(extrema.flatMap(([radius, height]) => progressValues.map((progress) => [radius, height, progress] as const)))
    ('极值 (r=%s,h=%s) 与 p=%s 均保持同尺度几何并位于 viewBox 内', (radius, height, progress) => {
    const svg = renderAnimation(radius, height, progress);
    const rectangle = svg.getByTestId('right-cylinder-lateral-rectangle');
    const outline = svg.getByTestId('right-cylinder-lateral-outline');
    const fullWidth = Number(outline.getAttribute('width'));
    const shownWidth = Number(rectangle.getAttribute('width'));
    const topCircle = svg.getByTestId('right-cylinder-net-top-base');
    const bottomCircle = svg.getByTestId('right-cylinder-net-bottom-base');
    const circleRadius = Number(topCircle.getAttribute('r'));
    const scale = fullWidth / (2 * Math.PI * radius);
    const viewBox = screen.getByRole('img', { name: new RegExp(`半径 r=${radius}`) }).getAttribute('viewBox')!.split(/\s+/).map(Number);
    const [, , viewBoxWidth, viewBoxHeight] = viewBox;

    expect(fullWidth).toBeGreaterThan(0);
    expect(shownWidth).toBeCloseTo(fullWidth * progress);
    expect(Number(topCircle.getAttribute('r'))).toBeCloseTo(radius * scale);
    expect(Number(bottomCircle.getAttribute('r'))).toBeCloseTo(circleRadius);
    expect(Number(topCircle.getAttribute('cx'))).toBeCloseTo(Number(bottomCircle.getAttribute('cx')));
    expect(Number(topCircle.getAttribute('cy')) - circleRadius - 1).toBeGreaterThan(56);
    expect(Number(bottomCircle.getAttribute('cy')) + circleRadius + 1).toBeLessThan(viewBoxHeight);
    expect(350 + fullWidth + circleRadius + 2).toBeLessThan(viewBoxWidth);
    expect(Number(rectangle.getAttribute('x')) + shownWidth).toBeLessThanOrEqual(350 + fullWidth + 0.001);

    for (const text of [
      svg.getByTestId('right-cylinder-subtitle'),
      svg.getByTestId('right-cylinder-net-caption'),
      svg.getByTestId('right-cylinder-footer'),
    ]) {
      expect(Number(text.getAttribute('x')) + Number(text.getAttribute('textLength'))).toBeLessThanOrEqual(viewBoxWidth);
    }
  });
});
