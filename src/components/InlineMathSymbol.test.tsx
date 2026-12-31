import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InlineMathSymbol } from './InlineMathSymbol';

describe('InlineMathSymbol', () => {
  it('将 x̄ 渲染为带上横线的行内数学符号', async () => {
    const { container } = render(<InlineMathSymbol formula={String.raw`\bar{x}`} label="x 上横线" />);
    expect(screen.getByRole('math', { name: 'x 上横线' })).toBeInTheDocument();
    await waitFor(() => expect(container.querySelector('.katex-accent .accent-body')).toBeInTheDocument());
    expect(container.querySelector('.katex-error')).not.toBeInTheDocument();
  });
});
