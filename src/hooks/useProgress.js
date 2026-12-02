import { useCallback, useEffect, useState } from 'react';
import { SUBJECT_KEYS, setCount } from '../data/subjects';

const STORAGE_KEY = 'sinaq-testi-v1';
const EMPTY = { name: '', pos: {}, best: {} };

/** Read saved progress; storage can be missing, full or blocked (private mode). */
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!raw || typeof raw !== 'object') return EMPTY;
    return {
      name: typeof raw.name === 'string' ? raw.name : '',
      pos: raw.pos && typeof raw.pos === 'object' ? raw.pos : {},
      best: raw.best && typeof raw.best === 'object' ? raw.best : {},
    };
  } catch {
    return EMPTY;
  }
}

/**
 * Per-device progress: student name, current set per subject and best score per set.
 * Positions are validated so an old or edited value never points past the last set.
 */
export function useProgress() {
  const [state, setState] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable: progress lives only for this visit */
    }
  }, [state]);

  const currentSet = useCallback(
    (key) => {
      const p = Number(state.pos[key]) || 0;
      return p >= 0 && p < setCount(key) ? p : 0;
    },
    [state.pos],
  );

  const bestFor = useCallback((key, setIndex) => state.best[`${key}:${setIndex}`], [state.best]);

  const setName = useCallback((name) => setState((s) => ({ ...s, name })), []);

  /**
   * Save scores for finished sets and move each subject to its next set.
   * @param {Record<string, {set: number, score: number}>} results
   * @returns {boolean} true if any subject wrapped back to its first set
   */
  const completeSets = useCallback((results) => {
    let wrapped = false;
    setState((s) => {
      const pos = { ...s.pos };
      const best = { ...s.best };
      for (const [key, { set, score }] of Object.entries(results)) {
        const id = `${key}:${set}`;
        if (best[id] == null || score > best[id]) best[id] = score;
        const next = set + 1;
        pos[key] = next >= setCount(key) ? 0 : next;
      }
      return { ...s, pos, best };
    });
    for (const [key, { set }] of Object.entries(results)) {
      if (set + 1 >= setCount(key)) wrapped = true;
    }
    return wrapped;
  }, []);

  /** Put subjects back on a given set (used by "repeat this set"). */
  const setPositions = useCallback(
    (positions) => setState((s) => ({ ...s, pos: { ...s.pos, ...positions } })),
    [],
  );

  const reset = useCallback(() => setState((s) => ({ ...EMPTY, name: s.name })), []);

  return { name: state.name, setName, currentSet, bestFor, completeSets, setPositions, reset, keys: SUBJECT_KEYS };
}
