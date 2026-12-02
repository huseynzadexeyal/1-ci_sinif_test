import { useEffect, useRef, useState } from 'react';
import { SUBJECTS } from '../data/subjects';
import Question from './Question';

/** Runs one session (one set, or one set from every subject) and reports the answers. */
export default function Quiz({ session, onExit, onFinish }) {
  const { list, sets } = session;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const nextRef = useRef(null);

  const q = list[index];
  const subject = SUBJECTS[q.subject];
  const picked = answers[index] ?? null;
  const isLast = index === list.length - 1;

  // The subject colour drives buttons and the progress bar.
  useEffect(() => {
    document.documentElement.style.setProperty('--c', subject.color);
  }, [subject.color]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [index]);

  const pick = (j) => {
    if (picked != null) return;
    setAnswers((a) => {
      const copy = [...a];
      copy[index] = j;
      return copy;
    });
    // Move focus to "Next" so keyboard users can continue with Enter.
    requestAnimationFrame(() => nextRef.current?.focus({ preventScroll: true }));
  };

  const next = () => {
    if (picked == null) return;
    if (isLast) onFinish(answers);
    else setIndex((i) => i + 1);
  };

  return (
    <section>
      <div className="top">
        <button className="back" onClick={onExit} aria-label="Əsas səhifəyə qayıt">
          ←
        </button>
        <span className="tag">
          {subject.name} · Dəst {sets[q.subject] + 1}
        </span>
        <span className="count">
          {index + 1} / {list.length}
        </span>
      </div>
      <div className="bar">
        <i style={{ width: `${(index / list.length) * 100}%` }} />
      </div>
      <div className="qcard">
        <Question key={`${q.subject}-${q.number}`} question={q} picked={picked} onPick={pick} />
        <button ref={nextRef} className="next" disabled={picked == null} onClick={next}>
          {isLast ? 'Nəticəni gör' : 'Növbəti →'}
        </button>
      </div>
    </section>
  );
}
