import { useState } from 'react';
import Home from './components/Home';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { SUBJECT_KEYS, getSet, setCount } from './data/subjects';
import { useProgress } from './hooks/useProgress';

/** Build a session for one subject key or 'all', starting from the given set per subject. */
function buildSession(mode, setOf) {
  const keys = mode === 'all' ? SUBJECT_KEYS : [mode];
  const sets = {};
  const list = [];
  for (const key of keys) {
    sets[key] = setOf(key);
    list.push(...getSet(key, sets[key]));
  }
  return { mode, keys, sets, list, id: Date.now() };
}

export default function App() {
  const progress = useProgress();
  const [screen, setScreen] = useState('home');
  const [session, setSession] = useState(null);
  const [result, setResult] = useState(null);

  const start = (mode) => {
    setSession(buildSession(mode, progress.currentSet));
    setScreen('quiz');
  };

  const finish = (answers) => {
    const per = {};
    const wrong = [];
    let total = 0;
    session.list.forEach((q, i) => {
      per[q.subject] ??= { score: 0, count: 0 };
      per[q.subject].count += 1;
      if (answers[i] === q.answer) {
        per[q.subject].score += 1;
        total += 1;
      } else {
        wrong.push({ q, picked: answers[i] });
      }
    });

    const scores = {};
    for (const key of session.keys) scores[key] = { set: session.sets[key], score: per[key].score };
    const wrapped = progress.completeSets(scores);

    // Size of the next session, computed from the positions the subjects just moved to.
    const nextSet = (key) => (session.sets[key] + 1 >= setCount(key) ? 0 : session.sets[key] + 1);
    const nextCount = session.keys.reduce((n, key) => n + getSet(key, nextSet(key)).length, 0);

    setResult({
      total,
      max: session.list.length,
      perSubject: session.keys.map((key) => ({ key, set: session.sets[key], ...per[key] })),
      wrong,
      nextCount,
      allDone: wrapped && session.keys.length === 1,
      nextSet,
    });
    setScreen('result');
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setScreen('home');
    setSession(null);
    window.scrollTo(0, 0);
  };

  // Progress state updates asynchronously, so the next session is built from known positions.
  const startNext = () => {
    setSession(buildSession(session.mode, result.nextSet));
    setScreen('quiz');
  };

  const repeat = () => {
    progress.setPositions(session.sets);
    setSession(buildSession(session.mode, (key) => session.sets[key]));
    setScreen('quiz');
  };

  return (
    <main className="wrap">
      {screen === 'home' && <Home progress={progress} onStart={start} />}
      {screen === 'quiz' && session && (
        <Quiz key={session.id} session={session} onExit={goHome} onFinish={finish} />
      )}
      {screen === 'result' && result && (
        <Result name={progress.name} result={result} onNext={startNext} onRepeat={repeat} onHome={goHome} />
      )}
      <p className="note">1000 sual · hər dəstdə 20 sual · hər düzgün cavab 1 bal</p>
    </main>
  );
}
