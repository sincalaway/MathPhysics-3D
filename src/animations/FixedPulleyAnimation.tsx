import { fixedPulleyState } from '../lib/fixedPulley';
import type { AnimationProps } from './types';

const GRAVITY = 9.8;
const steps = [
  '滑轮轴固定，负载由一段绳支撑。',
  '匀速时 T=G=mg，定滑轮不省力，机械优势为 1。',
  '绳长不变：负载上升 h，绳端向下移动同样的 h。',
  '输入功 Fh=mgh 与重力势能增加相等；100% 只属于理想模型。',
];

function format(value: number, maximumFractionDigits = 2): string {
  return value.toLocaleString('en-US', { maximumFractionDigits });
}

export default function FixedPulleyAnimation({ params, progress }: AnimationProps) {
  const mass = Number.isFinite(params.mass) && params.mass > 0 ? params.mass : 5;
  const height = Number.isFinite(params.height) && params.height > 0 ? params.height : 0.5;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const state = fixedPulleyState(mass, GRAVITY, height);
  const stepIndex = Math.min(steps.length - 1, Math.floor(fraction * steps.length));
  const initialLoadTop = 224;
  const liftPixels = 62 * height * fraction;
  const loadTop = initialLoadTop - liftPixels;
  const initialRopeEndY = 164;
  const ropeEndY = initialRopeEndY + liftPixels;
  const currentHeight = height * fraction;
  const weightText = format(state.loadWeightN);
  const heightText = format(height);
  const pullText = format(state.ropePullDistanceM);
  const workText = format(state.inputWorkJ);
  const accessibleLabel = `理想定滑轮示意：质量 ${format(mass, 1)} 千克，负载重力 G=${weightText} 牛；固定滑轮将向下的施力方向改为负载向上运动，但不省力；自由端拉力 F=${format(state.effortForceN)} 牛，负载上升 ${heightText} 米时绳端向下移动 ${pullText} 米；输入功和有用输出功均为 ${workText} 焦耳，机械优势 1，理想效率 100%。进度只示意等量反向位移，不代表真实时间；图形及力箭头不按比例绘制。`;

  return (
    <div className="physics-model-stage fixed-pulley-stage">
      <div
        className="fixed-pulley-scroll"
        role="region"
        aria-label="定滑轮图形，可用左右方向键横向查看"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            event.currentTarget.scrollLeft += event.key === 'ArrowRight' ? 48 : -48;
          }
        }}
      >
        <svg className="physics-visual fixed-pulley-visual" viewBox="0 0 700 340" role="img" aria-label={accessibleLabel}>
          <defs>
            <marker id="fixed-pulley-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
            </marker>
            <marker id="fixed-pulley-load-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#ff8d8d" />
            </marker>
            <marker id="fixed-pulley-distance-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" />
            </marker>
          </defs>

          <text x="20" y="24" className="physics-svg-title">理想定滑轮 · 改变方向，不省力</text>
          <line x1="138" y1="38" x2="330" y2="38" className="lever-beam" />
          <line x1="235" y1="38" x2="235" y2="46" stroke="#edc879" strokeWidth="4" />
          <circle cx="235" cy="80" r="30" fill="#172b40" stroke="#a299ff" strokeWidth="4" />
          <circle cx="235" cy="80" r="4" fill="#edc879" />
          <path d={`M 199 ${loadTop} L 199 80 A 36 36 0 0 1 271 80 L 271 ${ropeEndY}`} fill="none" stroke="#73c8ff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="115" y="67" className="lever-small-label">固定轴</text>
          <line x1="168" y1="72" x2="190" y2="80" stroke="#edc879" strokeWidth="1.5" />

          <rect data-testid="fixed-pulley-load" x="163" y={loadTop} width="72" height="38" rx="5" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
          <text x="199" y={loadTop + 24} textAnchor="middle" className="lever-small-label">负载 m</text>
          <line x1="145" y1={loadTop + 56} x2="145" y2={loadTop + 97} stroke="#ff8d8d" strokeWidth="3" markerEnd="url(#fixed-pulley-load-arrow)" />
          <text x="94" y={loadTop + 112} className="lever-force-label">G={weightText} N</text>
          <line x1="177" y1={loadTop + 58} x2="177" y2={loadTop + 14} stroke="#70d8c0" strokeWidth="3" markerEnd="url(#fixed-pulley-force-arrow)" />
          <text x="93" y={loadTop + 48} className="lever-small-label">T 向上</text>

          <circle data-testid="fixed-pulley-rope-end" cx="271" cy={ropeEndY} r="5" fill="#edc879" />
          <line x1="320" y1="107" x2="320" y2="154" stroke="#73c8ff" strokeWidth="3" markerEnd="url(#fixed-pulley-force-arrow)" />
          <text x="287" y="99" className="lever-force-label">F={format(state.effortForceN)} N</text>
          <text x="286" y="171" className="lever-small-label">向下拉自由端</text>

          <line x1="103" y1={initialLoadTop + 19} x2="103" y2={loadTop + 19} stroke="#edc879" strokeWidth="2" markerStart="url(#fixed-pulley-distance-arrow)" markerEnd="url(#fixed-pulley-distance-arrow)" />
          <line x1="108" y1={initialLoadTop + 19} x2="157" y2={initialLoadTop + 19} stroke="#edc879" strokeDasharray="4 4" />
          <line x1="108" y1={loadTop + 19} x2="157" y2={loadTop + 19} stroke="#edc879" strokeDasharray="4 4" />
          <text x="19" y={Math.min(initialLoadTop, loadTop) - 2} className="lever-arm-label">上升 h={format(currentHeight)} / {heightText} m</text>

          <line x1="349" y1={initialRopeEndY} x2="349" y2={ropeEndY} stroke="#edc879" strokeWidth="2" markerStart="url(#fixed-pulley-distance-arrow)" markerEnd="url(#fixed-pulley-distance-arrow)" />
          <text x="282" y={Math.max(207, (initialRopeEndY + ropeEndY) / 2)} className="lever-arm-label">下拉 s=h</text>
          <text x="22" y="316" className="lever-small-label">负载向上、绳端向下；位移大小相等，图示不按比例</text>

          <line x1="382" y1="45" x2="382" y2="318" className="lever-divider" />
          <text x="404" y="68" className="physics-svg-title">定滑轮不产生力的倍增</text>
          <text x="407" y="104" className="lever-equation">G = mg = {weightText} N</text>
          <text x="407" y="137" className="lever-equation">T = G；F = T = G</text>
          <text x="407" y="172" className="lever-torque-label">理想机械优势 MA = 1</text>
          <text x="407" y="205" className="lever-torque-label">绳端位移 s_rope = h = {pullText} m</text>
          <text x="407" y="238" className="lever-torque-label">W_in = Fh = mgh</text>
          <text x="407" y="273" className="lever-equation">W_in = W_useful = {workText} J</text>
          <text x="407" y="306" className="lever-net-label">η = 100%（理想模型）</text>
        </svg>
      </div>

      <div className="physics-readouts fixed-pulley-readouts" data-testid="fixed-pulley-readout" aria-live="polite">
        <div><span>负载重力 G</span><strong>{weightText} N</strong></div>
        <div><span>自由端拉力 F</span><strong>{format(state.effortForceN)} N</strong></div>
        <div><span>绳端下拉距离 h</span><strong>{format(state.ropePullDistanceM)} m</strong></div>
        <div><span>输入功 W_in</span><strong>{workText} J</strong></div>
        <div><span>理想机械优势 / 效率</span><strong>1 / {format(state.efficiencyPercent, 0)}%</strong></div>
      </div>
      <p className="physics-caption" data-testid="fixed-pulley-step" role="status">讲解步骤 {stepIndex + 1}/4：{steps[stepIndex]}</p>
      <p className="physics-caption">理想单个定滑轮轴固定，负载由一段绳支撑；假设轻且不可伸长的绳、无质量无摩擦滑轮，且负载匀速或准静态提升。定滑轮只改变施力方向，不省力也不省距离；真实摩擦和部件质量未纳入，实际效率不保证为 100%。进度只示意等量反向位移；图示箭头不按力值缩放。</p>
    </div>
  );
}
