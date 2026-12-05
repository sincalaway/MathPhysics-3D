import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SquarePyramidVolumeSurfaceAreaAnimation from './SquarePyramidVolumeSurfaceAreaAnimation';

describe('SquarePyramidVolumeSurfaceAreaAnimation', () => {
  it('显示默认值并区分 h 与 ℓ', () => {
    render(<SquarePyramidVolumeSurfaceAreaAnimation params={{ side: 6, height: 4 }} progress={1} quality="low" />);
    expect(screen.getByTestId('square-pyramid-slant-height')).toHaveTextContent('5.00');
    expect(screen.getByTestId('square-pyramid-volume')).toHaveTextContent('48.00');
    expect(screen.getByTestId('square-pyramid-lateral-area')).toHaveTextContent('60.00');
    expect(screen.getByTestId('square-pyramid-total-area')).toHaveTextContent('96.00');
    expect(screen.getByRole('region', { name: /正四棱锥/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /二维斜投影示意/ })).toBeInTheDocument();
  });
  it('按明确投影视角绘制八条棱并精确区分隐藏棱', () => {
    render(<SquarePyramidVolumeSurfaceAreaAnimation params={{ side: 6, height: 4 }} progress={1} quality="low" />);
    const edges = Array.from(screen.getByTestId('square-pyramid-edges').querySelectorAll('line'));
    expect(edges).toHaveLength(8);
    expect(edges.filter((edge) => edge.getAttribute('data-hidden') === 'true').map((edge) => edge.getAttribute('data-edge'))).toEqual(['0-2', '1-2', '2-3']);
    expect(edges.filter((edge) => edge.getAttribute('stroke-dasharray')).map((edge) => edge.getAttribute('data-edge'))).toEqual(['0-2', '1-2', '2-3']);
    expect(screen.getByRole('img', { name: /X=x\+0\.52y.*观察方向 n=\(-0\.52,1,0\.427\.\.\.\)/ })).toBeInTheDocument();
    expect(screen.getByTestId('square-pyramid-faces').compareDocumentPosition(screen.getByTestId('square-pyramid-edges')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
  it('将指向底边 1-2 中点的斜高线标为虚线', () => {
    render(<SquarePyramidVolumeSurfaceAreaAnimation params={{ side: 6, height: 4 }} progress={1} quality="low" />);
    const slantLine = screen.getByTestId('square-pyramid-slant-line');
    expect(slantLine).toHaveAttribute('data-hidden', 'true');
    expect(slantLine).toHaveAttribute('stroke-dasharray', '6 4');
  });
  it.each([0, 0.5, 1])('相似进度端点 p=%s 与 p³ 读数联动', (progress) => {
    render(<SquarePyramidVolumeSurfaceAreaAnimation params={{ side: 6, height: 4 }} progress={progress} quality="low" />);
    expect(screen.getByTestId('square-pyramid-current')).toHaveTextContent(`${Math.round(progress * 100)}%`);
    expect(screen.getByTestId('square-pyramid-current')).toHaveTextContent(progress === 0 ? '0.00' : progress === 0.5 ? '6.00' : '48.00');
    if (progress === 0) expect(screen.queryByTestId('square-pyramid-current-volume')).not.toBeInTheDocument();
    else expect(screen.getByTestId('square-pyramid-current-section')).toBeInTheDocument();
  });
  it('参数联动改变 a 与 h 后重新计算斜高和体积', () => {
    render(<SquarePyramidVolumeSurfaceAreaAnimation params={{ side: 8, height: 6 }} progress={1} quality="low" />);
    expect(screen.getByTestId('square-pyramid-slant-height')).toHaveTextContent('7.21');
    expect(screen.getByTestId('square-pyramid-volume')).toHaveTextContent('128.00');
  });
});
