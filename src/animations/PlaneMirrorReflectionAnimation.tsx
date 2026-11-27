import { reflectionAngle } from '../lib/physics';
import type { AnimationProps } from './types';

const radians = (degrees: number) => degrees * Math.PI / 180;
const rayLength = 132;

export default function PlaneMirrorReflectionAnimation({ params, progress }: AnimationProps) {
  const incidentAngle = params.incidentAngle ?? 40;
  const reflected = reflectionAngle(incidentAngle);
  const angle = radians(incidentAngle);
  const hitX = 300;
  const hitY = 164;
  const incidentX = hitX - rayLength * Math.sin(angle);
  const incidentY = hitY - rayLength * Math.cos(angle);
  const reflectedX = hitX + rayLength * Math.sin(angle);
  const reflectedY = hitY - rayLength * Math.cos(angle);
  const incomingProgress = Math.min(1, progress * 2);
  const outgoingProgress = Math.max(0, Math.min(1, (progress - 0.5) * 2));
  const arcRadius = 32;
  const arcX = hitX - arcRadius * Math.sin(angle);
  const arcY = hitY - arcRadius * Math.cos(angle);

  return (
    <div className="physics-model-stage reflection-stage">
      <svg className="physics-visual reflection-visual" viewBox="0 0 620 240" role="img" aria-label={`平面镜反射示意：入射角相对法线为 ${incidentAngle.toFixed(0)} 度，反射角为 ${reflected.toFixed(0)} 度`}>
        <defs>
          <marker id="reflection-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" /></marker>
        </defs>
        <line x1="300" y1="34" x2="300" y2="202" className="reflection-normal" />
        <text x="310" y="48" className="physics-svg-label">法线 n</text>
        <line x1="68" y1="164" x2="532" y2="164" className="reflection-mirror" />
        <line x1="68" y1="171" x2="532" y2="171" className="reflection-mirror-edge" />
        <text x="470" y="195" className="physics-svg-label">平面镜</text>

        <line x1={incidentX} y1={incidentY} x2={hitX} y2={hitY} pathLength={rayLength} strokeDasharray={rayLength} strokeDashoffset={rayLength * (1 - incomingProgress)} className="reflection-ray reflection-ray--incident" markerEnd="url(#reflection-arrow)" />
        <line x1={hitX} y1={hitY} x2={reflectedX} y2={reflectedY} pathLength={rayLength} strokeDasharray={rayLength} strokeDashoffset={rayLength * (1 - outgoingProgress)} className="reflection-ray reflection-ray--reflected" markerEnd="url(#reflection-arrow)" />
        <circle cx={hitX} cy={hitY} r="4" className="reflection-hit" />
        <path d={`M ${hitX} ${hitY - arcRadius} A ${arcRadius} ${arcRadius} 0 0 0 ${arcX} ${arcY}`} className="reflection-angle-arc" />
        <path d={`M ${hitX} ${hitY - arcRadius} A ${arcRadius} ${arcRadius} 0 0 1 ${hitX + arcRadius * Math.sin(angle)} ${hitY - arcRadius * Math.cos(angle)}`} className="reflection-angle-arc" />
        <text x={hitX - 61} y={hitY - 42} className="reflection-angle-label">θᵢ = {incidentAngle.toFixed(0)}°</text>
        <text x={hitX + 34} y={hitY - 42} className="reflection-angle-label">θᵣ = {reflected.toFixed(0)}°</text>
        <text x={incidentX - 4} y={incidentY - 8} textAnchor="end" className="physics-svg-label">入射光线</text>
        <text x={reflectedX + 4} y={reflectedY - 8} className="physics-svg-label">反射光线</text>
      </svg>
      <div className="reflection-equation" aria-live="polite"><span>相对法线测量</span><strong>θᵣ = θᵢ = {reflected.toFixed(0)}°</strong></div>
      <p className="physics-caption">播放先描出入射光线，再显示反射光线。镜面水平、法线垂直；角度均从法线量起，光线和角弧均为二维示意。</p>
    </div>
  );
}
