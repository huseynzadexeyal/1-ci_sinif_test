import { LETTERS, SUBJECTS } from '../data/subjects';
import StarRating, { starsFor } from './StarRating';

const MESSAGES = ['Yenidən cəhd et, bacaracaqsan!', 'Yaxşı başlanğıcdır!', 'Çox yaxşı!', 'Əla! Sən ulduzsan!'];

export default function Result({ name, result, onNext, onRepeat, onHome }) {
  const { total, max, perSubject, wrong, nextCount, allDone } = result;
  const stars = starsFor(total / max);

  return (
    <section className="res">
      <h1>{name.trim() || 'Nəticə'}</h1>
      <StarRating count={stars} />
      <div className="big">
        {total} / {max}
      </div>
      <div className="msg">{MESSAGES[stars]}</div>

      <div className="rows">
        {perSubject.map((r) => (
          <div key={r.key} className="row" style={{ '--c': SUBJECTS[r.key].color }}>
            <span className="dot" />
            <span>
              {SUBJECTS[r.key].name} · Dəst {r.set + 1}
            </span>
            <b>
              {r.score} / {r.count}
            </b>
          </div>
        ))}
      </div>

      {wrong.length > 0 && (
        <details>
          <summary>Səhv cavablar ({wrong.length})</summary>
          {wrong.map(({ q, picked }) => (
            <div key={`${q.subject}-${q.number}`} className="wrong">
              <div>
                <b>
                  {SUBJECTS[q.subject].name}, sual {q.number}.
                </b>{' '}
                {q.text}
              </div>
              <div>
                Sənin cavabın:{' '}
                <span className="w">
                  {LETTERS[picked]}) {q.options[picked]}
                </span>{' '}
                · Düzgün:{' '}
                <span className="r">
                  {LETTERS[q.answer]}) {q.options[q.answer]}
                </span>
              </div>
            </div>
          ))}
        </details>
      )}

      <div className="btns">
        <button className="next" style={{ '--c': '#2f6bff' }} onClick={onNext}>
          {allDone ? 'Bütün suallar bitdi! Əvvəldən başla →' : `Növbəti ${nextCount} sual →`}
        </button>
        <button className="ghost" onClick={onRepeat}>
          Bu dəsti təkrarla
        </button>
        <button className="ghost" onClick={onHome}>
          Əsas səhifə
        </button>
      </div>
    </section>
  );
}
