import React, { useId, useState } from 'react';
import { validate, feedback, optionState } from './model.mjs';
import styles from './styles.module.css';

const inline = (text) =>
  String(text).split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`') && part.length > 1
      ? <code key={i} className={styles.inlineCode}>{part.slice(1, -1)}</code>
      : part);

export default function QuickCheck({ question, options, label = '快速检查' }) {
  const errors = validate({ question, options });
  if (errors.length) throw new Error(`QuickCheck: ${errors.join('；')}`);
  const [picked, setPicked] = useState(null);
  const id = useId();
  const result = feedback(options, picked);

  return (
    <div className={styles.card}>
      <p className={styles.label}>{label}</p>
      <fieldset className={styles.fieldset}>
        <legend className={styles.question}>{inline(question)}</legend>
        <div className={styles.options}>
          {options.map((option, i) => {
            const state = optionState(i, picked, result.correctIndex);
            return (
              <label key={i} className={`${styles.option} ${styles[state] || ''}`}>
                <input
                  type="radio"
                  name={id}
                  className={styles.radio}
                  checked={picked === i}
                  onChange={() => setPicked(i)}
                />
                {state === 'correct' || state === 'answer' ? <span aria-hidden="true" className={styles.mark}>✓</span> : null}
                {state === 'wrong' ? <span aria-hidden="true" className={styles.mark}>✗</span> : null}
                {inline(option.text)}
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className={styles.live} aria-live="polite">
        {result.status !== 'idle' && (
          <p className={`${styles.explain} ${styles[result.status]}`}>
            <strong>{result.status === 'correct' ? '答对了。' : '不是这个。'}</strong>
            {inline(result.explain)}
          </p>
        )}
      </div>
    </div>
  );
}
