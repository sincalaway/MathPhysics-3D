import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RightConeSurfaceAreaAnimation from './RightConeSurfaceAreaAnimation';

const renderAnimation = (radius: number, height: number, progress: number) => {
  render(<RightConeSurfaceAreaAnimation params={{ radius, height }} progress={progress} quality="low" />);
  return within(screen.getByRole('img', { name: new RegExp(`半径 r=${radius}`) }));
};

describe('RightConeSurfaceAreaAnimation', () => {
  it('显示 3-4-5 的母线、三类面积和 216° 完整扇形角', () => {
    renderAnimation(3, 4, 1);
    expect(screen.getByTestId('right-cone-lateral-area')).toHaveTextContent('47.12');
    expect(screen.getByTestId('right-cone-base-area')).toHaveTextContent('28.27');
    expect(screen.getByTestId('right-cone-total-area')).toHaveTextContent('75.40');
    expect(screen.getByTestId('right-cone-current-area')).toHaveTextContent('216.00°');
    expect(screen.getByTestId('right-cone-surface-footer')).toHaveTextContent('外弧 18.85 cm');
  });
  it.each([0, 0.5, 1])('p=%s 改变扇形真实圆心角、弧长和当前侧面积', (progress) => {
    const svg = renderAnimation(3, 4, progress);
    const sector = svg.getByTestId('right-cone-sector');
    if (progress === 0) expect(sector.getAttribute('d')).toBe('');
    else expect(sector.getAttribute('d')).toMatch(/^M /);
    expect(screen.getByTestId('right-cone-current-area')).toHaveTextContent(`${Math.round(progress * 100)}%`);
  });
  it('扇形半径和底圆半径使用同一尺度', () => {
    const svg = renderAnimation(3, 4, 1);
    const sectorOutline = svg.getByTestId('right-cone-sector-outline').getAttribute('d')!;
    const baseRadius = Number(svg.getByTestId('right-cone-net-base').getAttribute('r'));
    const firstPoint = sectorOutline.match(/L ([\d.-]+) ([\d.-]+)/);
    expect(firstPoint).not.toBeNull();
    const [x, y] = firstPoint!.slice(1).map(Number);
    const cx = 420; const cy = 224;
    expect(Math.hypot(x - cx, y - cy)).toBeCloseTo(Math.sqrt(3 ** 2 + 4 ** 2) * (baseRadius / 3));
  });
});
