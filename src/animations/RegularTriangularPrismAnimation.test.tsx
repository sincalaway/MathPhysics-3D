import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RegularTriangularPrismAnimation from './RegularTriangularPrismAnimation';

const coords = (element: HTMLElement) => (element.getAttribute('points') ?? '').split(/[ ,]+/).map(Number);

describe('RegularTriangularPrismAnimation', () => {
  it('显示默认四个量与二维示意说明', () => {
    render(<RegularTriangularPrismAnimation params={{ side: 4, height: 6 }} progress={1} quality="low" />);
    expect(screen.getByTestId('regular-prism-base-area')).toHaveTextContent('6.93');
    expect(screen.getByTestId('regular-prism-volume')).toHaveTextContent('41.57');
    expect(screen.getByTestId('regular-prism-lateral-area')).toHaveTextContent('72.00');
    expect(screen.getByTestId('regular-prism-total-area')).toHaveTextContent('85.86');
    expect(screen.getByRole('img', { name: /二维 SVG 斜投影示意/ })).toBeInTheDocument();
  });
  it('零进度不渲染子棱柱而保留总体积', () => {
    render(<RegularTriangularPrismAnimation params={{ side: 4, height: 6 }} progress={0} quality="low" />);
    expect(screen.queryByTestId('prism-current-volume')).not.toBeInTheDocument();
    expect(screen.getByTestId('regular-prism-volume')).toHaveTextContent('41.57');
    expect(screen.getByTestId('regular-prism-readout')).toHaveTextContent('0.00 cm³');
  });
  it.each([0.5, 1])('截面在 %s 的位置与侧棱的线性插值一致', (progress) => {
    render(<RegularTriangularPrismAnimation params={{ side: 4, height: 6 }} progress={progress} quality="low" />);
    const front = coords(screen.getByTestId('prism-front'));
    const back = coords(screen.getByTestId('prism-back'));
    const section = coords(screen.getByTestId('prism-current-section'));
    expect(front).toHaveLength(6);
    section.forEach((value, index) => expect(value).toBeCloseTo(front[index] + progress * (back[index] - front[index])));
    expect(screen.getByTestId('regular-prism-readout')).toHaveTextContent(progress === 0.5 ? '20.78 cm³' : '41.57 cm³');
  });
  it('柱高改变时主体棱柱侧棱投影同步改变，极值顶点保持在视窗内', () => {
    const { rerender } = render(<RegularTriangularPrismAnimation params={{ side: 4, height: 2 }} progress={0.5} quality="low" />);
    const frontSmall = coords(screen.getByTestId('prism-front'));
    const backSmall = coords(screen.getByTestId('prism-back'));
    rerender(<RegularTriangularPrismAnimation params={{ side: 4, height: 10 }} progress={0.5} quality="low" />);
    const frontLarge = coords(screen.getByTestId('prism-front'));
    const backLarge = coords(screen.getByTestId('prism-back'));
    expect(backLarge[0] - frontLarge[0]).toBeGreaterThan(backSmall[0] - frontSmall[0]);
    for (const value of [1, 8]) for (const height of [2, 10]) {
      rerender(<RegularTriangularPrismAnimation params={{ side: value, height }} progress={1} quality="low" />);
      const all = [...coords(screen.getByTestId('prism-front')), ...coords(screen.getByTestId('prism-back'))];
      all.forEach((coordinate, index) => {
        expect(coordinate).toBeGreaterThanOrEqual(0);
        expect(coordinate).toBeLessThanOrEqual(index % 2 === 0 ? 680 : 430);
      });
    }
  });
});
