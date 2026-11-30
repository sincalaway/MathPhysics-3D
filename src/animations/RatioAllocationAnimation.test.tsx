import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RatioAllocationAnimation from './RatioAllocationAnimation';

const defaultParams = { total: 75, firstRatioPart: 2, secondRatioPart: 3 };

function renderAllocation(progress: number, params = defaultParams) {
  return render(<RatioAllocationAnimation params={params} progress={progress} quality="high" />);
}

describe('按比例分配分步动画', () => {
  it('默认例按 2:3 把 75 分为 30 和 45，并提供完整可访问说明', () => {
    renderAllocation(1);
    expect(screen.getByRole('img', { name: /总量 75.*比 2:3.*总份数 5.*每一份 15.*第一部分 30.*第二部分 45.*30:45 与 2:3 等值/ })).toBeInTheDocument();
    expect(screen.getByTestId('ratio-allocation-input')).toHaveTextContent('总量 75');
    expect(screen.getByTestId('ratio-allocation-first-group')).toHaveTextContent('第一部分：2 份 = 30');
    expect(screen.getByTestId('ratio-allocation-second-group')).toHaveTextContent('第二部分：3 份 = 45');
    expect(screen.getByTestId('ratio-allocation-step-parts')).toHaveTextContent('2+3=5');
    expect(screen.getByTestId('ratio-allocation-step-unit')).toHaveTextContent('75÷5=15');
    expect(screen.getByTestId('ratio-allocation-step-shares')).toHaveTextContent('2×15=30；3×15=45');
    expect(screen.getByTestId('ratio-allocation-step-check')).toHaveTextContent('30+45=75');
    expect(screen.queryByTestId('ratio-allocation-warning')).not.toBeInTheDocument();
  });

  it('按进度依次显示总份数、每份、份额和回算核对', () => {
    const { rerender } = renderAllocation(0);
    expect(screen.getByTestId('ratio-allocation-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('ratio-allocation-step-parts')).toHaveAttribute('data-visible', 'false');

    rerender(<RatioAllocationAnimation params={defaultParams} progress={0.3} quality="high" />);
    expect(screen.getByTestId('ratio-allocation-stage')).toHaveTextContent('第 2 步');
    expect(screen.getByTestId('ratio-allocation-step-parts')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('ratio-allocation-step-unit')).toHaveAttribute('data-visible', 'false');

    rerender(<RatioAllocationAnimation params={defaultParams} progress={0.55} quality="high" />);
    expect(screen.getByTestId('ratio-allocation-step-unit')).toHaveTextContent('75÷5=15');
    expect(screen.getByTestId('ratio-allocation-step-shares')).toHaveAttribute('data-visible', 'false');

    rerender(<RatioAllocationAnimation params={defaultParams} progress={0.8} quality="high" />);
    expect(screen.getByTestId('ratio-allocation-step-shares')).toHaveTextContent('2×15=30；3×15=45');
    expect(screen.getByTestId('ratio-allocation-step-check')).toHaveAttribute('data-visible', 'false');

    rerender(<RatioAllocationAnimation params={defaultParams} progress={1} quality="high" />);
    expect(screen.getByTestId('ratio-allocation-stage')).toHaveTextContent('第 5 步');
    expect(screen.getByTestId('ratio-allocation-step-check')).toHaveTextContent('30+45=75');
  });

  it('参数变化同步更新份数、每份数量和两部分份额', () => {
    renderAllocation(1, { total: 84, firstRatioPart: 3, secondRatioPart: 4 });
    expect(screen.getByRole('img', { name: /总量 84.*比 3:4.*总份数 7.*每一份 12.*第一部分 36.*第二部分 48/ })).toBeInTheDocument();
    expect(screen.getByTestId('ratio-allocation-step-shares')).toHaveTextContent('3×12=36；4×12=48');
    expect(screen.getByTestId('ratio-allocation-step-check')).toHaveTextContent('36+48=84');
  });

  it('不能整分时显示商与余数，不提供圆整后的份额', () => {
    renderAllocation(1, { total: 76, firstRatioPart: 2, secondRatioPart: 3 });
    expect(screen.getByRole('img', { name: /76 除以 5 等于 15 余 1.*不能整分/ })).toBeInTheDocument();
    expect(screen.getByTestId('ratio-allocation-step-unit')).toHaveTextContent('76÷5=15 余 1');
    expect(screen.getByTestId('ratio-allocation-step-shares')).toHaveTextContent('不能按整数份额整分');
    expect(screen.getByTestId('ratio-allocation-step-check')).toHaveTextContent('不四舍五入，也不丢弃余数');
    expect(screen.getByTestId('ratio-allocation-warning')).toHaveTextContent('76÷5=15 余 1');
    expect(screen.getByTestId('ratio-allocation-first-group')).not.toHaveTextContent('= 30');
  });

  it('零总量给出两份均为零的边界说明，但不声称 0:0 有定义', () => {
    renderAllocation(1, { total: 0, firstRatioPart: 2, secondRatioPart: 3 });
    expect(screen.getByRole('img', { name: /总量为零时两部分均为零，但 0:0 的比值未定义/ })).toBeInTheDocument();
    expect(screen.getByTestId('ratio-allocation-step-shares')).toHaveTextContent('2×0=0；3×0=0');
    expect(screen.getByTestId('ratio-allocation-step-check')).toHaveTextContent('0:0 的比值未定义');
    expect(screen.queryByTestId('ratio-allocation-warning')).not.toBeInTheDocument();
  });

  it('视图收到超范围参数时夹回演示范围并保持余数状态清楚', () => {
    renderAllocation(1, { total: 999, firstRatioPart: 99, secondRatioPart: 99 });
    expect(screen.getByTestId('ratio-allocation-input')).toHaveTextContent('总量 150');
    expect(screen.getByTestId('ratio-allocation-input')).toHaveTextContent('6:6');
    expect(screen.getByTestId('ratio-allocation-warning')).toHaveTextContent('150÷12=12 余 6');
  });
});
