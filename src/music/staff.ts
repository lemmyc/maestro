// Staff model. See aidd/spec/staff-model.md.
// A "step" is a diatonic position on the staff: 0 = bottom line (line 1),
// even = on a line, odd = in a space. Positive goes up.

export type Clef = 'treble' | 'bass';

export const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;
export const SOLFEGE = ['Đô', 'Rê', 'Mi', 'Fa', 'Sol', 'La', 'Si'] as const;
export type Letter = (typeof LETTERS)[number];

/** Diatonic index of the bottom staff line: octave * 7 + letter index. */
const CLEF_BASE: Record<Clef, number> = {
  treble: 4 * 7 + 2, // E4
  bass: 2 * 7 + 4, // G2
};

export const CLEF_LABEL: Record<Clef, string> = { treble: 'Khóa sol', bass: 'Khóa fa' };

export interface Pitch {
  letterIndex: number; // 0..6, C..B
  octave: number; // scientific: middle C = C4
  diatonic: number;
}

export function pitchAt(clef: Clef, step: number): Pitch {
  const diatonic = CLEF_BASE[clef] + step;
  const letterIndex = ((diatonic % 7) + 7) % 7;
  return { letterIndex, octave: Math.floor(diatonic / 7), diatonic };
}

export function noteName(clef: Clef, step: number) {
  const p = pitchAt(clef, step);
  return {
    vi: SOLFEGE[p.letterIndex],
    letter: LETTERS[p.letterIndex],
    sci: `${LETTERS[p.letterIndex]}${p.octave}`,
    isMiddleC: p.diatonic === 4 * 7,
  };
}

/** Readable label like "Đô4" with the middle-C hint. */
export function noteLong(clef: Clef, step: number): string {
  const n = noteName(clef, step);
  return n.isMiddleC ? `${n.vi} giữa` : `${n.vi}${pitchAt(clef, step).octave}`;
}

// ---------------------------------------------------------------- positions

export type Where = 'staff' | 'above' | 'below';
export interface Position {
  kind: 'line' | 'space';
  where: Where;
  /**
   * staff: line 1..5 / space 1..4.
   * above/below line: ledger number 1, 2, ...
   * above/below space: 0 = next to the outer staff line, n = beyond ledger n.
   */
  index: number;
}

export function positionOf(step: number): Position {
  const kind = step % 2 === 0 ? 'line' : 'space';
  if (step >= 0 && step <= 8) {
    return { kind, where: 'staff', index: kind === 'line' ? step / 2 + 1 : (step - 1) / 2 + 1 };
  }
  if (step > 8) {
    return kind === 'line'
      ? { kind, where: 'above', index: (step - 8) / 2 }
      : { kind, where: 'above', index: (step - 9) / 2 };
  }
  return kind === 'line'
    ? { kind, where: 'below', index: -step / 2 }
    : { kind, where: 'below', index: (-step - 1) / 2 };
}

export function positionId(p: Position): string {
  return `${p.where}:${p.kind}:${p.index}`;
}

export function positionLabel(p: Position): string {
  if (p.where === 'staff') return p.kind === 'line' ? `Dòng ${p.index}` : `Khe ${p.index}`;
  const side = p.where === 'above' ? 'trên' : 'dưới';
  if (p.kind === 'line') return `Dòng phụ ${side} ${p.index}`;
  if (p.index === 0) return p.where === 'above' ? 'Khe trên dòng 5' : 'Khe dưới dòng 1';
  return `Khe ${side} dòng phụ ${p.index}`;
}

/** Steps of the ledger lines to draw for a note at `step`. */
export function ledgerSteps(step: number): number[] {
  const out: number[] = [];
  for (let s = 10; s <= step; s += 2) out.push(s);
  for (let s = -2; s >= step; s -= 2) out.push(s);
  return out;
}

// ---------------------------------------------------------------- landmarks

interface Landmark {
  step: number;
  label: string;
}

const LANDMARKS: Record<Clef, Landmark[]> = {
  treble: [
    { step: -2, label: 'Đô giữa (dòng phụ dưới 1)' },
    { step: 2, label: 'Sol mốc (dòng 2)' },
    { step: 5, label: 'Đô khe 3' },
    { step: 10, label: 'La dòng phụ trên 1' },
  ],
  bass: [
    { step: -2, label: 'Mi dòng phụ dưới 1' },
    { step: 3, label: 'Đô khe 2' },
    { step: 6, label: 'Fa mốc (dòng 4)' },
    { step: 10, label: 'Đô giữa (dòng phụ trên 1)' },
  ],
};

export function landmarkHint(clef: Clef, step: number): string {
  let best = LANDMARKS[clef][0];
  for (const l of LANDMARKS[clef]) {
    if (Math.abs(l.step - step) < Math.abs(best.step - step)) best = l;
  }
  const d = step - best.step;
  if (d === 0) return 'Đây là một nốt mốc: thuộc thật chắc nốt này để đọc các nốt quanh nó.';
  return `Từ ${best.label} ${d > 0 ? 'lên' : 'xuống'} ${Math.abs(d)} bậc.`;
}

// ---------------------------------------------------------------- ranges

export interface StepRange {
  low: number;
  high: number;
}

export const RANGE_PRESETS: { id: string; label: string; range: StepRange }[] = [
  { id: 'staff', label: 'Trong khuông', range: { low: 0, high: 8 } },
  { id: 'staff-plus', label: '+ 2 khe sát', range: { low: -1, high: 9 } },
  { id: 'ledger-1', label: '+ 1 dòng phụ', range: { low: -2, high: 10 } },
  { id: 'ledger-2', label: '+ 2 dòng phụ', range: { low: -4, high: 12 } },
];

export const STEP_MIN = -6;
export const STEP_MAX = 14;

export function stepsIn(r: StepRange): number[] {
  const out: number[] = [];
  for (let s = r.low; s <= r.high; s++) out.push(s);
  return out;
}
