import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MapScaleAnimation from './MapScaleAnimation';

const defaultParams = { mapDistanceCm: 3, denominator: 50_000 };

function renderMapScale(progress: number, params = defaultParams) {
  return render(<MapScaleAnimation params={params} progress={progress} quality="high" />);
}

describe('比例尺分步动画', () => {
  it('默认值说明 1 cm 对应 500 m，并标明实地直线距离是示意', () => {
    renderMapScale(0.1);
    expect(screen.getByRole('img', { name: /比例尺 1:50,000.*图上直线距离 3 cm.*1 cm 图上距离对应 500 m.*1.5 km.*平面直线距离/ })).toBeInTheDocument();
    expect(screen.getByTestId('map-scale-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('map-scale-map-distance')).toHaveTextContent('3 cm');
    expect(screen.getByTestId('map-scale-step-result')).toHaveAttribute('data-visible', 'false');
  });

  it('按进度依次解释比例、同单位乘法、单位换算和最终结果', () => {
    const { rerender } = renderMapScale(0.3);
    expect(screen.getByTestId('map-scale-step-ratio')).toHaveTextContent('1 cm → 500 m');
    expect(screen.getByTestId('map-scale-step-multiply')).toHaveAttribute('data-visible', 'false');

    rerender(<MapScaleAnimation params={defaultParams} progress={0.6} quality="high" />);
    expect(screen.getByTestId('map-scale-stage')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('map-scale-calculation')).toHaveTextContent('3 × 50,000 = 150,000 cm');
    expect(screen.getByTestId('map-scale-step-convert')).toHaveAttribute('data-visible', 'false');

    rerender(<MapScaleAnimation params={defaultParams} progress={0.8} quality="high" />);
    expect(screen.getByTestId('map-scale-step-convert')).toHaveTextContent('150,000 cm ÷ 100 = 1,500 m');
    expect(screen.getByTestId('map-scale-step-result')).toHaveAttribute('data-visible', 'false');

    rerender(<MapScaleAnimation params={defaultParams} progress={1} quality="high" />);
    expect(screen.getByTestId('map-scale-stage')).toHaveTextContent('第 5 步');
    expect(screen.getByTestId('map-scale-result')).toHaveTextContent('150,000 cm = 1,500 m = 1.5 km');
    expect(screen.getByTestId('map-scale-step-result')).toHaveTextContent('1.5 km');
  });

  it('参数更新时同步修改比例尺、图上距离和实际距离', () => {
    renderMapScale(1, { mapDistanceCm: 2.5, denominator: 100_000 });
    expect(screen.getByTestId('map-scale-ratio')).toHaveTextContent('比例尺 1:100,000');
    expect(screen.getByTestId('map-scale-map-distance')).toHaveTextContent('2.5 cm');
    expect(screen.getByTestId('map-scale-ground-distance')).toHaveTextContent('2.5 km');
    expect(screen.getByTestId('map-scale-calculation')).toHaveTextContent('2.5 × 100,000 = 250,000 cm');
  });

  it('模型视图意外收到超界参数时夹回安全边界，不显示非法计算', () => {
    renderMapScale(1, { mapDistanceCm: 999, denominator: 0 });
    expect(screen.getByTestId('map-scale-map-distance')).toHaveTextContent('10 cm');
    expect(screen.getByTestId('map-scale-ratio')).toHaveTextContent('比例尺 1:10,000');
    expect(screen.getByTestId('map-scale-ground-distance')).toHaveTextContent('1 km');
  });
});
