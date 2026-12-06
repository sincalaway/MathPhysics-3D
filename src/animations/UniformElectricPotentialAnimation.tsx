import { uniformElectricPotentialState } from '../lib/physics';
import type { AnimationProps } from './types';

const WIDTH = 700;
const HEIGHT = 350;
const PLATE_X = 170;
const PLATE_WIDTH = 360;
const TOP = 74;
const BOTTOM = 274;

function fmt(value: number, digits = 2): string {
  const stable = Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value;
  return stable.toFixed(digits);
}
function signed(value: number, digits = 2): string { return value > 0 ? `+${fmt(value, digits)}` : fmt(value, digits); }

export default function UniformElectricPotentialAnimation({ params, progress }: AnimationProps) {
  const separationM = params.separationM ?? 0.08;
  const fieldY_NPerC = params.fieldY_NPerC ?? 500;
  const chargeMicroC = params.chargeMicroC ?? 2;
  const s = Math.max(0, Math.min(1, progress));
  const state = uniformElectricPotentialState(separationM, fieldY_NPerC, chargeMicroC, s);
  const yPx = BOTTOM - s * (BOTTOM - TOP);
  const fieldSign = Math.sign(fieldY_NPerC);
  const upper = fieldSign > 0 ? 'B（低电势）' : fieldSign < 0 ? 'B（高电势）' : 'B（V=0）';
  const lower = fieldSign > 0 ? 'A（高电势，V=0）' : fieldSign < 0 ? 'A（低电势，V=0）' : 'A（V=0）';
  const aria = `理想平行板间匀强电场电势示意：位置进度 ${fmt(s * 100, 0)}%，y=${fmt(state.y, 3)} 米，电势 ${signed(state.potentialV, 2)} 伏，电势差 ΔV_AB=${signed(state.deltaVAB, 2)} 伏，电势能 ${signed(state.potentialEnergyMicroJ, 2)} 微焦，电场力 ${signed(state.forceMilliN, 2)} 毫牛；参考 V_A=0`;
  return <div className="senior-physics-stage electric-potential-stage" role="region" aria-label="平行板间电势示意图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
    <svg className="senior-physics-svg electric-potential-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={aria}>
      <defs><marker id="potential-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#73c8ff" /></marker></defs>
      <text x="24" y="27" className="senior-physics-title">理想平行板间电势 · V_A=0</text>
      <text x="24" y="49" className="senior-physics-small">Eᵧ={signed(fieldY_NPerC, 0)} N/C · q={signed(chargeMicroC, 1)} μC · s={fmt(s, 2)}</text>
      <rect x={PLATE_X} y={TOP} width={PLATE_WIDTH} height={BOTTOM-TOP} className="electric-field-region" />
      <rect x={PLATE_X-18} y={TOP-12} width={PLATE_WIDTH+36} height="12" className="electric-plate" />
      <rect x={PLATE_X-18} y={BOTTOM} width={PLATE_WIDTH+36} height="12" className="electric-plate" />
      <text x="32" y={TOP-1} className="senior-physics-small">{upper}</text><text x="32" y={BOTTOM+11} className="senior-physics-small">{lower}</text>
      {fieldSign !== 0 && [230,310,390,470].map((x) => <line key={x} x1={x} y1={fieldSign > 0 ? BOTTOM-16 : TOP+16} x2={x} y2={fieldSign > 0 ? TOP+16 : BOTTOM-16} className="electric-field-line" markerEnd="url(#potential-arrow)" />)}
      {fieldSign === 0 && <text x="450" y="90" className="senior-physics-caption">Eᵧ=0：无箭头，板间电势处处相同</text>}
      <line x1="105" y1={BOTTOM} x2="105" y2={TOP} className="senior-physics-axis" markerEnd="url(#potential-arrow)" /><text x="88" y="65" className="senior-physics-small">+y</text>
      <line x1={PLATE_X-4} y1={yPx} x2={PLATE_X+PLATE_WIDTH+4} y2={yPx} className="electric-traced-path" /><circle cx={PLATE_X+PLATE_WIDTH/2} cy={yPx} r="7" className="electric-particle" />
      <text x="550" y={yPx+4} className="senior-physics-small">y={fmt(state.y,3)} m</text>
      <text x="205" y="322" className="senior-physics-caption">播放/滑块仅扫描位置 s（不是时间，不模拟粒子运动） · d={fmt(separationM,3)} m</text>
    </svg>
    <div className="senior-physics-readouts electric-potential-readouts" aria-live="polite">
      <div><span>位置 y=sd</span><strong>{fmt(state.y, 3)} m</strong></div><div><span>电势 V(y)=−Eᵧy</span><strong>{signed(state.potentialV, 2)} V</strong></div><div><span>ΔV_AB</span><strong>{signed(state.deltaVAB, 2)} V</strong></div><div><span>电势能 U=qV</span><strong>{signed(state.potentialEnergyMicroJ, 2)} μJ</strong></div><div><span>电场做功 W=−ΔU</span><strong>{signed(state.workMicroJ, 2)} μJ</strong></div><div><span>电场力 Fᵧ=qEᵧ</span><strong>{signed(state.forceMilliN, 2)} mN</strong></div>
    </div>
    <p className="senior-physics-note">电势是标量且与测试电荷无关；负电荷受力方向与电场相反。参考零点 V_A=0 可人为选择，q=0 不意味着电场为零。仅讨论理想板内匀强场，忽略边缘效应、重力、磁场、运动和碰板。</p>
  </div>;
}
