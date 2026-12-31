import { calculateThreePartRatioAllocation } from '../lib/threePartRatioAllocation';
import type { AnimationProps } from './types';

function boundedInteger(value: number | undefined, fallback: number, minimum: number, maximum: number): number {
  const number = Number.isFinite(value) ? Math.round(value as number) : fallback;
  return Math.max(minimum, Math.min(maximum, number));
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function ThreePartRatioAllocationAnimation({ params, progress }: AnimationProps) {
  const total = boundedInteger(params.total, 120, 0, 180);
  const firstRatioPart = boundedInteger(params.firstRatioPart, 2, 1, 5);
  const secondRatioPart = boundedInteger(params.secondRatioPart, 3, 1, 5);
  const thirdRatioPart = boundedInteger(params.thirdRatioPart, 5, 1, 5);
  const totalRatioParts = firstRatioPart + secondRatioPart + thirdRatioPart;
  const remainder = total % totalRatioParts;
  const result = remainder === 0
    ? calculateThreePartRatioAllocation({ total, firstRatioPart, secondRatioPart, thirdRatioPart })
    : undefined;
  const currentProgress = clamp01(progress);
  const showTotalParts = currentProgress >= 0.18;
  const showOneUnit = currentProgress >= 0.42;
  const showShares = currentProgress >= 0.68;
  const showCheck = currentProgress >= 0.9;
  const stage = currentProgress < 0.18
    ? '第 1 步：读出总量和三项份数比'
    : currentProgress < 0.42
      ? '第 2 步：把三项份数相加，求总份数'
      : currentProgress < 0.68
        ? '第 3 步：总量除以总份数，求每一份'
        : currentProgress < 0.9
          ? '第 4 步：分别乘回三项份数'
          : '第 5 步：相加核对总量和份数比';
  const accessibleLabel = result
    ? total === 0
      ? `按正整数三部分比精确分配：总量 0，比 ${firstRatioPart}:${secondRatioPart}:${thirdRatioPart}，总份数 ${totalRatioParts}，每一份 0，第一部分 0，第二部分 0，第三部分 0。总量为零时三部分均为零，但 0:0:0 的比值未定义。${stage}`
      : `按正整数三部分比精确分配：总量 ${total}，比 ${firstRatioPart}:${secondRatioPart}:${thirdRatioPart}，总份数 ${totalRatioParts}，每一份 ${result.oneRatioUnit}，第一部分 ${result.firstShare}，第二部分 ${result.secondShare}，第三部分 ${result.thirdShare}，三部分合计 ${total}，分配后的三项比与原比等值。${stage}`
    : `按正整数三部分比精确分配：总量 ${total}，比 ${firstRatioPart}:${secondRatioPart}:${thirdRatioPart}，总份数 ${totalRatioParts}，${total} 除以 ${totalRatioParts} 等于 ${Math.floor(total / totalRatioParts)} 余 ${remainder}，不能整分；不四舍五入、不分配余数。${stage}`;

  const groups = [
    { key: 'first', symbol: 'A', label: '第一部分', ratioPart: firstRatioPart, share: result?.firstShare },
    { key: 'second', symbol: 'B', label: '第二部分', ratioPart: secondRatioPart, share: result?.secondShare },
    { key: 'third', symbol: 'C', label: '第三部分', ratioPart: thirdRatioPart, share: result?.thirdShare },
  ] as const;
  const centers = [60, 180, 300];
  const crossCheck = result
    ? total === 0
      ? '0+0+0=0；0:0:0 的比值未定义'
      : `${result.firstShare}+${result.secondShare}+${result.thirdShare}=${total}；${result.firstShare}:${result.secondShare}:${result.thirdShare} 与 ${firstRatioPart}:${secondRatioPart}:${thirdRatioPart} 等值`
    : '不能按整数份额核对；不舍入或分配余数';

  return (
    <div className="primary-animation-stage three-part-ratio-stage">
      <svg className="primary-svg three-part-ratio-svg" viewBox="0 0 360 190" role="img" aria-label={accessibleLabel}>
        <text x="180" y="20" textAnchor="middle" className="primary-svg-kicker">三部分按份数比分配 · 先求每一份</text>
        <text x="180" y="40" textAnchor="middle" className="primary-svg-small" data-testid="three-part-ratio-allocation-stage">{stage}</text>
        <text x="180" y="58" textAnchor="middle" className="three-part-ratio-input" data-testid="three-part-ratio-allocation-input">
          总量 {total}　·　份数比 {firstRatioPart}:{secondRatioPart}:{thirdRatioPart}
        </text>
        {groups.map((group, groupIndex) => {
          const center = centers[groupIndex];
          const cellWidth = 15;
          const cellGap = 4;
          const rowWidth = group.ratioPart * cellWidth + (group.ratioPart - 1) * cellGap;
          const groupTestId = `three-part-ratio-allocation-${group.key}-group`;
          return (
            <g key={group.key} data-testid={groupTestId}>
              <text x={center} y="80" textAnchor="middle" className="three-part-ratio-group-label">
                {group.symbol}：{group.ratioPart} 份
              </text>
              {Array.from({ length: group.ratioPart }, (_, index) => {
                const x = center - rowWidth / 2 + index * (cellWidth + cellGap);
                return (
                  <g key={index}>
                    <rect
                      x={x}
                      y="91"
                      width={cellWidth}
                      height="24"
                      rx="3"
                      className={`three-part-ratio-unit three-part-ratio-unit--${group.key}${showTotalParts ? ' is-counted' : ''}`}
                    />
                    <text x={x + cellWidth / 2} y="107" textAnchor="middle" className="three-part-ratio-unit-label">1</text>
                  </g>
                );
              })}
              <text x={center} y="137" textAnchor="middle" className="three-part-ratio-share" data-testid={groupTestId.replace('-group', '-share')}>
                {showShares ? result ? `${group.symbol}=${group.ratioPart}×${result.oneRatioUnit}=${group.share}` : '不能整分' : '份额待算'}
              </text>
            </g>
          );
        })}
        <text x="180" y="164" textAnchor="middle" className="three-part-ratio-check" data-testid="three-part-ratio-allocation-visual-check">
          {showCheck ? crossCheck : showOneUnit ? `每块 1 份；每份 u=${result?.oneRatioUnit ?? '待整分'}` : showTotalParts ? `总份数 ${firstRatioPart}+${secondRatioPart}+${thirdRatioPart}=${totalRatioParts}` : '每个小块代表一份'}
        </text>
      </svg>

      <div className="primary-animation-readout three-part-ratio-readout" aria-live="polite">
        <span data-testid="three-part-ratio-step-input" data-visible="true">读总量与比<strong>{total}；{firstRatioPart}:{secondRatioPart}:{thirdRatioPart}</strong></span>
        <span data-testid="three-part-ratio-step-parts" data-visible={showTotalParts ? 'true' : 'false'}>总份数<strong>{showTotalParts ? `${firstRatioPart}+${secondRatioPart}+${thirdRatioPart}=${totalRatioParts}` : '等待演示'}</strong></span>
        <span data-testid="three-part-ratio-step-unit" data-visible={showOneUnit ? 'true' : 'false'}>每一份<strong>{showOneUnit ? result ? `${total}÷${totalRatioParts}=${result.oneRatioUnit}` : `${total}÷${totalRatioParts}=${Math.floor(total / totalRatioParts)} 余 ${remainder}` : '等待演示'}</strong></span>
        <span data-testid="three-part-ratio-step-shares" data-visible={showShares ? 'true' : 'false'}>分别求三份<strong>{showShares ? result ? `${firstRatioPart}×${result.oneRatioUnit}=${result.firstShare}；${secondRatioPart}×${result.oneRatioUnit}=${result.secondShare}；${thirdRatioPart}×${result.oneRatioUnit}=${result.thirdShare}` : '不能按整数份额整分' : '等待演示'}</strong></span>
        <span data-testid="three-part-ratio-step-check" data-visible={showCheck ? 'true' : 'false'}>回算核对<strong>{showCheck ? crossCheck : '等待演示'}</strong></span>
      </div>
      {!result && <p className="three-part-ratio-warning" role="status" data-testid="three-part-ratio-warning">总量除以总份数有余数：{total}÷{totalRatioParts}={Math.floor(total / totalRatioParts)} 余 {remainder}。当前组合不能整分；不四舍五入、不丢弃或再分配余数。</p>}
      <p className="primary-animation-note">本专题只演示三部分正整数份数比与可整分的非负整数总量；交互范围仅为示例。总量为 0 时三份均为 0，但 0:0:0 不是有定义的比；不涉及非整数份额、余数分配或舍入。</p>
    </div>
  );
}
