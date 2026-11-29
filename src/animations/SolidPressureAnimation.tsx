import { solidPressureState } from '../lib/solidPressure';
import type { AnimationProps } from './types';

function format(value: number, maximumFractionDigits = 0): string {
  return value.toLocaleString('en-US', { maximumFractionDigits });
}

const explanationSteps = [
  '先辨认垂直于接触面的压力；本例是静止物体置于水平支承面。',
  '把接触面积从平方厘米换算为平方米，再用 p=F⊥/S 计算平均压强。',
  '保持垂直压力不变，接触面积加倍，平均压强减半。',
];

export default function SolidPressureAnimation({ params, progress }: AnimationProps) {
  const normalForce = params.normalForce ?? 60;
  const contactArea = params.contactArea ?? 20;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const stepIndex = Math.min(explanationSteps.length - 1, Math.floor(fraction * explanationSteps.length));
  const state = solidPressureState(normalForce, contactArea);
  const doubledAreaState = solidPressureState(normalForce, contactArea * 2);
  const contactWidth = 70 + ((contactArea - 10) / 90) * 190;
  const blockX = 190 - contactWidth / 2;
  const pressureText = format(state.pressurePa);
  const doubledPressureText = format(doubledAreaState.pressurePa);
  const accessibleLabel = `固体接触面平均压强示意：垂直压力 ${format(normalForce)} 牛，实际接触面积 ${format(contactArea)} 平方厘米，换算为 ${state.contactAreaM2.toFixed(4)} 平方米，平均压强 ${pressureText} 帕；保持压力不变并把面积加倍后，平均压强为 ${doubledPressureText} 帕。仅在物体静止于水平支承面且无其他竖直外力时，支持力大小等于重力；一般情形不能直接把垂直压力等同于重力。箭头仅示方向，接触面的局部压强分布未模拟。`;

  return (
    <div className="physics-model-stage solid-pressure-stage">
      <div
        className="solid-pressure-scroll"
        role="region"
        aria-label="固体压强图形，可用左右方向键横向查看"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            event.currentTarget.scrollLeft += event.key === 'ArrowRight' ? 48 : -48;
          }
        }}
      >
        <svg className="physics-visual solid-pressure-visual" viewBox="0 0 760 330" role="img" aria-label={accessibleLabel}>
          <defs>
            <marker id="solid-pressure-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
            </marker>
            <marker id="solid-pressure-reaction-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
            </marker>
            <marker id="solid-pressure-dimension-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" />
            </marker>
          </defs>
          <text x="24" y="25" className="physics-svg-title">静止物体 · 水平支承面</text>
          <line x1="38" y1="239" x2="345" y2="239" className="lever-beam" />
          <rect x={blockX} y="126" width={contactWidth} height="91" rx="7" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
          <text x="190" y="176" textAnchor="middle" className="physics-svg-title">物体</text>
          <line x1="190" y1="57" x2="190" y2="111" stroke="#73c8ff" strokeWidth="3" markerEnd="url(#solid-pressure-force-arrow)" />
          <text x="201" y="76" className="physics-svg-label">F⊥ = {format(normalForce)} N</text>
          <line x1="190" y1="286" x2="190" y2="246" stroke="#70d8c0" strokeWidth="3" markerEnd="url(#solid-pressure-reaction-arrow)" />
          <text x="201" y="282" className="physics-svg-label">支持力 N={format(normalForce)} N</text>
          <rect x={blockX} y="218" width={contactWidth} height="11" rx="3" className="solid-pressure-contact-patch" />
          <line x1={blockX} y1="255" x2={blockX + contactWidth} y2="255" stroke="#edc879" strokeWidth="2" markerStart="url(#solid-pressure-dimension-arrow)" markerEnd="url(#solid-pressure-dimension-arrow)" />
          <text x="190" y="274" textAnchor="middle" className="solid-pressure-area-label">接触面积 S = {format(contactArea)} cm²</text>
          <text x="30" y="316" className="physics-svg-caption">色带表示接触面；图形不按实际尺寸或局部受力分布绘制</text>
          <line x1="370" y1="42" x2="370" y2="304" className="lever-divider" />
          <text x="397" y="53" className="physics-svg-title">平均压强</text>
          <text x="397" y="89" className="lever-equation">p = F⊥ / S</text>
          <text x="397" y="125" className="solid-pressure-equation">S = {format(contactArea)} cm² = {state.contactAreaM2.toFixed(4)} m²</text>
          <text x="397" y="158" className="solid-pressure-equation">p = {format(normalForce)} / {state.contactAreaM2.toFixed(4)}</text>
          <text x="397" y="190" className="lever-net-label">p = {pressureText} Pa</text>
          <line x1="397" y1="210" x2="724" y2="210" className="lever-divider" />
          <text x="397" y="241" className="solid-pressure-area-label">同一 F，面积变为 2S</text>
          <text x="397" y="270" className="solid-pressure-equation">2S = {format(contactArea * 2)} cm²</text>
          <text x="397" y="300" className="solid-pressure-result">平均压强 = {doubledPressureText} Pa</text>
        </svg>
      </div>
      <div className="physics-readouts solid-pressure-readouts" data-testid="solid-pressure-readout" aria-live="polite">
        <div><span>垂直压力 F⊥</span><strong>{format(normalForce)} N</strong></div>
        <div><span>实际接触面积 S</span><strong>{format(contactArea)} cm²</strong></div>
        <div><span>平均压强 p</span><strong>{pressureText} Pa</strong></div>
      </div>
      <p className="physics-caption" data-testid="solid-pressure-step" role="status">讲解步骤 {stepIndex + 1}/3：{explanationSteps[stepIndex]}</p>
      <p className="physics-caption">p=F⊥/S 使用垂直于接触面的力大小；压强是标量，表示该接触面的平均值。1 cm²=10⁻⁴ m²，1 Pa=1 N/m²。仅在物体静止于水平支承面且无其他竖直外力或竖直加速度时，支持力大小等于重力；箭头只示方向，不表示局部压强或实际尺度。</p>
    </div>
  );
}
