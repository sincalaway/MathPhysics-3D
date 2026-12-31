import { useEffect, useRef, useState } from 'react';
import 'katex/dist/katex.min.css';

type InlineMathSymbolProps = { formula: string; label: string };

export function InlineMathSymbol({ formula, label }: InlineMathSymbolProps) {
  const formulaElement = useRef<HTMLSpanElement>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setRendered(false);
    if (formulaElement.current) formulaElement.current.textContent = formula;
    void import('katex').then(({ default: katex }) => {
      const element = formulaElement.current;
      if (cancelled || !element) return;
      katex.render(formula, element, { displayMode: false, throwOnError: false, trust: false });
      setRendered(true);
    }).catch(() => {
      if (!cancelled && formulaElement.current) {
        formulaElement.current.textContent = formula === '\\bar{x}' ? 'x̄' : formula;
        setRendered(true);
      }
    });
    return () => { cancelled = true; };
  }, [formula]);

  return (
    <span className="variable-symbol" role="math" aria-label={label} aria-busy={!rendered}>
      <span ref={formulaElement}>{formula}</span>
    </span>
  );
}
