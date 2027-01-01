import type { AnimationProps } from './types';
import { getEquivalentFraction } from '../data/primary-math/equivalent-fractions.model';

const DEFAULTS = { a: 1, n: 2, k: 2 };

function getStage(progress: number, n: number, a: number, k: number) {
  if (progress < 0.34) return { index: 1, title: `先把一个整体平均分成 n=${n} 份` };
  if (progress < 0.67) return { index: 2, title: `每一份再平均分成 k=${k} 份` };
  return { index: 3, title: `原来的 a=${a} 份对应 a×k=${a * k} 个小份` };
}

export function EquivalentFractionsAnimation({ params, progress }: AnimationProps) {
  const a = params.a ?? DEFAULTS.a;
  const n = params.n ?? DEFAULTS.n;
  const k = params.k ?? DEFAULTS.k;
  const model = getEquivalentFraction(a, n, k);
  const valid = model !== null;
  const clampedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const stage = getStage(clampedProgress, n, a, k);
  const refined = stage.index >= 2;
  const showEquation = stage.index >= 3;
  const message = `参数不合法：需要 n 为 2 到 10 的整数、a 为 0 到 n 的整数、k 为 2 到 6 的正整数；当前 a=${a}，n=${n}，k=${k}。`;
  const status = `第 ${stage.index} 步。参数${valid ? '合法' : '不合法'}。`;
  const accessibleName = valid
    ? `等值分数图。一个整体平均分成 ${n} 份，取其中 ${a} 份；每份再平均分成 ${k} 份后，分成 ${n * k} 个小份，选中 ${a * k} 个。${showEquation ? `${a}/${n} 等于 ${a * k}/${n * k}。` : ''}第 ${stage.index} 步：${stage.title}。`
    : `等值分数图。${message}第 ${stage.index} 步。`;
  const x0 = 52;
  const y = 135;
  const totalWidth = 580;
  const groupWidth = valid ? totalWidth / n : 0;
  const cellWidth = valid ? groupWidth / k : 0;
  const height = 82;
  return (
    <div
      className="primary-animation-stage equivalent-fractions-stage"
      role="group"
      aria-label="等值分数动画；窄屏可用左右方向键查看"
      tabIndex={0}
      data-testid="equivalent-fractions-scroll"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          event.currentTarget.scrollBy({ left: event.key === 'ArrowLeft' ? -110 : 110, behavior: 'smooth' });
        }
      }}
    >
      {!valid && <p className="equivalent-fractions-error" data-testid="equivalent-fractions-error">{message}</p>}
      <p className="equivalent-fractions-step" data-testid="equivalent-fractions-stage">第 {stage.index} 步：{stage.title}</p>
      <p className="sr-only" role="status" aria-live="polite" data-testid="equivalent-fractions-live-status">{status}</p>
      <svg className="primary-svg equivalent-fractions-svg" viewBox="0 0 700 380" role="img" aria-label={accessibleName}>
        <text x="24" y="28" className="primary-svg-kicker">等值分数 · 同一整体，改变等分的细度</text>
        <text x="24" y="54" className="primary-svg-small">把每一个原来的小份再平均分成 k 份；整体大小不变</text>
        <text x="24" y="91" className="primary-svg-label">{stage.title}</text>
        {valid && !refined && Array.from({ length: n }, (_, index) => (
          <g key={`whole-${index}`} data-testid={index === 0 ? 'equivalent-fractions-whole' : undefined}>
            <rect
              x={x0 + index * groupWidth}
              y={y}
              width={groupWidth}
              height={height}
              fill={index < a ? '#bde7dc' : '#f5f7fa'}
              stroke="#25324b"
              strokeWidth="2"
            />
            <text x={x0 + index * groupWidth + groupWidth / 2} y={y + 48} textAnchor="middle" className="equivalent-fractions-cell-label">{index + 1}</text>
          </g>
        ))}
        {valid && refined && Array.from({ length: n * k }, (_, index) => (
          <rect
            key={`subpart-${index}`}
            data-testid={index === 0 ? 'equivalent-fractions-refined-whole' : undefined}
            x={x0 + index * cellWidth}
            y={y}
            width={cellWidth}
            height={height}
            fill={index < a * k ? '#bde7dc' : '#f5f7fa'}
            stroke="#516174"
            strokeWidth="0.7"
          />
        ))}
        {valid && refined && Array.from({ length: n + 1 }, (_, index) => (
          <line
            key={`group-boundary-${index}`}
            x1={x0 + index * groupWidth}
            y1={y - 2}
            x2={x0 + index * groupWidth}
            y2={y + height + 2}
            stroke="#25324b"
            strokeWidth="2.5"
          />
        ))}
        {valid && (
          <>
            <text x={x0 + totalWidth / 2} y="119" textAnchor="middle" className="primary-svg-label">同一个整体 = {n} 份{refined ? ` = ${n * k} 个小份` : ''}</text>
            <text x={x0} y="248" textAnchor="start" className="primary-svg-label">原来选中 {a} 份（每份 1/{n}）</text>
            {refined && <text x={x0 + totalWidth} y="276" textAnchor="end" className="primary-svg-label">现在选中 {a * k} 份（每份 1/{n * k}）</text>}
          </>
        )}
        <text x="350" y="329" textAnchor="middle" className="primary-svg-caption" data-testid="equivalent-fractions-formula">
          {valid && showEquation ? `${a}/${n} = ${a * k}/${n * k}` : valid ? '整体不变：每一份再等分，选中的总量也不变' : '等式暂不显示：请先修正不合法参数'}
        </text>
        <text x="350" y="357" textAnchor="middle" className="primary-svg-small">只改变表示的等分数，不改变所表示的量</text>
      </svg>
      <div className="primary-animation-readout equivalent-fractions-readout" data-testid="equivalent-fractions-readout">
        {valid ? (
          <>
            <span><small>原分数</small><strong>{a}/{n}</strong></span>
            <span><small>同乘因子</small><strong>× {k} / × {k}</strong></span>
            <span><small>等值表示</small><strong>{showEquation ? `${a * k}/${n * k}` : '第 3 步显示'}</strong></span>
          </>
        ) : <strong>{message}</strong>}
      </div>
      <p className="primary-animation-note">原来每份再平均分成 k 份，选中的每一份也变成 k 个更小的份；因此分子和分母同乘 k，表示的仍是同一部分。此处不演示约分、通分或分数运算。</p>
      <span className="sr-only" data-testid="equivalent-fractions-accessible-description">{accessibleName}</span>
    </div>
  );
}
