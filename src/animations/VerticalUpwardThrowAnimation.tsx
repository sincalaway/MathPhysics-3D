import { verticalUpwardThrow } from '../lib/verticalUpwardThrow';
import type { AnimationProps } from './types';

const steps = [
  '以竖直向上为正方向，物体带有初速度 v₀。',
  '重力方向向下，所以加速度 a=−g。',
  '上升时速度逐渐减小，位移按 h=v₀t−½gt² 增加。',
  '最高点 v=0，但重力加速度仍向下。',
];

function boundedParameter(value: number | undefined, min: number, max: number, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;
}

function format(value: number): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  const rounded = Math.round((stable + Number.EPSILON) * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, '');
}

export default function VerticalUpwardThrowAnimation({ params, progress }: AnimationProps) {
  const initialSpeedMPerS = boundedParameter(params.initialSpeed, 4, 30, 20);
  const gravityMPerS2 = boundedParameter(params.gravity, 9, 10.6, 9.8);
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const target = verticalUpwardThrow(initialSpeedMPerS, 0, gravityMPerS2);
  const currentTimeS = target.timeToApexS * fraction;
  const current = verticalUpwardThrow(initialSpeedMPerS, currentTimeS, gravityMPerS2);
  const stepIndex = Math.min(steps.length - 1, Math.floor(fraction * steps.length));
  const heightFraction = target.maxHeightM > 0 ? current.heightM / target.maxHeightM : 0;
  const objectY = 322 - Math.max(0, Math.min(1, heightFraction)) * 180;
  const atApex = fraction >= 1;
  const label = `竖直上抛上升阶段。向上为正，初速度 ${format(initialSpeedMPerS)} 米每秒，重力加速度大小 ${format(gravityMPerS2)} 米每二次方秒、方向向下。讲解进度 ${Math.round(fraction * 100)}%，对应计算用时刻 ${format(currentTimeS)} 秒；当前相对抛出位置高度 ${format(current.heightM)} 米，向上速度 ${format(current.velocityMPerS)} 米每秒，加速度仍为向下 ${format(gravityMPerS2)} 米每二次方秒。${atApex ? '已到最高点，速度为零，加速度仍向下。' : ''}只画上升阶段；图形不按真实比例，进度不是实验计时。`;

  return (
    <>
      <div className="senior-physics-stage" role="region" aria-label="竖直上抛上升阶段示意图">
        <svg className="senior-physics-svg" viewBox="0 0 720 380" role="img" aria-label={label} data-testid="vertical-throw-svg">
          <defs>
            <marker id="vertical-throw-up-arrow" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 10 L 10 10 L 5 0 z" fill="#73c8ff" />
            </marker>
            <marker id="vertical-throw-down-arrow" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 0 L 5 10 z" fill="#edc879" />
            </marker>
          </defs>
          <text x="360" y="28" textAnchor="middle" className="senior-physics-title">竖直上抛：只看上升到最高点</text>
          <line x1="190" y1="112" x2="190" y2="322" stroke="rgba(190,213,239,.35)" strokeWidth="3" strokeDasharray="7 7" />
          <line x1="132" y1="322" x2="248" y2="322" stroke="rgba(190,213,239,.55)" strokeWidth="2" />
          <text x="260" y="328" className="senior-physics-small">抛出位置（h=0）</text>
          <circle cx="190" cy={objectY} r="18" fill="#73c8ff" stroke="#d9f3ff" strokeWidth="2" data-testid="vertical-throw-object" />
          {current.velocityMPerS > 0 && (
            <line data-testid="vertical-throw-velocity-arrow" x1="248" y1={objectY - 8} x2="248" y2={objectY - 48} stroke="#73c8ff" strokeWidth="3" markerEnd="url(#vertical-throw-up-arrow)" />
          )}
          <text x="264" y={objectY + 6} className="senior-physics-label">v = {format(current.velocityMPerS)} m/s</text>
          <line data-testid="vertical-throw-gravity-arrow" x1="500" y1="132" x2="500" y2="188" stroke="#edc879" strokeWidth="3" markerEnd="url(#vertical-throw-down-arrow)" />
          <text x="516" y="156" className="senior-physics-small">a = −g = −{format(gravityMPerS2)} m/s²（向下）</text>
          <text x="360" y="274" textAnchor="middle" className="senior-physics-label">h = {format(current.heightM)} m　　t = {format(currentTimeS)} s</text>
          <text x="360" y="302" textAnchor="middle" className="senior-physics-small">最高点：v = 0；a 仍为 −g</text>
          <text x="360" y="358" textAnchor="middle" className="senior-physics-caption">虚线仅示上升方向；图形不按真实比例，不表示地面或下降过程</text>
        </svg>
        <div className="senior-physics-readouts physics-readouts" data-testid="vertical-throw-readout" aria-live="polite">
          <div><span>上升时间 t</span><strong>{format(currentTimeS)} s</strong></div>
          <div><span>当前高度 h</span><strong>{format(current.heightM)} m</strong></div>
          <div><span>当前速度 v</span><strong>{format(current.velocityMPerS)} m/s</strong></div>
          <div><span>加速度 a</span><strong>−{format(gravityMPerS2)} m/s²</strong></div>
          <div><span>最高点高度</span><strong>{format(target.maxHeightM)} m</strong></div>
        </div>
        <p className="senior-physics-note" data-testid="vertical-throw-status" role="status">仅模拟 0≤t≤v₀/g 的上升阶段；最高点速度为零，但重力加速度仍向下。进度只是讲解用时，不是真实计时；不模拟下降、地面或碰撞。</p>
      </div>
      <p className="physics-caption" data-testid="vertical-throw-step" role="status">讲解步骤 {stepIndex + 1}/{steps.length}：{steps[stepIndex]}</p>
    </>
  );
}
