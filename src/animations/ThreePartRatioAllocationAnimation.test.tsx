import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ThreePartRatioAllocationAnimation from './ThreePartRatioAllocationAnimation';

const defaultParams = { total: 120, firstRatioPart: 2, secondRatioPart: 3, thirdRatioPart: 5 };

function renderAllocation(progress: number, params = defaultParams) {
  return render(<ThreePartRatioAllocationAnimation params={params} progress={progress} quality="medium" />);
}

describe('三部分按比例分配分步动画', () => {
  it('默认按 2:3:5 把 120 分为 24、36、60，并包含三部分的可访问说明', () => {
    renderAllocation(1);
    expect(screen.getByRole('img', { name: /总量 120.*比 2:3:5.*总份数 10.*每一份 12.*第一部分 24.*第二部分 36.*第三部分 60/ })).toBeInTheDocument();
    expect(screen.getByTestId('three-part-ratio-allocation-input')).toHaveTextContent('总量 120');
    expect(screen.getByTestId('three-part-ratio-allocation-input')).toHaveTextContent('2:3:5');
    expect(screen.getByTestId('three-part-ratio-allocation-first-group')).toHaveTextContent('A：2 份');
    expect(screen.getByTestId('three-part-ratio-allocation-second-group')).toHaveTextContent('B：3 份');
    expect(screen.getByTestId('three-part-ratio-allocation-third-group')).toHaveTextContent('C：5 份');
    expect(screen.getByTestId('three-part-ratio-step-parts')).toHaveTextContent('2+3+5=10');
    expect(screen.getByTestId('three-part-ratio-step-unit')).toHaveTextContent('120÷10=12');
    expect(screen.getByTestId('three-part-ratio-step-shares')).toHaveTextContent('2×12=24；3×12=36；5×12=60');
    expect(screen.getByTestId('three-part-ratio-step-check')).toHaveTextContent('24+36+60=120');
    expect(screen.queryByTestId('three-part-ratio-warning')).not.toBeInTheDocument();
  });

  it('进度依次展开总份数、每份、三项份额和回算核对', () => {
    const { rerender } = renderAllocation(0);
    expect(screen.getByTestId('three-part-ratio-allocation-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('three-part-ratio-step-parts')).toHaveAttribute('data-visible', 'false');

    rerender(<ThreePartRatioAllocationAnimation params={defaultParams} progress={0.3} quality="medium" />);
    expect(screen.getByTestId('three-part-ratio-allocation-stage')).toHaveTextContent('第 2 步');
    expect(screen.getByTestId('three-part-ratio-step-parts')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('three-part-ratio-step-unit')).toHaveAttribute('data-visible', 'false');

    rerender(<ThreePartRatioAllocationAnimation params={defaultParams} progress={0.55} quality="medium" />);
    expect(screen.getByTestId('three-part-ratio-step-unit')).toHaveTextContent('120÷10=12');
    expect(screen.getByTestId('three-part-ratio-step-shares')).toHaveAttribute('data-visible', 'false');

    rerender(<ThreePartRatioAllocationAnimation params={defaultParams} progress={0.8} quality="medium" />);
    expect(screen.getByTestId('three-part-ratio-step-shares')).toHaveTextContent('2×12=24；3×12=36；5×12=60');
    expect(screen.getByTestId('three-part-ratio-step-check')).toHaveAttribute('data-visible', 'false');

    rerender(<ThreePartRatioAllocationAnimation params={defaultParams} progress={1} quality="medium" />);
    expect(screen.getByTestId('three-part-ratio-allocation-stage')).toHaveTextContent('第 5 步');
    expect(screen.getByTestId('three-part-ratio-step-check')).toHaveTextContent('24+36+60=120');
  });

  it('第三项份数改变时同步更新总份数和第三份额', () => {
    renderAllocation(1, { total: 108, firstRatioPart: 2, secondRatioPart: 3, thirdRatioPart: 4 });
    expect(screen.getByRole('img', { name: /总量 108.*比 2:3:4.*总份数 9.*每一份 12.*第一部分 24.*第二部分 36.*第三部分 48/ })).toBeInTheDocument();
    expect(screen.getByTestId('three-part-ratio-step-shares')).toHaveTextContent('2×12=24；3×12=36；4×12=48');
    expect(screen.getByTestId('three-part-ratio-step-check')).toHaveTextContent('24+36+48=108');
  });

  it('不能整分时显示商与余数，但不输出圆整份额', () => {
    renderAllocation(1, { total: 121, firstRatioPart: 2, secondRatioPart: 3, thirdRatioPart: 5 });
    expect(screen.getByRole('img', { name: /121 除以 10 等于 12 余 1.*不能整分/ })).toBeInTheDocument();
    expect(screen.getByTestId('three-part-ratio-step-unit')).toHaveTextContent('121÷10=12 余 1');
    expect(screen.getByTestId('three-part-ratio-step-shares')).toHaveTextContent('不能按整数份额整分');
    expect(screen.getByTestId('three-part-ratio-step-check')).toHaveTextContent('不舍入或分配余数');
    expect(screen.getByTestId('three-part-ratio-warning')).toHaveTextContent('121÷10=12 余 1');
    expect(screen.getByTestId('three-part-ratio-allocation-third-share')).not.toHaveTextContent('=60');
  });

  it('零总量给出三个零份额，并说明 0:0:0 未定义', () => {
    renderAllocation(1, { total: 0, firstRatioPart: 2, secondRatioPart: 3, thirdRatioPart: 5 });
    expect(screen.getByRole('img', { name: /总量为零时三部分均为零，但 0:0:0 的比值未定义/ })).toBeInTheDocument();
    expect(screen.getByTestId('three-part-ratio-step-shares')).toHaveTextContent('2×0=0；3×0=0；5×0=0');
    expect(screen.getByTestId('three-part-ratio-step-check')).toHaveTextContent('0:0:0 的比值未定义');
    expect(screen.queryByTestId('three-part-ratio-warning')).not.toBeInTheDocument();
  });

  it('收到越界参数时夹回动画范围并保持余数状态清楚', () => {
    renderAllocation(1, { total: 999, firstRatioPart: 0, secondRatioPart: 99, thirdRatioPart: 99 });
    expect(screen.getByTestId('three-part-ratio-allocation-input')).toHaveTextContent('总量 180');
    expect(screen.getByTestId('three-part-ratio-allocation-input')).toHaveTextContent('1:5:5');
    expect(screen.getByTestId('three-part-ratio-warning')).toHaveTextContent('180÷11=16 余 4');
  });
});
