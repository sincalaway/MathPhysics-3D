import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NewtonsThirdLawAnimation from './NewtonsThirdLawAnimation';

const defaultParams = { forceN: 20 };

describe('NewtonsThirdLawAnimation', () => {
  it('显示等大反向箭头并标注它们分别作用于 A 与 B', () => {
    render(<NewtonsThirdLawAnimation params={defaultParams} progress={0} quality="medium" />);
    const aForce = screen.getByTestId('third-law-force-on-a');
    const bForce = screen.getByTestId('third-law-force-on-b');
    const aLength = Number(aForce.getAttribute('x2')) - Number(aForce.getAttribute('x1'));
    const bLength = Number(bForce.getAttribute('x2')) - Number(bForce.getAttribute('x1'));

    expect(aLength).toBe(-32);
    expect(bLength).toBe(32);
    expect(screen.getByTestId('third-law-readout')).toHaveTextContent('-20 N');
    expect(screen.getByTestId('third-law-readout')).toHaveTextContent('+20 N');
    expect(screen.getByRole('img', { name: /作用在 B 上.*作用在 A 上/ })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /两物体受力图/ })).toBeInTheDocument();
  });

  it('零力端点不画非零箭头，50 N 端点正确更新，步骤进度受限', () => {
    const { rerender } = render(<NewtonsThirdLawAnimation params={{ forceN: 0 }} progress={0} quality="medium" />);
    expect(screen.queryByTestId('third-law-force-on-a')).not.toBeInTheDocument();
    expect(screen.getByTestId('third-law-readout')).toHaveTextContent('0 N');

    rerender(<NewtonsThirdLawAnimation params={{ forceN: 50 }} progress={2} quality="medium" />);
    expect(screen.getByTestId('third-law-force-on-a')).toHaveAttribute('x2', '222');
    expect(screen.getByTestId('third-law-force-on-b')).toHaveAttribute('x2', '418');
    expect(screen.getByTestId('third-law-step')).toHaveTextContent('讲解步骤 4/4');
  });
});
