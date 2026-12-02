import { useEffect, useState } from 'react';
import { SUBJECTS, SUBJECT_KEYS, TOTAL_QUESTIONS, getSet, setCount } from '../data/subjects';

export default function Home({ progress, onStart }) {
  const { name, setName, currentSet, bestFor, reset } = progress;
  const [confirming, setConfirming] = useState(false);

  // The reset button needs a second tap within 4 s, so a stray touch never wipes progress.
  useEffect(() => {
    if (!confirming) return undefined;
    const t = setTimeout(() => setConfirming(false), 4000);
    return () => clearTimeout(t);
  }, [confirming]);

  const handleReset = () => {
    if (confirming) {
      reset();
      setConfirming(false);
    } else {
      setConfirming(true);
    }
  };

  return (
    <section>
      <h1>1-ci sinif sınaq testi</h1>
      <p className="sub">
        Cəmi {TOTAL_QUESTIONS} sual. Hər dəfə 20 sual gəlir, bitəndə növbəti 20 sual açılır.
      </p>

      <label htmlFor="name">Adın, soyadın</label>
      <input
        id="name"
        autoComplete="off"
        placeholder="Məs.: Aysel Məmmədova"
        maxLength={60}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <div className="subjects">
        {SUBJECT_KEYS.map((key) => {
          const s = SUBJECTS[key];
          const set = currentSet(key);
          const best = bestFor(key, set);
          return (
            <button key={key} className="subj" style={{ '--c': s.color }} onClick={() => onStart(key)}>
              <span className="ic">{s.icon}</span>
              <span>
                <b>{s.name}</b>
                <span>
                  Dəst {set + 1} / {setCount(key)} · {s.questions.length} sual
                </span>
              </span>
              {best != null && (
                <span className="best">
                  {best}/{getSet(key, set).length}
                </span>
              )}
            </button>
          );
        })}
        <button className="subj all" onClick={() => onStart('all')}>
          <span className="ic">★</span>
          <span>
            <b>Hamısı birlikdə</b>
            <span>Hər fəndən növbəti 20 sual · 60 sual</span>
          </span>
        </button>
      </div>

      <button className="link" onClick={handleReset}>
        {confirming ? 'Əminsiniz? Təsdiq üçün yenidən toxunun' : 'Hər şeyi sıfırla (1-ci dəstdən başla)'}
      </button>
    </section>
  );
}
