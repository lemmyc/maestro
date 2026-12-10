import { noteName, positionLabel, positionOf, CLEF_LABEL, type Clef } from '../music/staff';
import type { Outcome } from '../components/Vine';
import type { Settings } from '../drill/settings';
import { formatSeconds } from '../drill/format';
import './Results.css';

export interface AnswerLog {
  clef: Clef;
  step: number;
  correct: boolean;
  ms: number;
}

interface Props {
  log: AnswerLog[];
  settings: Settings;
  outcomes: Outcome[];
  onAgain: () => void;
  onSettings: () => void;
}

export function Results({ log, settings, outcomes, onAgain, onSettings }: Props) {
  const right = log.filter((a) => a.correct);
  const avg = right.length ? right.reduce((s, a) => s + a.ms, 0) / right.length : 0;
  const fast = outcomes.filter((o) => o === 'fast').length;

  // weakest notes: wrong first, then slowest
  const byNote = new Map<string, { clef: Clef; step: number; wrong: number; ms: number[] }>();
  for (const a of log) {
    const k = `${a.clef}:${a.step}`;
    const e = byNote.get(k) ?? { clef: a.clef, step: a.step, wrong: 0, ms: [] };
    if (a.correct) e.ms.push(a.ms);
    else e.wrong++;
    byNote.set(k, e);
  }
  const weak = [...byNote.values()]
    .map((e) => ({ ...e, avg: e.ms.length ? e.ms.reduce((s, m) => s + m, 0) / e.ms.length : 0 }))
    .filter((e) => e.wrong > 0 || e.avg > settings.fluentMs)
    .sort((a, b) => b.wrong - a.wrong || b.avg - a.avg)
    .slice(0, 4);

  return (
    <section className="results" aria-labelledby="results-title">
      <h2 id="results-title" className="results__title">
        <span className="latin">{right.length}</span> trên <span className="latin">{log.length}</span> nốt đúng
      </h2>
      <p className="results__line">
        {right.length > 0 ? (
          <>
            Trung bình <span className="latin">{formatSeconds(avg)}</span> giây mỗi nốt đúng ·{' '}
            <span className="latin">{fast}</span> nốt dưới <span className="latin">{formatSeconds(settings.fluentMs)}</span> giây
          </>
        ) : (
          'Lượt này chưa đúng nốt nào. Thử thu hẹp dải nốt để làm quen trước.'
        )}
      </p>

      <h3 className="results__h">{weak.length ? 'Nên luyện thêm' : 'Không có nốt nào yếu trong lượt này'}</h3>
      {weak.length > 0 && (
        <ul className="results__weak">
          {weak.map((e) => {
            const n = noteName(e.clef, e.step);
            return (
              <li key={`${e.clef}:${e.step}`}>
                <span className="results__note">
                  {n.vi} <span className="latin">{n.sci}</span>
                </span>
                <span className="results__where">
                  {CLEF_LABEL[e.clef]} · {positionLabel(positionOf(e.step))}
                </span>
                <span className="results__stat">
                  {e.wrong > 0 ? `sai ${e.wrong}` : <><span className="latin">{formatSeconds(e.avg)}</span> giây</>}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <div className="results__actions">
        <button type="button" className="results__again" onClick={onAgain} autoFocus>
          Luyện lượt mới
        </button>
        <button type="button" className="results__tune" onClick={onSettings}>
          Đổi bài luyện
        </button>
      </div>
    </section>
  );
}
