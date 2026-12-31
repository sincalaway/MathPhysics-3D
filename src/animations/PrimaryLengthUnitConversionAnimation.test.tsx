import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryLengthUnitConversionAnimation from './PrimaryLengthUnitConversionAnimation';

describe('长度单位换算分步 SVG 动画', () => {
  const props = { params: { value: 123, unit: 0 }, progress: 0, quality: 'medium' as const };
  it('可访问名称说明同一长度和准确进率，初始只显示第一步', () => {
    render(<PrimaryLengthUnitConversionAnimation {...props} />);
    expect(screen.getByRole('img', { name: /123 mm.*12\.3 cm.*0\.123 m.*0\.000123 km.*10 mm=1 cm.*100 cm=1 m.*1000 m=1 km/ })).toBeInTheDocument();
    expect(screen.getByTestId('length-unit-conversion-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('length-unit-row-cm')).toHaveAttribute('data-visible', 'false');
  });
  it('按进度逐步显示四种等值表示，并支持从 km 输入', () => {
    const { rerender } = render(<PrimaryLengthUnitConversionAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('length-unit-row-cm')).toHaveAttribute('data-visible', 'true');
    expect(screen.getByTestId('length-unit-readout-cm')).toHaveTextContent('12.3 cm');
    rerender(<PrimaryLengthUnitConversionAnimation params={{ value: 2, unit: 3 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('length-unit-source')).toHaveTextContent('2 km');
    expect(screen.getByTestId('length-unit-readout-mm')).toHaveTextContent('2000000 mm');
    expect(screen.getByTestId('length-unit-readout-m')).toHaveTextContent('2000 m');
  });
});
