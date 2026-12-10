import { stepsIn, type Clef } from '../music/staff';
import { cardKey, weight, type Progress } from './progress';
import type { Settings } from './settings';

export interface Question {
  id: number;
  clef: Clef;
  step: number;
  retry?: boolean;
}

export function pickQuestion(
  settings: Settings,
  progress: Progress,
  prev: Question | null,
  id: number,
  rand: () => number = Math.random,
): Question {
  const clefs: Clef[] = settings.clefMode === 'mixed' ? ['treble', 'bass'] : [settings.clefMode];
  const pool: { clef: Clef; step: number; w: number }[] = [];
  for (const clef of clefs) {
    for (const step of stepsIn(settings.range[clef])) {
      if (prev && prev.clef === clef && prev.step === step) continue; // never repeat back-to-back
      pool.push({ clef, step, w: weight(progress[cardKey(clef, settings.drill, step)], settings.fluentMs) });
    }
  }
  const total = pool.reduce((a, c) => a + c.w, 0);
  let r = rand() * total;
  for (const c of pool) {
    r -= c.w;
    if (r <= 0) return { id, clef: c.clef, step: c.step };
  }
  const last = pool[pool.length - 1];
  return { id, clef: last.clef, step: last.step };
}
