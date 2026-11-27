import { act, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DeferredFormulaPreview } from './DeferredFormulaPreview';

type ObserverRecord = { callback: IntersectionObserverCallback; target?: Element; disconnected: boolean };
const observers: ObserverRecord[] = [];

class MockIntersectionObserver {
  private record: ObserverRecord;

  constructor(callback: IntersectionObserverCallback) {
    this.record = { callback, disconnected: false };
    observers.push(this.record);
  }

  observe(target: Element) { this.record.target = target; }
  disconnect() { this.record.disconnected = true; }
  unobserve() {}
  takeRecords(): IntersectionObserverEntry[] { return []; }
}

afterEach(() => {
  vi.unstubAllGlobals();
  observers.length = 0;
});

describe('延迟公式预览', () => {
  it('进入可视区域后才挂载 KaTeX 公式组件', async () => {
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const { container } = render(<DeferredFormulaPreview formula="s=vt" />);

    expect(screen.getByRole('math', { name: '公式：s=vt' })).toHaveClass('formula-preview-placeholder');
    expect(container.querySelector('.katex')).not.toBeInTheDocument();
    expect(observers).toHaveLength(1);

    const observer = observers[0];
    act(() => {
      observer.callback([{ target: observer.target as Element, isIntersecting: true, intersectionRatio: 1 } as IntersectionObserverEntry], {} as IntersectionObserver);
    });

    await waitFor(() => expect(container.querySelector('.katex')).toBeInTheDocument());
    expect(observer.disconnected).toBe(true);
  });
});
