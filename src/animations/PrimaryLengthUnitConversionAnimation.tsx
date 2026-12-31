import { convertPrimaryLengthUnit, type LengthUnit } from '../lib/primaryLengthUnitConversion';
import type { AnimationProps } from './types';

const units: LengthUnit[] = ['mm', 'cm', 'm', 'km'];
const labels: Record<LengthUnit, string> = { mm: '毫米', cm: '厘米', m: '米', km: '千米' };
const rates: Record<LengthUnit, string> = { mm: '10 mm = 1 cm', cm: '100 cm = 1 m', m: '1000 m = 1 km', km: '—' };
function boundedValue(value: number | undefined): number {
  return Math.max(1, Math.min(1_000, Number.isSafeInteger(value) ? value as number : 123));
}
function boundedUnit(value: number | undefined): LengthUnit {
  return units[Math.max(0, Math.min(3, Number.isInteger(value) ? value as number : 0))];
}
function clampProgress(value: number): number { return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0)); }

export default function PrimaryLengthUnitConversionAnimation({ params, progress }: AnimationProps) {
  const value = boundedValue(params.value);
  const sourceUnit = boundedUnit(params.unit);
  const result = convertPrimaryLengthUnit({ value, unit: sourceUnit });
  const currentProgress = clampProgress(progress);
  const step = currentProgress < .2 ? 1 : currentProgress < .45 ? 2 : currentProgress < .7 ? 3 : 4;
  const sourceLabel = `${result.values[sourceUnit]} ${sourceUnit}`;
  const accessibleLabel = `同一长度单位换算；输入 ${sourceLabel}；等值为 ${units.map((unit) => `${result.values[unit]} ${unit}`).join('、')}；准确进率 10 mm=1 cm、100 cm=1 m、1000 m=1 km；当前第 ${step} 步。`;
  const rows = units.map((unit, index) => ({ unit, visible: index <= step - 1 }));
  return (
    <div className="primary-animation-stage length-unit-conversion-stage">
      <svg className="primary-svg length-unit-conversion-svg" viewBox="0 0 760 330" role="img" aria-label={accessibleLabel}>
        <text x="38" y="28" className="primary-svg-kicker">同一长度 · 单位换算</text>
        <text x="38" y="52" className="primary-svg-small" data-testid="length-unit-conversion-stage">第 {step} 步：{step === 1 ? '先读出输入长度' : step === 2 ? '毫米与厘米的进率' : step === 3 ? '厘米与米的进率' : '米与千米的进率及等值结果'}</text>
        <rect x="38" y="72" width="684" height="54" rx="10" className="length-unit-conversion-input" />
        <text x="60" y="106" className="length-unit-conversion-heading">输入</text>
        <text x="150" y="107" className="length-unit-conversion-value" data-testid="length-unit-source">{sourceLabel}</text>
        <text x="430" y="106" className="length-unit-conversion-caption">同一长度，不改变长短</text>
        {rows.map(({ unit, visible }, index) => {
          const y = 154 + index * 39;
          return <g key={unit} data-testid={`length-unit-row-${unit}`} data-visible={visible ? 'true' : 'false'}>
            <rect x="38" y={y - 20} width="684" height="31" rx="6" className={visible ? 'length-unit-conversion-row is-visible' : 'length-unit-conversion-row'} />
            <text x="58" y={y + 1} className="length-unit-conversion-unit">{labels[unit]}（{unit}）</text>
            <text x="250" y={y + 1} className="length-unit-conversion-result">{visible ? `${result.values[unit]} ${unit}` : '等待演示'}</text>
            <text x="520" y={y + 1} className="length-unit-conversion-rate">{visible ? rates[unit] : '—'}</text>
          </g>;
        })}
      </svg>
      <div className="primary-animation-readout length-unit-conversion-readouts" aria-live="polite">
        {units.map((unit) => <span key={unit} data-testid={`length-unit-readout-${unit}`} data-visible={result.values[unit] && rows.find((row) => row.unit === unit)?.visible ? 'true' : 'false'}>{labels[unit]}<strong>{rows.find((row) => row.unit === unit)?.visible ? `${result.values[unit]} ${unit}` : '等待演示'}</strong></span>)}
      </div>
      <p className="primary-animation-note length-unit-conversion-note">只演示同一长度在 mm、cm、m、km 间的等值换算。准确进率：10 mm=1 cm，100 cm=1 m，1000 m=1 km；输入范围 1–1000 的整数仅为示例。排除面积、体积、速度、地图、误差与混合单位。</p>
    </div>
  );
}
