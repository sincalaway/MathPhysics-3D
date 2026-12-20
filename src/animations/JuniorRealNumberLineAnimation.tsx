import type { AnimationProps } from './types';
import {
  classifySquareRoot,
  formatSquareRoot,
  normalizeRadicand,
} from '../lib/juniorRealNumbers';

const VIEW_WIDTH = 760;
const VIEW_HEIGHT = 470;
const NUMBER_LINE_MIN = -2;
const NUMBER_LINE_MAX = 4;
const NUMBER_LINE_LEFT = 76;
const NUMBER_LINE_RIGHT = 704;
const NUMBER_LINE_Y = 363;

function clampProgress(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}

function formatNumber(value: number): string {
  if (Object.is(value, -0)) return '0';
  return Number.isInteger(value) ? String(value) : String(value).replace('-', '−');
}

function numberLineX(value: number): number {
  const bounded = Math.max(NUMBER_LINE_MIN, Math.min(NUMBER_LINE_MAX, value));
  const fraction = (bounded - NUMBER_LINE_MIN) / (NUMBER_LINE_MAX - NUMBER_LINE_MIN);
  return NUMBER_LINE_LEFT + fraction * (NUMBER_LINE_RIGHT - NUMBER_LINE_LEFT);
}

export default function JuniorRealNumberLineAnimation({ params, progress, quality: _quality }: AnimationProps) {
  const radicand = normalizeRadicand(params.radicand);
  const root = classifySquareRoot(radicand);
  const normalizedProgress = clampProgress(progress);
  const percent = Math.round(normalizedProgress * 100);
  const rootText = formatSquareRoot(root);
  const kindText = root.kind === 'rational' ? '有理数' : '无理数';
  const intervalText = root.exactValue === null
    ? `${root.lowerInteger} < √${radicand} < ${root.upperInteger}`
    : `√${radicand} = ${root.exactValue}`;
  const rootX = numberLineX(root.value);
  const accessibleLabel = `实数分类与数轴表示。有理数能写成两个整数之比，分母不为 0；无理数不能写成两个整数之比；两类数不相交，合起来是实数。自然数包含于整数，整数包含于有理数，有理数包含于实数。数轴上的每个点对应唯一实数。当前 ${rootText}，属于${kindText}${root.exactValue === null ? `，并且 ${intervalText}` : ''}。数轴上的绘图位置使用有限小数近似。进度 ${percent}% 只切换讲解阶段，不表示真实时间。`;
  const phaseLabel = normalizedProgress < 1 / 3
    ? '第 1 步：实数分成互不重叠的有理数与无理数。'
    : normalizedProgress < 2 / 3
      ? '第 2 步：有理数与无理数合起来是实数；数轴点有唯一实数坐标。'
      : `第 3 步：${rootText}属于${kindText}，数轴上约在 ${formatNumber(root.lowerInteger)} 与 ${formatNumber(root.upperInteger)} 之间。`;
  const revealLine = normalizedProgress >= 1 / 3;
  const emphasizeRoot = normalizedProgress >= 2 / 3;

  return (
    <div className="primary-animation-stage junior-real-number-stage" data-testid="junior-real-number-stage">
      <svg className="primary-svg junior-real-number-svg" viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} role="img" aria-label={accessibleLabel}>
        <title>{accessibleLabel}</title>
        <text x="26" y="28" className="primary-svg-kicker">实数：有理数与无理数互不重叠，合起来覆盖数轴</text>
        <text x="26" y="51" className="primary-svg-small">示例只选取 2 至 10 的整数根号；小数刻度用于近似定位</text>

        <rect x="26" y="70" width="708" height="170" rx="15" fill="#111e2d" stroke="#74869a" strokeWidth="1.5" />
        <text x="48" y="98" className="primary-svg-label" fill="#d8e2ee">R 实数 = Q 有理数 ∪ (R∖Q) 无理数</text>
        <rect x="45" y="111" width="426" height="108" rx="12" fill="#152b35" stroke="#70d8c0" strokeOpacity="0.9" strokeWidth="1.5" />
        <text x="62" y="137" className="primary-svg-label" fill="#70d8c0">Q 有理数</text>
        <text x="62" y="160" className="primary-svg-small">可写成 p/q，p、q 为整数且 q ≠ 0</text>
        <text x="62" y="184" className="primary-svg-caption">N ⊂ Z ⊂ Q；例如 −1、1/2、√4=2</text>
        <text x="62" y="207" className="primary-svg-caption">有限小数或循环小数都属于有理数</text>

        <rect x="489" y="111" width="226" height="108" rx="12" fill="#2d2738" stroke="#f0c66f" strokeOpacity="0.9" strokeWidth="1.5" />
        <text x="507" y="137" className="primary-svg-label" fill="#f0c66f">R∖Q 无理数</text>
        <text x="507" y="160" className="primary-svg-small">不能写成两个整数之比</text>
        <text x="507" y="184" className="primary-svg-caption">无限且不循环小数</text>
        <text x="507" y="207" className="primary-svg-caption">例如 √2、π</text>

        <text x="26" y="277" className="primary-svg-label">数轴上的点与实数一一对应</text>
        <g opacity={revealLine ? 1 : 0.35}>
          <line x1={NUMBER_LINE_LEFT} y1={NUMBER_LINE_Y} x2={NUMBER_LINE_RIGHT} y2={NUMBER_LINE_Y} stroke="#9bb0c4" strokeWidth="2" />
          <path d={`M ${NUMBER_LINE_RIGHT} ${NUMBER_LINE_Y} l -9 -6 v 12 z`} fill="#9bb0c4" />
          {Array.from({ length: NUMBER_LINE_MAX - NUMBER_LINE_MIN + 1 }, (_, index) => {
            const value = NUMBER_LINE_MIN + index;
            const x = numberLineX(value);
            return (
              <g key={value}>
                <line x1={x} y1={NUMBER_LINE_Y - 8} x2={x} y2={NUMBER_LINE_Y + 8} stroke="#9bb0c4" strokeWidth="1.5" />
                <text x={x} y={NUMBER_LINE_Y + 29} textAnchor="middle" className="primary-svg-caption">{formatNumber(value)}</text>
              </g>
            );
          })}
          {[{ value: -1, label: '−1' }, { value: 0.5, label: '1/2' }, { value: 2, label: '2' }].map(({ value, label }) => {
            const x = numberLineX(value);
            return (
              <g key={label}>
                <circle cx={x} cy={NUMBER_LINE_Y} r="5" fill="#70d8c0" />
                <text x={x} y={NUMBER_LINE_Y + 53} textAnchor="middle" className="primary-svg-caption" fill="#70d8c0">{label} ∈ Q</text>
              </g>
            );
          })}
          <g opacity={emphasizeRoot ? 1 : 0.55} data-testid="junior-real-number-point">
            <line x1={rootX} y1={NUMBER_LINE_Y - 1} x2={rootX} y2={NUMBER_LINE_Y - 31} stroke="#f0c66f" strokeWidth="2" />
            <circle cx={rootX} cy={NUMBER_LINE_Y} r="7" fill="#f0c66f" stroke="#fff1c2" strokeWidth="1.5" />
            <text x={rootX} y={NUMBER_LINE_Y - 40} textAnchor="middle" className="primary-svg-small" fill="#f0c66f" data-testid="junior-real-number-location">{rootText}</text>
          </g>
        </g>
        <text x="380" y="448" textAnchor="middle" className="primary-svg-caption" data-testid="junior-real-number-interval">{intervalText}；黄色点为当前根号示例，位置按小数近似绘制</text>
      </svg>
      <div className="primary-animation-readout" data-testid="junior-real-number-readout">
        <span>当前示例<strong>{rootText}</strong></span>
        <span>数的类别<strong data-testid="junior-real-number-classification">{kindText}（实数）</strong></span>
        <span>数轴夹逼<strong>{intervalText}</strong></span>
        <span>集合关系<strong>N ⊂ Z ⊂ Q ⊂ R，Q 与 R∖Q 不相交</strong></span>
      </div>
      <p className="primary-animation-note" data-testid="junior-real-number-progress">{phaseLabel} 进度 {percent}% 只切换讲解阶段，不表示真实时间或数轴刻度精度。</p>
    </div>
  );
}
