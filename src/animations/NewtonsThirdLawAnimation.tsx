import { newtonsThirdLawState } from '../lib/newtonsThirdLaw';
import type { AnimationProps } from './types';

const explanationSteps = [
  '先标清两个物体和施力者：A 对 B 的力，B 同时对 A 的力。',
  '同一相互作用力对大小相等；滑块只改变这对力的共同大小。',
  '以向右为正，两力方向相反；分别画在 B 与 A 上，不画在同一物体上。',
  '单体受力图各自只含作用于该物体的力；合并 A+B 时，这对力属于系统内部。',
];

function format(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/\.?0+$/, '');
}

export default function NewtonsThirdLawAnimation({ params, progress }: AnimationProps) {
  const forceN = Number.isFinite(params.forceN) && params.forceN >= 0 && params.forceN <= 50 ? params.forceN : 20;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const stepIndex = Math.min(explanationSteps.length - 1, Math.floor(fraction * explanationSteps.length));
  const state = newtonsThirdLawState(forceN);
  const arrowLength = state.forceMagnitudeN * 1.6;
  const forceText = format(state.forceMagnitudeN);
  const aSignedText = `${state.forceOnAByB_N > 0 ? '+' : ''}${format(state.forceOnAByB_N)}`;
  const bSignedText = `${state.forceOnBByA_N > 0 ? '+' : ''}${format(state.forceOnBByA_N)}`;
  const accessibleLabel = `牛顿第三定律：A 对 B 的力为 ${bSignedText} 牛，作用在 B 上；B 对 A 的力为 ${aSignedText} 牛，作用在 A 上。两力大小均为 ${forceText} 牛，方向相反；不是同一物体上的平衡力。`;

  return (
    <>
      <div className="senior-physics-stage newtons-third-law-stage" role="region" aria-label="牛顿第三定律两物体受力图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
        <svg className="senior-physics-svg newtons-third-law-svg" viewBox="0 0 720 395" role="img" aria-label={accessibleLabel}>
          <defs>
            <marker id="newtons-third-law-arrow-left" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
            </marker>
            <marker id="newtons-third-law-arrow-right" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
            </marker>
          </defs>

          <text x="22" y="26" className="senior-physics-title">同一相互作用 · 两个物体 · 一对等大反向的力</text>
          <text x="222" y="61" textAnchor="middle" className="senior-physics-small">B 对 A 的力：作用在 A 上</text>
          <text x="498" y="61" textAnchor="middle" className="senior-physics-small">A 对 B 的力：作用在 B 上</text>
          {forceN > 0 ? (
            <>
              <line data-testid="third-law-force-on-a" x1="302" y1="105" x2={302 - arrowLength} y2="105" stroke="#73c8ff" strokeWidth="3" markerEnd="url(#newtons-third-law-arrow-left)" />
              <line data-testid="third-law-force-on-b" x1="338" y1="105" x2={338 + arrowLength} y2="105" stroke="#70d8c0" strokeWidth="3" markerEnd="url(#newtons-third-law-arrow-right)" />
              <text x="221" y="91" textAnchor="middle" className="senior-physics-title">{aSignedText} N</text>
              <text x="499" y="91" textAnchor="middle" className="senior-physics-title">+{forceText} N</text>
            </>
          ) : (
            <text x="360" y="104" textAnchor="middle" className="senior-physics-title">F = 0 N：两力大小均为零</text>
          )}

          <line x1="52" y1="232" x2="668" y2="232" className="senior-physics-track" />
          <rect x="132" y="154" width="170" height="68" rx="9" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
          <rect x="338" y="154" width="170" height="68" rx="9" fill="#183d36" stroke="#70d8c0" strokeWidth="2" />
          <circle cx="174" cy="228" r="13" fill="#182535" stroke="#b6c7d2" strokeWidth="2" />
          <circle cx="260" cy="228" r="13" fill="#182535" stroke="#b6c7d2" strokeWidth="2" />
          <circle cx="380" cy="228" r="13" fill="#182535" stroke="#b6c7d2" strokeWidth="2" />
          <circle cx="466" cy="228" r="13" fill="#182535" stroke="#b6c7d2" strokeWidth="2" />
          <text x="217" y="196" textAnchor="middle" className="senior-physics-title">物体 A</text>
          <text x="423" y="196" textAnchor="middle" className="senior-physics-title">物体 B</text>
          <text x="320" y="180" textAnchor="middle" className="senior-physics-small">相互作用</text>
          <line x1="302" y1="206" x2="338" y2="206" stroke="#edc879" strokeWidth="2" strokeDasharray="4 4" />

          <rect x="20" y="267" width="214" height="104" rx="8" fill="#14243a" stroke="#395675" />
          <rect x="253" y="267" width="214" height="104" rx="8" fill="#14243a" stroke="#395675" />
          <rect x="486" y="267" width="214" height="104" rx="8" fill="#1c2938" stroke="#687b8c" />
          <text x="34" y="288" className="senior-physics-title">只取 A 的受力图</text>
          <rect x="103" y="313" width="54" height="27" rx="5" fill="#173c60" stroke="#73c8ff" />
          <text x="130" y="331" textAnchor="middle" className="senior-physics-small">A</text>
          {forceN > 0 && <line x1="103" y1="326" x2="70" y2="326" stroke="#73c8ff" strokeWidth="2.5" markerEnd="url(#newtons-third-law-arrow-left)" />}
          <text x="34" y="359" className="senior-physics-small">只画作用在 A 上的 F⃗_B→A</text>

          <text x="267" y="288" className="senior-physics-title">只取 B 的受力图</text>
          <rect x="333" y="313" width="54" height="27" rx="5" fill="#183d36" stroke="#70d8c0" />
          <text x="360" y="331" textAnchor="middle" className="senior-physics-small">B</text>
          {forceN > 0 && <line x1="387" y1="326" x2="420" y2="326" stroke="#70d8c0" strokeWidth="2.5" markerEnd="url(#newtons-third-law-arrow-right)" />}
          <text x="267" y="359" className="senior-physics-small">只画作用在 B 上的 F⃗_A→B</text>

          <text x="500" y="288" className="senior-physics-title">合并系统 A+B</text>
          <rect x="521" y="306" width="146" height="32" rx="7" fill="none" stroke="#aab9c8" strokeDasharray="4 3" />
          <rect x="532" y="312" width="49" height="20" rx="4" fill="#173c60" stroke="#73c8ff" />
          <rect x="607" y="312" width="49" height="20" rx="4" fill="#183d36" stroke="#70d8c0" />
          <text x="556" y="326" textAnchor="middle" className="senior-physics-small">A</text>
          <text x="631" y="326" textAnchor="middle" className="senior-physics-small">B</text>
          <text x="500" y="359" className="senior-physics-small">这对力是内力；合系统外力图不画</text>
        </svg>
        <div className="senior-physics-readouts newtons-third-law-readouts" data-testid="third-law-readout" aria-live="polite">
          <div><span>作用在 A 上：B 对 A</span><strong>{aSignedText} N</strong></div>
          <div><span>作用在 B 上：A 对 B</span><strong>+{forceText} N</strong></div>
          <div><span>两力大小</span><strong>{forceText} N，各自作用于不同物体</strong></div>
          <div><span>单体受力图</span><strong>分别画，不相消</strong></div>
        </div>
        <p className="senior-physics-note">受力图只展示这对相互作用力，未列出物体可能受到的其他力；不据此推断加速度相同或合力为零。</p>
      </div>
      <p className="physics-caption" data-testid="third-law-step" role="status">讲解步骤 {stepIndex + 1}/{explanationSteps.length}：{explanationSteps[stepIndex]}</p>
    </>
  );
}
