import { describe, expect, it } from 'vitest';
import { ledgerSteps, noteName, positionLabel, positionOf, landmarkHint } from './staff';

describe('noteName', () => {
  it('treble clef matches the staff-model table', () => {
    const t: [number, string][] = [
      [-4, 'A3'], [-2, 'C4'], [-1, 'D4'], [0, 'E4'], [2, 'G4'], [4, 'B4'],
      [5, 'C5'], [8, 'F5'], [9, 'G5'], [10, 'A5'], [12, 'C6'],
    ];
    for (const [s, sci] of t) expect(noteName('treble', s).sci).toBe(sci);
  });
  it('bass clef matches the staff-model table', () => {
    const t: [number, string][] = [
      [-4, 'C2'], [-2, 'E2'], [0, 'G2'], [3, 'C3'], [6, 'F3'], [8, 'A3'], [10, 'C4'], [12, 'E4'],
    ];
    for (const [s, sci] of t) expect(noteName('bass', s).sci).toBe(sci);
  });
  it('uses solfège names and flags middle C', () => {
    expect(noteName('treble', 2).vi).toBe('Sol');
    expect(noteName('bass', 6).vi).toBe('Fa');
    expect(noteName('treble', -2).isMiddleC).toBe(true);
    expect(noteName('bass', 10).isMiddleC).toBe(true);
  });
});

describe('positions', () => {
  it('labels staff lines and spaces counted from the bottom', () => {
    expect(positionLabel(positionOf(0))).toBe('Dòng 1');
    expect(positionLabel(positionOf(4))).toBe('Dòng 3');
    expect(positionLabel(positionOf(8))).toBe('Dòng 5');
    expect(positionLabel(positionOf(1))).toBe('Khe 1');
    expect(positionLabel(positionOf(7))).toBe('Khe 4');
  });
  it('labels ledger positions', () => {
    expect(positionLabel(positionOf(9))).toBe('Khe trên dòng 5');
    expect(positionLabel(positionOf(10))).toBe('Dòng phụ trên 1');
    expect(positionLabel(positionOf(11))).toBe('Khe trên dòng phụ 1');
    expect(positionLabel(positionOf(12))).toBe('Dòng phụ trên 2');
    expect(positionLabel(positionOf(-1))).toBe('Khe dưới dòng 1');
    expect(positionLabel(positionOf(-2))).toBe('Dòng phụ dưới 1');
    expect(positionLabel(positionOf(-3))).toBe('Khe dưới dòng phụ 1');
    expect(positionLabel(positionOf(-4))).toBe('Dòng phụ dưới 2');
  });
});

describe('ledgerSteps', () => {
  it('draws only the ledger lines between staff and note', () => {
    expect(ledgerSteps(4)).toEqual([]);
    expect(ledgerSteps(9)).toEqual([]);
    expect(ledgerSteps(-1)).toEqual([]);
    expect(ledgerSteps(10)).toEqual([10]);
    expect(ledgerSteps(11)).toEqual([10]);
    expect(ledgerSteps(13)).toEqual([10, 12]);
    expect(ledgerSteps(-3)).toEqual([-2]);
    expect(ledgerSteps(-4)).toEqual([-2, -4]);
  });
});

describe('landmarkHint', () => {
  it('counts steps from the nearest landmark', () => {
    expect(landmarkHint('treble', 3)).toBe('Từ Sol mốc (dòng 2) lên 1 bậc.');
    expect(landmarkHint('treble', 4)).toBe('Từ Đô khe 3 xuống 1 bậc.');
    expect(landmarkHint('treble', 2)).toMatch(/^Đây là một nốt mốc/);
    expect(landmarkHint('bass', 5)).toBe('Từ Fa mốc (dòng 4) xuống 1 bậc.');
  });
});
