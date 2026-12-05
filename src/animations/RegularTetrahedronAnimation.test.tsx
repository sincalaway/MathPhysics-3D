import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RegularTetrahedronAnimation from './RegularTetrahedronAnimation';

const coords = (element: HTMLElement) => (element.getAttribute('points') ?? '').split(/[ ,]+/).map(Number);
const lineCoords = (element: Element) => [
  Number(element.getAttribute('x1')),
  Number(element.getAttribute('y1')),
  Number(element.getAttribute('x2')),
  Number(element.getAttribute('y2')),
];

describe('RegularTetrahedronAnimation', () => {
  it('显示默认正四面体读数和清晰无障碍说明', () => {
    render(<RegularTetrahedronAnimation params={{ side: 4 }} progress={1} quality="low" />);
    expect(screen.getByTestId('tetrahedron-face-area')).toHaveTextContent('6.93');
    expect(screen.getByTestId('tetrahedron-total-area')).toHaveTextContent('27.71');
    expect(screen.getByTestId('tetrahedron-height')).toHaveTextContent('3.27');
    expect(screen.getByTestId('tetrahedron-volume')).toHaveTextContent('7.54');
    expect(screen.getByRole('region', { name: /正四面体/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /二维斜投影示意/ })).toBeInTheDocument();
  });

  it('按明确棱对表达六条棱且唯一隐藏棱为 (1,3)，不会被面描边覆盖', () => {
    render(<RegularTetrahedronAnimation params={{ side: 4 }} progress={1} quality="low" />);
    const edges = Array.from(screen.getByTestId('tetrahedron-edges').querySelectorAll('line'));
    expect(edges).toHaveLength(6);
    expect(edges.map((edge) => edge.getAttribute('data-edge'))).toEqual(['0-1', '0-2', '0-3', '1-2', '2-3', '1-3']);
    expect(edges.filter((edge) => edge.getAttribute('stroke-dasharray'))).toHaveLength(1);
    expect(edges.find((edge) => edge.getAttribute('data-edge') === '1-3')?.getAttribute('data-hidden')).toBe('true');
    expect(edges.filter((edge) => edge.getAttribute('data-hidden') === 'false')).toHaveLength(5);
    expect(screen.getByTestId('tetrahedron-base')).toHaveAttribute('stroke', 'none');
    expect(screen.getByTestId('tetrahedron-current-section')).toHaveAttribute('stroke', 'none');
    expect(screen.getByTestId('tetrahedron-faces').compareDocumentPosition(screen.getByTestId('tetrahedron-edges')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('高线起点是顶点，终点是底面三点投影的平均值', () => {
    render(<RegularTetrahedronAnimation params={{ side: 4 }} progress={0} quality="low" />);
    const base = coords(screen.getByTestId('tetrahedron-base'));
    const height = lineCoords(screen.getByTestId('tetrahedron-height-line'));
    expect([height[0], height[1]]).toEqual([Number(screen.getByTestId('tetrahedron-edge-0-3').getAttribute('x1')), Number(screen.getByTestId('tetrahedron-edge-0-3').getAttribute('y1'))]);
    expect(height[2]).toBeCloseTo((base[0] + base[2] + base[4]) / 3);
    expect(height[3]).toBeCloseTo((base[1] + base[3] + base[5]) / 3);
  });

  it.each([0, 0.5, 1])('p=%s 时填充面在棱线之前，棱线保持顶层绘制', (progress) => {
    render(<RegularTetrahedronAnimation params={{ side: 4 }} progress={progress} quality="low" />);
    const faces = screen.getByTestId('tetrahedron-faces');
    const edges = screen.getByTestId('tetrahedron-edges');
    expect(faces.compareDocumentPosition(edges) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(edges.compareDocumentPosition(screen.getByTestId('tetrahedron-height-line')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    if (progress === 0) {
      expect(screen.queryByTestId('tetrahedron-current-volume')).not.toBeInTheDocument();
    } else {
      expect(screen.getByTestId('tetrahedron-current-volume')).toBeInTheDocument();
      expect(screen.getByTestId('tetrahedron-current-section')).toHaveAttribute('stroke', 'none');
    }
  });

  it('零进度不显示子形体，完整进度显示完整截面', () => {
    const { rerender } = render(<RegularTetrahedronAnimation params={{ side: 4 }} progress={0} quality="low" />);
    expect(screen.queryByTestId('tetrahedron-current-volume')).not.toBeInTheDocument();
    expect(screen.getByTestId('tetrahedron-current')).toHaveTextContent('0%');
    rerender(<RegularTetrahedronAnimation params={{ side: 4 }} progress={1} quality="low" />);
    expect(screen.getByTestId('tetrahedron-current-section')).toBeInTheDocument();
    expect(screen.getByTestId('tetrahedron-current')).toHaveTextContent('7.54');
  });

  it.each([0.5, 1])('截面顶点按顶点到对应底面顶点线性插值（p=%s）', (progress) => {
    render(<RegularTetrahedronAnimation params={{ side: 4 }} progress={progress} quality="low" />);
    const base = coords(screen.getByTestId('tetrahedron-base'));
    const section = coords(screen.getByTestId('tetrahedron-current-section'));
    const height = screen.getByTestId('tetrahedron-height-line');
    const apex = [Number(height.getAttribute('x1')), Number(height.getAttribute('y1'))];
    expect(section).toHaveLength(6);
    for (let index = 0; index < 3; index += 1) {
      expect(section[index * 2]).toBeCloseTo(apex[0] + progress * (base[index * 2] - apex[0]));
      expect(section[index * 2 + 1]).toBeCloseTo(apex[1] + progress * (base[index * 2 + 1] - apex[1]));
    }
    expect(screen.getByTestId('tetrahedron-current')).toHaveTextContent(progress === 0.5 ? '0.94' : '7.54');
  });
});
