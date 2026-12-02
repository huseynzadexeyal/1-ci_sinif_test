import { LETTERS } from '../data/subjects';

/** One question card. `picked` is null until the child answers; then options lock. */
export default function Question({ question, picked, onPick }) {
  const answered = picked != null;
  const correct = picked === question.answer;

  return (
    <>
      <div className="qnum">Sual {question.number}</div>
      <div className="q">{question.text}</div>
      <div className="opts">
        {question.options.map((opt, j) => {
          let cls = 'opt';
          if (answered && j === question.answer) cls += ' ok';
          else if (answered && j === picked) cls += ' bad';
          return (
            <button key={j} className={cls} disabled={answered} onClick={() => onPick(j)}>
              <span className="L">{LETTERS[j]}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
      <div className={`fb ${answered ? (correct ? 'ok' : 'bad') : ''}`} aria-live="polite">
        {answered && (correct ? 'Afərin! Düzdür' : `Səhvdir. Düzgün cavab: ${LETTERS[question.answer]}`)}
      </div>
    </>
  );
}
