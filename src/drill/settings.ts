import type { Clef, StepRange } from '../music/staff';

export type Drill = 'name' | 'position';
export type ClefMode = Clef | 'mixed';

export interface Settings {
  drill: Drill;
  clefMode: ClefMode;
  range: Record<Clef, StepRange>;
  length: 10 | 20 | 40;
  /** A correct answer under this many ms counts as fluent. */
  fluentMs: number;
}

export const DEFAULT_SETTINGS: Settings = {
  drill: 'name',
  clefMode: 'treble',
  range: { treble: { low: -2, high: 10 }, bass: { low: -2, high: 10 } },
  length: 20,
  fluentMs: 2000,
};

const KEY = 'maestro:v1:settings';

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const s = JSON.parse(raw) as Partial<Settings>;
    return { ...DEFAULT_SETTINGS, ...s, range: { ...DEFAULT_SETTINGS.range, ...s.range } };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(s: Settings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage full or blocked: settings stay in memory */
  }
}

export const DRILL_LABEL: Record<Drill, string> = { name: 'Tên nốt', position: 'Vị trí nốt' };
export const CLEF_MODE_LABEL: Record<ClefMode, string> = { treble: 'Khóa sol', bass: 'Khóa fa', mixed: 'Trộn hai khóa' };
