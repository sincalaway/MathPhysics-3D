import { useEffect, useRef, useState } from 'react';
import { FormulaView } from './FormulaView';

export function DeferredFormulaPreview({ formula }: { formula: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return undefined;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: '160px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="formula-preview-slot">
      {visible
        ? <FormulaView formula={formula} compact />
        : <div className="formula formula--compact formula-preview-placeholder" role="math" aria-label={`公式：${formula}`}><span aria-hidden="true">{formula}</span></div>}
    </div>
  );
}
