import { useEffect, useRef, useState } from 'react';
import { Staff } from './Staff';
import {
  CLEF_LABEL,
  RANGE_PRESETS,
  STEP_MAX,
  STEP_MIN,
  noteLong,
  positionLabel,
  positionOf,
  type Clef,
  type StepRange,
} from '../music/staff';
import { CLEF_MODE_LABEL, DRILL_LABEL, type ClefMode, type Drill, type Settings } from '../drill/settings';
import './SettingsSheet.css';

interface Props {
  open: boolean;
  settings: Settings;
  onClose: () => void;
  onApply: (s: Settings) => void;
}

function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="seg">
      <legend className="sheet__label">{label}</legend>
      <div className="seg__track">
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            className="seg__opt"
            aria-pressed={o.value === value}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Stepper({ label, clef, step, min, max, onChange }: { label: string; clef: Clef; step: number; min: number; max: number; onChange: (s: number) => void }) {
  return (
    <div className="stepper">
      <span className="stepper__label">{label}</span>
      <button type="button" className="stepper__btn" onClick={() => onChange(step - 1)} disabled={step <= min} aria-label={`${label}: xuống một bậc`}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8" /></svg>
      </button>
      <span className="stepper__value">
        <b>{noteLong(clef, step)}</b>
        <small>{positionLabel(positionOf(step))}</small>
      </span>
      <button type="button" className="stepper__btn" onClick={() => onChange(step + 1)} disabled={step >= max} aria-label={`${label}: lên một bậc`}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8M8 4v8" /></svg>
      </button>
    </div>
  );
}

function RangeEditor({ clef, range, onChange }: { clef: Clef; range: StepRange; onChange: (r: StepRange) => void }) {
  return (
    <section className="range" aria-label={`Dải nốt ${CLEF_LABEL[clef].toLowerCase()}`}>
      <h3 className="sheet__label">Dải nốt · {CLEF_LABEL[clef]}</h3>
      <div className="range__presets">
        {RANGE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className="chip"
            aria-pressed={p.range.low === range.low && p.range.high === range.high}
            onClick={() => onChange(p.range)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="range__preview">
        <Staff
          clef={clef}
          notes={[range.low, range.high]}
          range={{ low: Math.min(range.low, -4), high: Math.max(range.high, 12) }}
          noteX={[0.42, 0.78]}
          size="sm"
          label={`Từ ${noteLong(clef, range.low)} đến ${noteLong(clef, range.high)}`}
        />
      </div>
      <Stepper label="Thấp nhất" clef={clef} step={range.low} min={STEP_MIN} max={range.high - 1} onChange={(low) => onChange({ ...range, low })} />
      <Stepper label="Cao nhất" clef={clef} step={range.high} min={range.low + 1} max={STEP_MAX} onChange={(high) => onChange({ ...range, high })} />
    </section>
  );
}

export function SettingsSheet({ open, settings, onClose, onApply }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState(settings);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setDraft(settings);
      d.showModal();
    } else if (!open && d.open) d.close();
  }, [open, settings]);

  const clefs: Clef[] = draft.clefMode === 'mixed' ? ['treble', 'bass'] : [draft.clefMode];
  const set = (patch: Partial<Settings>) => setDraft((d) => ({ ...d, ...patch }));

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="sheet__body">
        <div className="sheet__grip" aria-hidden="true" />
        <h2 id="sheet-title" className="sheet__title">Bài luyện</h2>

        <Segmented<Drill>
          label="Dạng bài"
          value={draft.drill}
          options={[
            { value: 'name', label: DRILL_LABEL.name },
            { value: 'position', label: 'Dòng / khe' },
          ]}
          onChange={(drill) => set({ drill })}
        />
        <Segmented<ClefMode>
          label="Khóa"
          value={draft.clefMode}
          options={[
            { value: 'treble', label: 'Sol' },
            { value: 'bass', label: 'Fa' },
            { value: 'mixed', label: 'Trộn' },
          ]}
          onChange={(clefMode) => set({ clefMode })}
        />

        {clefs.map((c) => (
          <RangeEditor key={c} clef={c} range={draft.range[c]} onChange={(r) => set({ range: { ...draft.range, [c]: r } })} />
        ))}

        <Segmented<Settings['length']>
          label="Số câu mỗi lượt"
          value={draft.length}
          options={[
            { value: 10, label: '10' },
            { value: 20, label: '20' },
            { value: 40, label: '40' },
          ]}
          onChange={(length) => set({ length })}
        />

        <p className="sheet__note">Đổi bài luyện sẽ bắt đầu lượt mới. Tiến độ từng nốt vẫn được giữ.</p>
      </div>
      <div className="sheet__actions">
        <button type="button" className="sheet__cancel" onClick={onClose}>
          Hủy
        </button>
        <button
          type="button"
          className="sheet__apply"
          onClick={() => {
            onApply(draft);
            onClose();
          }}
        >
          Bắt đầu · {CLEF_MODE_LABEL[draft.clefMode]}
        </button>
      </div>
    </dialog>
  );
}
