import { useLayoutEffect, useRef, useState } from 'react';
import bravura from '../glyphs/bravura.json';
import { CLEF_LABEL, ledgerSteps, type Clef, type StepRange } from '../music/staff';
import './Staff.css';

const G = bravura.glyphs;
/** Step of the line each clef glyph's origin sits on. */
const CLEF_ORIGIN_STEP: Record<Clef, number> = { treble: 2, bass: 6 };
const CLEF_GLYPH: Record<Clef, keyof typeof G> = { treble: 'gClef', bass: 'fClef' };

interface StaffProps {
  clef: Clef;
  /** Steps of the noteheads to draw (usually one). */
  notes: number[];
  /** The vertical extent never depends on the current note, so the staff never moves. */
  range: StepRange;
  /** Changes to replay the notehead entrance. */
  noteKey?: string | number;
  /** Horizontal position(s) of the notes as a fraction of the width. */
  noteX?: number[];
  label?: string;
  size?: 'lg' | 'sm';
}

export function Staff({ clef, notes, range, noteKey, noteX, label, size = 'lg' }: StaffProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const divisor = size === 'lg' ? 20 : 30;
  const gap = Math.max(10, Math.min(22, Math.round(w / divisor))); // staff space in CSS px
  const top = Math.max(12, range.high + 2);
  const bottom = Math.min(-4, range.low - 2);
  const h = Math.round(((top - bottom) / 2) * gap);
  const yOf = (step: number) => ((top - step) / 2) * gap;

  const lineT = Math.max(1, Math.round(gap * 0.1));
  const ledgerT = Math.max(1, Math.round(gap * 0.16));
  const snap = (y: number, t: number) => Math.round(y) + (t % 2 ? 0.5 : 0);

  const head = G.noteheadWhole;
  const headW = head.advance * gap;
  const ledgerW = headW + 0.8 * gap;
  const clefG = G[CLEF_GLYPH[clef]];
  const clefX = Math.max(16, Math.round(gap * 1.1));
  const xs = noteX ?? (notes.length === 1 ? [0.62] : notes.map((_, i) => 0.45 + (i * 0.35) / Math.max(1, notes.length - 1)));

  return (
    <div ref={wrap} className={`staff staff--${size}`} style={{ height: h || undefined }}>
      {w > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label ?? `Khuông nhạc ${CLEF_LABEL[clef].toLowerCase()} có một nốt`}>
          <g className="staff__lines" strokeWidth={lineT}>
            {[0, 2, 4, 6, 8].map((s) => {
              const y = snap(yOf(s), lineT);
              return <line key={s} x1={0} x2={w} y1={y} y2={y} />;
            })}
          </g>
          <path
            className="staff__clef"
            d={clefG.d}
            transform={`translate(${clefX} ${yOf(CLEF_ORIGIN_STEP[clef])}) scale(${gap})`}
          />
          {notes.map((step, i) => {
            const cx = Math.round(w * xs[i]);
            return (
              <g key={`${noteKey ?? ''}-${i}`} className="staff__note">
                {ledgerSteps(step).map((s) => {
                  const y = snap(yOf(s), ledgerT);
                  return (
                    <line
                      key={s}
                      className="staff__ledger"
                      strokeWidth={ledgerT}
                      x1={Math.round(cx - ledgerW / 2)}
                      x2={Math.round(cx + ledgerW / 2)}
                      y1={y}
                      y2={y}
                    />
                  );
                })}
                <path d={head.d} transform={`translate(${cx - headW / 2} ${yOf(step)}) scale(${gap})`} />
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
