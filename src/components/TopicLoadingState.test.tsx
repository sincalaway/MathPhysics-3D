import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TopicLoadingState } from './TopicLoadingState';

describe('TopicLoadingState', () => {
  it('renders an accessible loading status with reserved layout regions', () => {
    const { container } = render(<TopicLoadingState />);

    expect(screen.getByRole('status')).toHaveTextContent('正在加载知识详情');
    expect(container.querySelector('.topic-loading-layout')).toBeInTheDocument();
    expect(container.querySelector('.topic-loading-block--animation')).toBeInTheDocument();
    expect(container.querySelector('.topic-loading-block--formula')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '重试' })).not.toBeInTheDocument();
  });

  it('exposes a keyboard-accessible retry action for failed loads', () => {
    const onRetry = vi.fn();
    render(<TopicLoadingState failed onRetry={onRetry} />);

    expect(screen.getByRole('alert')).toHaveTextContent('知识详情暂时无法加载');
    const retry = screen.getByRole('button', { name: '重试' });
    retry.focus();
    expect(retry).toHaveFocus();
    fireEvent.click(retry);
    expect(onRetry).toHaveBeenCalledOnce();
  });
});
