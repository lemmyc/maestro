// Per-card mastery with Leitner boxes. See aidd/spec/learning-method.md.
import type { Clef } from '../music/staff';
import type { Drill } from './settings';

export interface CardStat {
  box: 1 | 2 | 3 | 4 | 5;
  seen: number;
  correct: number;
  avgMs: number | null;
  lastSeen: number;
}

export type Progress = Record<string, CardStat>;

const KEY = 'maestro:v1:progress';

export const cardKey = (clef: Clef, drill: Drill, step: number) => `${clef}:${drill}:${step}`;

export function loadProgress(): Progress {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Progress;
  } catch {
    return {};
  }
}

export function saveProgress(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

export function record(p: Progress, key: string, correct: boolean, ms: number, fluentMs: number, now = Date.now()): Progress {
  const prev: CardStat = p[key] ?? { box: 1, seen: 0, correct: 0, avgMs: null, lastSeen: 0 };
  let box = prev.box;
  if (!correct) box = 1;
  else if (ms <= fluentMs) box = Math.min(5, box + 1) as CardStat['box'];
  const avgMs = correct ? (prev.avgMs == null ? ms : Math.round(prev.avgMs * 0.7 + ms * 0.3)) : prev.avgMs;
  return {
    ...p,
    [key]: { box, seen: prev.seen + 1, correct: prev.correct + (correct ? 1 : 0), avgMs, lastSeen: now },
  };
}

/** Heavier = more likely to be asked: low box, slow, long unseen. */
export function weight(stat: CardStat | undefined, fluentMs: number, now = Date.now()): number {
  if (!stat) return 3; // new cards come up readily
  const boxW = 6 - stat.box;
  const slowW = stat.avgMs != null && stat.avgMs > fluentMs ? 1.5 : 1;
  const ageMin = (now - stat.lastSeen) / 60000;
  const ageW = 1 + Math.min(1, ageMin / 60);
  return boxW * slowW * ageW;
}
