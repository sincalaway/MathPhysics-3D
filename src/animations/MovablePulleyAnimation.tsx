import { movablePulleyState } from '../lib/movablePulley';
import type { AnimationProps } from './types';

function format(value: number, maximumFractionDigits = 2): string {
  return value.toLocaleString('en-US', { maximumFractionDigits });
}

const explanationSteps = [
  '动滑轮与负载一起升降；负载由两段绷紧的绳子支撑。',
  '理想绳两段张力相同，匀速时 2T=G，因此自由端拉力 F=T=G/2。',
  '绳长不变：负载每上升 h，两段支撑绳各缩短 h，绳端需向下移动 2h。',
  '输入功 F·(2h)=Gh，与重力势能增加相等；100% 仅属于理想无损模型。',
];

export default function MovablePulleyAnimation({ params, progress }: AnimationProps) {
  const weight = params.weight ?? 40;
  const height = params.height ?? 0.6;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const state = movablePulleyState(weight, height);
  const stepIndex = Math.min(explanationSteps.length - 1, Math.floor(fraction * explanationSteps.length));

  const initialCenterY = 228;
  const risePixels = height * 55 * fraction;
  const centerY = initialCenterY - risePixels;
  const initialRopeEndY = 150;
  const ropeEndY = initialRopeEndY + 2 * risePixels;
  const currentHeight = height * fraction;
  const currentRopePull = 2 * currentHeight;
  const accessibleLabel = `理想动滑轮示意：负载重力 G=${format(weight, 0)} 牛，负载目标上升高度 h=${format(height)} 米；两段支撑绳张力相等，拉力 F=${format(state.effortForceN)} 牛，绳端需向下拉 ${format(state.ropePullDistanceM)} 米；输入功和有用输出功均为 ${format(state.usefulWorkJ)} 焦耳，理想效率 100%。画面进度表示目标提升过程的比例而非时间；上方定滑轮仅改变拉力方向。`;

  return (
    <div className="physics-model-stage movable-pulley-stage">
      <div
        className="lever-balance-scroll movable-pulley-scroll"
        role="region"
        aria-label="动滑轮图形，可用左右方向键横向查看"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            event.currentTarget.scrollLeft += event.key === 'ArrowRight' ? 48 : -48;
          }
        }}
      >
        <svg className="physics-visual lever-balance-visual movable-pulley-visual" viewBox="0 0 700 340" role="img" aria-label={accessibleLabel}>
          <defs>
            <marker id="movable-pulley-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
            </marker>
            <marker id="movable-pulley-weight-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#ff8d8d" />
            </marker>
            <marker id="movable-pulley-distance-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" />
            </marker>
          </defs>

          <text x="20" y="25" className="physics-svg-title">理想单个动滑轮 · 省力与费距离</text>
          <line x1="112" y1="43" x2="274" y2="43" className="lever-beam" />
          <line x1="148" y1="43" x2="148" y2="52" stroke="#edc879" strokeWidth="4" />
          <line x1="214" y1="43" x2="214" y2="48" stroke="#edc879" strokeWidth="4" />
          <text x="91" y="66" className="lever-small-label">绳端固定</text>
          <text x="244" y="43" className="lever-small-label">定滑轮仅改方向</text>

          <path
            d={`M 148 52 L 148 ${centerY} C 148 ${centerY + 29} 192 ${centerY + 29} 192 ${centerY} L 192 70 C 192 42 236 42 236 70 L 236 ${ropeEndY}`}
            fill="none"
            stroke="#73c8ff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="214" cy="70" r="22" fill="#172b40" stroke="#a299ff" strokeWidth="4" />
          <circle cx="214" cy="70" r="4" fill="#edc879" />
          <circle data-testid="movable-pulley-wheel" cx="170" cy={centerY} r="22" fill="#172b40" stroke="#70d8c0" strokeWidth="4" />
          <circle cx="170" cy={centerY} r="4" fill="#edc879" />
          <line x1="170" y1={centerY + 22} x2="170" y2={centerY + 34} stroke="#70d8c0" strokeWidth="4" />
          <rect data-testid="movable-pulley-load" x="134" y={centerY + 34} width="72" height="31" rx="5" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
          <text x="170" y={centerY + 54} textAnchor="middle" className="lever-small-label">负载</text>

          <line x1="170" y1={centerY + 65} x2="170" y2={centerY + 98} stroke="#ff8d8d" strokeWidth="3" markerEnd="url(#movable-pulley-weight-arrow)" />
          <text x="178" y={centerY + 96} className="physics-svg-label">G 向下</text>
          <line x1="270" y1="104" x2="270" y2="147" stroke="#73c8ff" strokeWidth="3" markerEnd="url(#movable-pulley-force-arrow)" />
          <text x="279" y="119" className="physics-svg-label">F={format(state.effortForceN)} N</text>
          <text x="279" y="135" className="lever-small-label">向下拉绳</text>
          <circle data-testid="movable-pulley-rope-end" cx="236" cy={ropeEndY} r="5" fill="#edc879" />

          <line x1="99" y1={initialCenterY} x2="99" y2={centerY} stroke="#edc879" strokeWidth="2" markerStart="url(#movable-pulley-distance-arrow)" markerEnd="url(#movable-pulley-distance-arrow)" />
          <line x1="103" y1={initialCenterY} x2="131" y2={initialCenterY} stroke="#edc879" strokeDasharray="4 4" />
          <line x1="103" y1={centerY} x2="131" y2={centerY} stroke="#edc879" strokeDasharray="4 4" />
          <text x="20" y={Math.min(initialCenterY, centerY) - 8} className="lever-arm-label">h={format(currentHeight)} m / {format(height)} m</text>

          <line x1="258" y1={initialRopeEndY} x2="258" y2={ropeEndY} stroke="#edc879" strokeWidth="2" markerStart="url(#movable-pulley-distance-arrow)" markerEnd="url(#movable-pulley-distance-arrow)" />
          <text x="266" y={Math.max(172, (initialRopeEndY + ropeEndY) / 2)} className="lever-arm-label">拉绳 {format(currentRopePull)} / {format(state.ropePullDistanceM)} m</text>
          <text x="24" y="317" className="lever-small-label">两段支撑绳各缩短 h；示意不按滑轮尺寸或力值缩放</text>

          <line x1="382" y1="45" x2="382" y2="318" className="lever-divider" />
          <text x="404" y="68" className="physics-svg-title">力与距离的交换</text>
          <text x="407" y="105" className="lever-equation">2T = G</text>
          <text x="407" y="137" className="lever-equation">F = T = G/2</text>
          <text x="407" y="174" className="lever-torque-label">绳端位移 s_rope = 2h</text>
          <text x="407" y="205" className="lever-torque-label">输入功 W_in = F × 2h</text>
          <text x="407" y="236" className="lever-torque-label">有用输出 W_useful = Gh</text>
          <text x="407" y="275" className="lever-equation">W_in = W_useful = {format(state.usefulWorkJ)} J</text>
          <text x="407" y="306" className="lever-net-label">η = 100%（理想模型）</text>
        </svg>
      </div>

      <div className="physics-readouts movable-pulley-readouts" data-testid="movable-pulley-readout" aria-live="polite">
        <div><span>自由端拉力 F</span><strong>{format(state.effortForceN)} N</strong></div>
        <div><span>需拉绳距离 2h</span><strong>{format(state.ropePullDistanceM)} m</strong></div>
        <div><span>输入功 W_in</span><strong>{format(state.inputWorkJ)} J</strong></div>
        <div><span>有用输出功 W_useful</span><strong>{format(state.usefulWorkJ)} J</strong></div>
        <div><span>理想效率 η</span><strong>{format(state.efficiencyPercent, 0)}%</strong></div>
      </div>
      <p className="physics-caption" data-testid="movable-pulley-step" role="status">讲解步骤 {stepIndex + 1}/4：{explanationSteps[stepIndex]}</p>
      <p className="physics-caption">理想单个动滑轮由两段绳支撑，G&gt;0；绳轻且不可伸长，滑轮无质量且无摩擦。上方定滑轮只改变拉力方向。真实装置的摩擦和部件质量未纳入，实际效率不保证为 100%。进度表示目标提升比例而非时间；图示箭头只示方向。</p>
    </div>
  );
}
