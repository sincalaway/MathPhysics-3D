import { verticalUpwardDescent } from '../lib/verticalUpwardDescent';
import type { AnimationProps } from './types';

const steps = [
  '在最高点，速度为零；重力加速度仍然向下。',
  '从最高点另计下降时间 τ，向上为正时 v=−gτ。',
  '下降过程中高度按 h=hₘₐₓ−½gτ² 减小。',
  '回到抛出高度时 h=0、v=−v₀；不模拟碰撞。',
];

function boundedParameter(value: number | undefined, min: number, max: number, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;
}

function format(value: number): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  const rounded = Math.round((stable + Math.sign(stable || 1) * Number.EPSILON) * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, '');
}

export default function VerticalUpwardDescentAnimation({ params, progress }: AnimationProps) {
  const initialSpeedMPerS = boundedParameter(params.initialSpeed, 4, 30, 20);
  const gravityMPerS2 = boundedParameter(params.gravity, 9, 10.6, 9.8);
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const target = verticalUpwardDescent(initialSpeedMPerS, 0, gravityMPerS2);
  const descentTimeS = target.descentDurationS * fraction;
  const current = verticalUpwardDescent(initialSpeedMPerS, descentTimeS, gravityMPerS2);
  const stepIndex = Math.min(steps.length - 1, Math.floor(fraction * steps.length));
  const heightFraction = target.maxHeightM > 0 ? current.heightM / target.maxHeightM : 0;
  const objectY = 322 - Math.max(0, Math.min(1, heightFraction)) * 180;
  const atApex = fraction <= 0;
  const atLaunchHeight = fraction >= 1;
  const label = `竖直上抛最高点至抛出高度的理想下降示意图。向上为正，初速度 ${format(initialSpeedMPerS)} 米每秒，重力加速度大小 ${format(gravityMPerS2)} 米每二次方秒、方向向下。自最高点起下降 ${format(current.descentTimeS)} 秒，总经过时间 ${format(current.totalElapsedTimeS)} 秒；相对抛出位置高度 ${format(current.heightM)} 米，有符号速度 ${format(current.velocityMPerS)} 米每秒，加速度向下 ${format(gravityMPerS2)} 米每二次方秒。${atApex ? '位于最高点，速度为零。' : ''}${atLaunchHeight ? '已返回抛出高度，速度向下且大小等于初速度；不表示碰撞。' : ''}只画至抛出高度；图形不按真实比例，进度不是实验计时。`;

  return (
    <>
      <div className="senior-physics-stage" role="region" aria-label="竖直上抛从最高点下降至抛出高度示意图">
        <svg className="senior-physics-svg" viewBox="0 0 720 380" role="img" aria-label={label} data-testid="vertical-descent-svg">
          <defs>
            <marker id="vertical-descent-down-arrow" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 0 L 5 10 z" fill="#73c8ff" />
            </marker>
            <marker id="vertical-descent-gravity-arrow" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 0 L 5 10 z" fill="#edc879" />
            </marker>
          </defs>
          <text x="360" y="28" textAnchor="middle" className="senior-physics-title">竖直上抛：最高点下降至抛出高度</text>
          <line x1="190" y1="112" x2="190" y2="322" stroke="rgba(190,213,239,.35)" strokeWidth="3" strokeDasharray="7 7" />
          <line x1="132" y1="322" x2="248" y2="322" stroke="rgba(190,213,239,.55)" strokeWidth="2" />
          <text x="260" y="328" className="senior-physics-small">抛出高度（h=0；不表示地面）</text>
          <text x="190" y="102" textAnchor="middle" className="senior-physics-small">最高点</text>
          <circle cx="190" cy={objectY} r="18" fill="#73c8ff" stroke="#d9f3ff" strokeWidth="2" data-testid="vertical-descent-object" />
          {current.velocityMPerS < 0 && (
            <line data-testid="vertical-descent-velocity-arrow" x1="248" y1={objectY + 8} x2="248" y2={Math.min(370, objectY + 48)} stroke="#73c8ff" strokeWidth="3" markerEnd="url(#vertical-descent-down-arrow)" />
          )}
          <text x="264" y={objectY + 6} className="senior-physics-label">v = {format(current.velocityMPerS)} m/s</text>
          <line data-testid="vertical-descent-gravity-arrow" x1="500" y1="132" x2="500" y2="188" stroke="#edc879" strokeWidth="3" markerEnd="url(#vertical-descent-gravity-arrow)" />
          <text x="516" y="156" className="senior-physics-small">a = −g = −{format(gravityMPerS2)} m/s²（向下）</text>
          <text x="360" y="274" textAnchor="middle" className="senior-physics-label">h = {format(current.heightM)} m　　τ = {format(descentTimeS)} s</text>
          <text x="360" y="302" textAnchor="middle" className="senior-physics-small">从抛出起总时间 t = {format(current.totalElapsedTimeS)} s</text>
          <text x="360" y="358" textAnchor="middle" className="senior-physics-caption">示意仅到抛出高度；图形不按真实比例，不表示地面或碰撞</text>
        </svg>
        <div className="senior-physics-readouts physics-readouts" data-testid="vertical-descent-readout" aria-live="polite">
          <div><span>下降时间 τ</span><strong>{format(descentTimeS)} s</strong></div>
          <div><span>总经过时间 t</span><strong>{format(current.totalElapsedTimeS)} s</strong></div>
          <div><span>当前高度 h</span><strong>{format(current.heightM)} m</strong></div>
          <div><span>有符号速度 v</span><strong>{format(current.velocityMPerS)} m/s</strong></div>
          <div><span>加速度 a</span><strong>−{format(gravityMPerS2)} m/s²</strong></div>
        </div>
        <p className="senior-physics-note" data-testid="vertical-descent-status" role="status">仅模拟最高点至抛出高度，0≤τ≤v₀/g；返回端点 h=0、v=−v₀。抛出高度只是位移零点，不表示地面或碰撞。进度是讲解用时，不是真实计时。</p>
      </div>
      <p className="physics-caption" data-testid="vertical-descent-step" role="status">讲解步骤 {stepIndex + 1}/{steps.length}：{steps[stepIndex]}</p>
    </>
  );
}
