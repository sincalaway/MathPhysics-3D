import { useEffect, useRef, useState } from 'react';
import 'katex/dist/katex.min.css';

type FormulaViewProps = { formula: string; compact?: boolean };

export function FormulaView({ formula, compact = false }: FormulaViewProps) {
  const formulaElement = useRef<HTMLSpanElement>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setRendered(false);
    if (formulaElement.current) formulaElement.current.textContent = formula;
    void import('katex').then(({ default: katex }) => {
      const element = formulaElement.current;
      if (cancelled || !element) return;
      katex.render(formula, element, { displayMode: true, throwOnError: false, trust: false });
      setRendered(true);
    }).catch(() => {
      if (!cancelled && formulaElement.current) {
        formulaElement.current.textContent = formula;
        setRendered(true);
      }
    });
    return () => { cancelled = true; };
  }, [formula]);

  return (
    <div className={compact ? 'formula formula--compact' : 'formula'} role="math" aria-label={`公式：${formula}`} aria-busy={!rendered} tabIndex={compact ? undefined : 0}>
      <span ref={formulaElement}>{formula}</span>
    </div>
  );
}
