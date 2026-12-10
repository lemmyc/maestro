import type { CSSProperties } from 'react';
import { LETTERS, SOLFEGE, positionId, positionOf, type Position, type StepRange } from '../music/staff';
import './AnswerPad.css';

export type KeyState = 'idle' | 'dim' | 'correct' | 'wrong';

interface KeyProps {
  id: string;
  label: string;
  main: string;
  sub?: string;
  className?: string;
  style?: CSSProperties;
  state: KeyState;
  locked: boolean;
  onPick: (id: string) => void;
}

function Mark({ state }: { state: KeyState }) {
  if (state === 'correct')
    return (
      <svg className="key__mark" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
      </svg>
    );
  if (state === 'wrong')
    return (
      <svg className="key__mark" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5" />
      </svg>
    );
  return null;
}

function Key({ id, label, main, sub, className = '', style, state, locked, onPick }: KeyProps) {
  const suffix = state === 'correct' ? ', đáp án đúng' : state === 'wrong' ? ', bạn chọn, sai' : '';
  return (
    <button
      type="button"
      className={`key key--${state} ${className}`}
      style={style}
      aria-label={label + suffix}
      aria-disabled={locked || undefined}
      onClick={() => !locked && onPick(id)}
    >
      <span className="key__main">{main}</span>
      {sub && <span className="key__sub latin">{sub}</span>}
      <Mark state={state} />
    </button>
  );
}

interface PadProps {
  stateOf: (id: string) => KeyState;
  locked: boolean;
  onPick: (id: string) => void;
}

/** Seven note names, Đô → Si, each in its own lithograph pastel. */
export function NamePad({ stateOf, locked, onPick }: PadProps) {
  return (
    <div className="pad pad--names" role="group" aria-label="Chọn tên nốt">
      {SOLFEGE.map((vi, i) => (
        <Key
          key={vi}
          id={String(i)}
          label={`${vi}, ${LETTERS[i]}`}
          main={vi}
          sub={LETTERS[i]}
          className="key--note"
          style={{ '--tone': `var(--note-${i})` } as CSSProperties}
          state={stateOf(String(i))}
          locked={locked}
          onPick={onPick}
        />
      ))}
    </div>
  );
}

function chipText(p: Position): string {
  if (p.kind === 'line') return `Phụ ${p.index}`;
  return p.index === 0 ? 'Khe sát' : `Khe phụ ${p.index}`;
}

/** Lines and spaces, plus the ledger positions the current range can produce. */
export function PositionPad({ stateOf, locked, onPick, range }: PadProps & { range: StepRange }) {
  const above: Position[] = [];
  for (let s = 9; s <= range.high; s++) above.push(positionOf(s));
  const below: Position[] = [];
  for (let s = -1; s >= range.low; s--) below.push(positionOf(s));

  const keyFor = (p: Position, main: string, label: string) => (
    <Key
      key={positionId(p)}
      id={positionId(p)}
      label={label}
      main={main}
      className={`key--pos key--${p.kind}`}
      state={stateOf(positionId(p))}
      locked={locked}
      onPick={onPick}
    />
  );

  return (
    <div className="pad pad--positions" role="group" aria-label="Chọn vị trí nốt">
      {above.length > 0 && (
        <div className="pad__row">
          <span className="pad__rowlabel">Trên</span>
          <div className="pad__keys pad__keys--chips">
            {above.map((p) => keyFor(p, chipText(p), `Trên khuông, ${chipText(p).toLowerCase()}`))}
          </div>
        </div>
      )}
      <div className="pad__row">
        <span className="pad__rowlabel">Dòng</span>
        <div className="pad__keys" style={{ '--n': 5 } as CSSProperties}>
          {[1, 2, 3, 4, 5].map((n) => keyFor({ kind: 'line', where: 'staff', index: n }, String(n), `Dòng ${n}`))}
        </div>
      </div>
      <div className="pad__row">
        <span className="pad__rowlabel">Khe</span>
        <div className="pad__keys pad__keys--spaces" style={{ '--n': 5 } as CSSProperties}>
          {[1, 2, 3, 4].map((n) => keyFor({ kind: 'space', where: 'staff', index: n }, String(n), `Khe ${n}`))}
        </div>
      </div>
      {below.length > 0 && (
        <div className="pad__row">
          <span className="pad__rowlabel">Dưới</span>
          <div className="pad__keys pad__keys--chips">
            {below.map((p) => keyFor(p, chipText(p), `Dưới khuông, ${chipText(p).toLowerCase()}`))}
          </div>
        </div>
      )}
    </div>
  );
}
