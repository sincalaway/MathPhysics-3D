import { useState, type FormEvent } from 'react';
import { Check, CircleHelp, RotateCcw } from 'lucide-react';
import type { Topic } from '../types/topic';

type Exercise = Topic['exercises'][number];

function normalizeAnswer(value: string, coordinate: boolean): string {
  const normalized = value.trim().replace(/\s/g, '').replace(/：/g, ':').replace(/（/g, '(').replace(/）/g, ')').replace(/−/g, '-').toLocaleLowerCase();
  return coordinate ? normalized.replace(/，/g, ',') : normalized.replace(/[，,]/g, '');
}

export function PracticeCard({ exercises }: { exercises: Exercise[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  if (exercises.length === 0) return null;

  const submit = (event: FormEvent<HTMLFormElement>, exercise: Exercise) => {
    event.preventDefault();
    const coordinate = /[()（）]/.test(exercise.answer);
    setChecked((current) => ({ ...current, [exercise.id]: normalizeAnswer(answers[exercise.id] ?? '', coordinate) === normalizeAnswer(exercise.answer, coordinate) }));
  };

  return (
    <section className="detail-card practice-card">
      <div className="detail-heading">
        <span className="detail-number detail-number--practice">03</span>
        <div><h2>轮到你来试</h2><p>输入答案后查看核对过程</p></div>
      </div>
      {exercises.map((exercise) => {
        const result = checked[exercise.id];
        return (
          <form className="practice-question" key={exercise.id} onSubmit={(event) => submit(event, exercise)}>
            <label htmlFor={`answer-${exercise.id}`}>{exercise.prompt}</label>
            <div className="practice-answer-row">
              <input
                id={`answer-${exercise.id}`}
                type="text"
                inputMode={/^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(exercise.answer.trim()) ? 'decimal' : 'text'}
                autoComplete="off"
                value={answers[exercise.id] ?? ''}
                onChange={(event) => {
                  const value = event.target.value;
                  setAnswers((current) => ({ ...current, [exercise.id]: value }));
                  setChecked((current) => { const next = { ...current }; delete next[exercise.id]; return next; });
                }}
                aria-label="练习答案"
                aria-invalid={result === false}
                placeholder="输入数字、坐标、比或分数"
              />
              <button type="submit" className="practice-submit">检查答案</button>
            </div>
            {result !== undefined && (
              <div className={result ? 'practice-feedback is-correct' : 'practice-feedback is-incorrect'} role="status" aria-live="polite">
                {result ? <Check size={15} /> : <CircleHelp size={15} />}
                <div><strong>{result ? '答对了' : '再想一想'}</strong><p>{exercise.explanation}</p>{!result && <small>提示：答案是 {exercise.answer}，对照公式或图示再试一次。</small>}</div>
                <button type="button" className="practice-reset" aria-label="清空练习答案" onClick={() => { setAnswers((current) => ({ ...current, [exercise.id]: '' })); setChecked((current) => { const next = { ...current }; delete next[exercise.id]; return next; }); }}><RotateCcw size={14} /></button>
              </div>
            )}
          </form>
        );
      })}
    </section>
  );
}
