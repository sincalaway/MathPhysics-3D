import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FresnelSingleSlitDiffractionAnimation from './FresnelSingleSlitDiffractionAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: {}, progress: 0.5, quality: 'medium' };

describe('单缝菲涅耳近场/过渡衍射动画', () => {
  it('默认参数显示 NF≈0.727，中央仅是归一化基准且进度扫描位置', () => {
    render(<FresnelSingleSlitDiffractionAnimation {...base} />);
    const stage = screen.getByTestId('fresnel-single-slit-stage');
    expect(stage).toHaveAttribute('data-fresnel-number', '0.72727273');
    expect(stage).toHaveAttribute('data-x-mm', '0.000000');
    expect(screen.getByTestId('fresnel-single-slit-readout')).toHaveTextContent('相对轴上强度');
    expect(screen.getByText(/轴上值只是参考基准/)).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAccessibleName(/不是时间/);
  });
  it('以 401 个采样条带展示强度，左右对称且无 aria-live 高频更新', () => {
    render(<FresnelSingleSlitDiffractionAnimation {...base} />);
    const fringes = screen.getAllByTestId('fresnel-single-slit-fringe');
    expect(fringes).toHaveLength(401);
    fringes.forEach((node, index) => expect(Number(node.getAttribute('data-intensity'))).toBeCloseTo(Number(fringes[fringes.length - 1 - index].getAttribute('data-intensity')), 6));
    expect(screen.getByTestId('fresnel-single-slit-stage').querySelector('[aria-live]')).toBeNull();
  });
  it('进度改变的是屏上位置而非时间，并裁剪非有限参数', () => {
    const { rerender } = render(<FresnelSingleSlitDiffractionAnimation {...base} progress={0} />);
    expect(screen.getByTestId('fresnel-single-slit-stage')).toHaveAttribute('data-x-mm', '-0.703562');
    rerender(<FresnelSingleSlitDiffractionAnimation {...base} progress={1} params={{ wavelengthNm: NaN, slitWidthMm: Infinity, screenDistanceM: -1 }} />);
    expect(screen.getByTestId('fresnel-single-slit-stage')).toHaveAttribute('data-x-mm', '0.385357');
    expect(screen.getByRole('img')).toHaveAccessibleName(/波长 550 纳米，缝宽 0\.200 毫米，屏距 0\.030 米/);
  });
  it('显式标注全缝宽 NF、远场 sinc² 极限、傍轴而非任意近距离精确解', () => {
    render(<FresnelSingleSlitDiffractionAnimation {...base} />);
    const note = screen.getByText(/模型为单色均匀平面波照明/);
    expect(note).toHaveTextContent('全缝宽 a 定义');
    expect(note).toHaveTextContent('NF≪1');
    expect(note).toHaveTextContent('傍轴近似，不是任意近距离的精确 Maxwell 解');
    expect(note).toHaveTextContent('时间传播过程');
  });
});
