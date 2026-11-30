import { calculateRatioAllocation } from '../lib/ratioAllocation';
import type { AnimationProps } from './types';

function boundedInteger(value: number | undefined, fallback: number, minimum: number, maximum: number): number {
  const number = Number.isFinite(value) ? Math.round(value as number) : fallback;
  return Math.max(minimum, Math.min(maximum, number));
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function RatioAllocationAnimation({ params, progress }: AnimationProps) {
  const total = boundedInteger(params.total, 75, 0, 150);
  const firstRatioPart = boundedInteger(params.firstRatioPart, 2, 1, 6);
  const secondRatioPart = boundedInteger(params.secondRatioPart, 3, 1, 6);
  const totalRatioParts = firstRatioPart + secondRatioPart;
  const remainder = total % totalRatioParts;
  const result = remainder === 0
    ? calculateRatioAllocation({ total, firstRatioPart, secondRatioPart })
    : undefined;
  const currentProgress = clamp01(progress);
  const showTotalParts = currentProgress >= 0.18;
  const showOneUnit = currentProgress >= 0.42;
  const showShares = currentProgress >= 0.68;
  const showCheck = currentProgress >= 0.9;
  const stage = currentProgress < 0.18
    ? '第 1 步：读出总量和份数比'
    : currentProgress < 0.42
      ? '第 2 步：把比的两项相加，求总份数'
      : currentProgress < 0.68
        ? '第 3 步：总量除以总份数，求每一份'
        : currentProgress < 0.9
        ? '第 4 步：按两项份数分别求出数量'
        : '第 5 步：相加核对总量和原来的比';
  const accessibleLabel = result
    ? total === 0
      ? `按正整数比精确分配：总量 0，比 ${firstRatioPart}:${secondRatioPart}，总份数 ${totalRatioParts}，每一份 0，第一部分 0，第二部分 0。总量为零时两部分均为零，但 0:0 的比值未定义。${stage}`
      : `按正整数比精确分配：总量 ${total}，比 ${firstRatioPart}:${secondRatioPart}，总份数 ${totalRatioParts}，每一份 ${result.oneRatioUnit}，第一部分 ${result.firstShare}，第二部分 ${result.secondShare}，两部分合计 ${total}，分配后的比 ${result.firstShare}:${result.secondShare} 与 ${firstRatioPart}:${secondRatioPart} 等值。${stage}`
    : `按正整数比精确分配：总量 ${total}，比 ${firstRatioPart}:${secondRatioPart}，总份数 ${totalRatioParts}，${total} 除以 ${totalRatioParts} 等于 ${Math.floor(total / totalRatioParts)} 余 ${remainder}，不能整分；不四舍五入也不丢弃余数。${stage}`;
  const unitWidth = 672 / totalRatioParts;
  const firstCenter = 44 + (firstRatioPart * unitWidth) / 2;
  const secondCenter = 44 + firstRatioPart * unitWidth + (secondRatioPart * unitWidth) / 2;

  return (
    <div className="primary-animation-stage ratio-allocation-stage">
      <svg className="primary-svg ratio-allocation-svg" viewBox="0 0 760 235" role="img" aria-label={accessibleLabel}>
        <text x="36" y="28" className="primary-svg-kicker">按比例分配 · 先算总份数，再求每份</text>
        <text x="36" y="52" className="primary-svg-small" data-testid="ratio-allocation-stage">{stage}</text>
        <rect x="44" y="68" width="672" height="48" rx="10" className="ratio-allocation-equation-card" />
        <text x="380" y="98" textAnchor="middle" className="ratio-allocation-equation" data-testid="ratio-allocation-input">总量 {total}　·　份数比 {firstRatioPart}:{secondRatioPart}</text>
        <g data-testid="ratio-allocation-units">
          {Array.from({ length: totalRatioParts }, (_, index) => (
            <g key={index}>
              <rect
                x={44 + index * unitWidth}
                y="139"
                width={unitWidth}
                height="40"
                className={index < firstRatioPart ? 'ratio-allocation-unit ratio-allocation-unit--first' : 'ratio-allocation-unit ratio-allocation-unit--second'}
              />
              <text x={44 + (index + 0.5) * unitWidth} y="164" textAnchor="middle" className="ratio-allocation-unit-label">1 份</text>
            </g>
          ))}
          <line x1={44 + firstRatioPart * unitWidth} y1="134" x2={44 + firstRatioPart * unitWidth} y2="185" className="ratio-allocation-divider" />
        </g>
        <text x={firstCenter} y="207" textAnchor="middle" className="ratio-allocation-group-label" data-testid="ratio-allocation-first-group">第一部分：{firstRatioPart} 份{showShares && result ? ` = ${result.firstShare}` : ''}</text>
        <text x={secondCenter} y="207" textAnchor="middle" className="ratio-allocation-group-label" data-testid="ratio-allocation-second-group">第二部分：{secondRatioPart} 份{showShares && result ? ` = ${result.secondShare}` : ''}</text>
      </svg>

      <div className="primary-animation-readout ratio-allocation-readout" aria-live="polite">
        <span data-testid="ratio-allocation-step-input" data-visible="true">读总量与比<strong>{total}；{firstRatioPart}:{secondRatioPart}</strong></span>
        <span data-testid="ratio-allocation-step-parts" data-visible={showTotalParts ? 'true' : 'false'}>总份数<strong>{showTotalParts ? `${firstRatioPart}+${secondRatioPart}=${totalRatioParts}` : '等待演示'}</strong></span>
        <span data-testid="ratio-allocation-step-unit" data-visible={showOneUnit ? 'true' : 'false'}>每一份<strong>{showOneUnit ? result ? `${total}÷${totalRatioParts}=${result.oneRatioUnit}` : `${total}÷${totalRatioParts}=${Math.floor(total / totalRatioParts)} 余 ${remainder}` : '等待演示'}</strong></span>
        <span data-testid="ratio-allocation-step-shares" data-visible={showShares ? 'true' : 'false'}>分别求份额<strong>{showShares ? result ? `${firstRatioPart}×${result.oneRatioUnit}=${result.firstShare}；${secondRatioPart}×${result.oneRatioUnit}=${result.secondShare}` : '不能按整数份额整分' : '等待演示'}</strong></span>
        <span data-testid="ratio-allocation-step-check" data-visible={showCheck ? 'true' : 'false'}>回算核对<strong>{showCheck ? result ? `${result.firstShare}+${result.secondShare}=${total}${total > 0 ? `；${result.firstShare}:${result.secondShare}=${firstRatioPart}:${secondRatioPart}` : '；0:0 的比值未定义'}` : '不四舍五入，也不丢弃余数' : '等待演示'}</strong></span>
      </div>
      {!result && <p className="ratio-allocation-warning" role="status" data-testid="ratio-allocation-warning">总量除以总份数有余数：{total}÷{totalRatioParts}={Math.floor(total / totalRatioParts)} 余 {remainder}。当前组合不能整分；请调整总量或比项，不四舍五入、不丢弃余数。</p>}
      <p className="primary-animation-note">本演示只处理两部分、正整数份数比，以及能整分的非负整数总量；参数范围只是示例。总量为 0 时两部分均为 0，但 0:0 不能作为有定义的比；不演示余数分摊、四舍五入或小数份额。</p>
    </div>
  );
}
