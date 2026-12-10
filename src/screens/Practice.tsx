import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NamePad, PositionPad, type KeyState } from '../components/AnswerPad';
import { Staff } from '../components/Staff';
import { Vine, type Outcome } from '../components/Vine';
import { SettingsSheet } from '../components/SettingsSheet';
import { Results, type AnswerLog } from './Results';
import { LETTERS, landmarkHint, noteName, pitchAt, positionId, positionLabel, positionOf, type Clef } from '../music/staff';
import { cardKey, loadProgress, record, saveProgress } from '../drill/progress';
import { pickQuestion, type Question } from '../drill/session';
import { CLEF_MODE_LABEL, DRILL_LABEL, loadSettings, saveSettings, type Settings } from '../drill/settings';
import { formatSeconds } from '../drill/format';
import { Wordmark } from '../components/Logo';
import { Link } from '../router';
import './Practice.css';

type Phase = 'ask' | 'correct' | 'wrong' | 'done';

const RETRY_AFTER = 3;
const ADVANCE_MS = 520;

function correctId(drill: Settings['drill'], clef: Clef, step: number) {
  return drill === 'name' ? String(pitchAt(clef, step).letterIndex) : positionId(positionOf(step));
}

export function Practice() {
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const progressRef = useRef(loadProgress());
  const [q, setQ] = useState<Question>(() => pickQuestion(settings, progressRef.current, null, 0));
  const [phase, setPhase] = useState<Phase>('ask');
  const [picked, setPicked] = useState<string | null>(null);
  const [log, setLog] = useState<AnswerLog[]>([]);
  const [lastMs, setLastMs] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);
  const retry = useRef<{ q: Question; due: number }[]>([]);
  const shownAt = useRef(performance.now());
  const advanceTimer = useRef<number | undefined>(undefined);

  const outcomes: Outcome[] = useMemo(
    () => log.map((a) => (!a.correct ? 'wrong' : a.ms <= settings.fluentMs ? 'fast' : 'slow')),
    [log, settings.fluentMs],
  );

  const range = settings.range[q.clef];
  const answerId = correctId(settings.drill, q.clef, q.step);

  const restart = useCallback((s: Settings) => {
    window.clearTimeout(advanceTimer.current);
    retry.current = [];
    setLog([]);
    setPicked(null);
    setPhase('ask');
    setQ(pickQuestion(s, progressRef.current, null, 0));
    shownAt.current = performance.now();
  }, []);

  const next = useCallback(
    (doneCount: number) => {
      if (doneCount >= settings.length) {
        setPhase('done');
        return;
      }
      const due = retry.current.findIndex((r) => r.due <= doneCount);
      let nq: Question;
      if (due >= 0) {
        nq = { ...retry.current[due].q, id: doneCount, retry: true };
        retry.current.splice(due, 1);
      } else {
        nq = pickQuestion(settings, progressRef.current, q, doneCount);
      }
      setQ(nq);
      setPicked(null);
      setPhase('ask');
      shownAt.current = performance.now();
    },
    [settings, q],
  );

  const onPick = useCallback(
    (id: string) => {
      if (phase !== 'ask') return;
      const ms = Math.round(performance.now() - shownAt.current);
      const ok = id === answerId;
      progressRef.current = record(progressRef.current, cardKey(q.clef, settings.drill, q.step), ok, ms, settings.fluentMs);
      saveProgress(progressRef.current);
      const entry: AnswerLog = { clef: q.clef, step: q.step, correct: ok, ms };
      const nextLog = [...log, entry];
      setLog(nextLog);
      setPicked(id);
      setLastMs(ms);
      if (ok) {
        setPhase('correct');
        advanceTimer.current = window.setTimeout(() => next(nextLog.length), ADVANCE_MS);
      } else {
        if (!q.retry) retry.current.push({ q, due: nextLog.length + RETRY_AFTER }); // each miss comes back once
        setPhase('wrong');
        navigator.vibrate?.(24);
      }
    },
    [phase, answerId, q, settings, log, next],
  );

  // keyboard: letters C–B or 1–7 for names, Enter / Space to continue
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (sheetOpen || e.metaKey || e.ctrlKey || e.altKey) return;
      if (phase === 'wrong' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        next(log.length);
        return;
      }
      if (phase === 'ask' && settings.drill === 'name') {
        const k = e.key.toUpperCase();
        const li = LETTERS.indexOf(k as (typeof LETTERS)[number]);
        if (li >= 0) onPick(String(li));
        else if (/^[1-7]$/.test(k)) onPick(String(Number(k) - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, settings.drill, onPick, next, log.length, sheetOpen]);

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  const applySettings = (s: Settings) => {
    setSettings(s);
    saveSettings(s);
    restart(s);
  };

  const answered = phase === 'correct' || phase === 'wrong';
  const stateOf = (id: string): KeyState => {
    if (!answered) return 'idle';
    if (id === answerId) return 'correct';
    if (id === picked) return 'wrong';
    return 'dim';
  };

  const n = noteName(q.clef, q.step);
  const pos = positionLabel(positionOf(q.step));
  const counter = Math.min(log.length + (phase === 'ask' ? 1 : 0), settings.length);

  return (
    <main className="practice">
      <header className="practice__top">
        <Link href="/" className="practice__home" aria-label="Maestro, về trang chủ">
          <Wordmark size={34} className="practice__mark" />
        </Link>
        <span className="practice__count latin" aria-label={`Câu ${counter} trên ${settings.length}`}>
          {counter}
          <span className="practice__count-of"> / {settings.length}</span>
        </span>
        <button type="button" className="practice__settings" onClick={() => setSheetOpen(true)} aria-label="Tùy chỉnh bài luyện">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
            <circle cx="15" cy="7" r="2.25" />
            <circle cx="9" cy="17" r="2.25" />
          </svg>
        </button>
      </header>
      <p className="practice__sub">
        {DRILL_LABEL[settings.drill]} · {settings.clefMode === 'mixed' ? CLEF_MODE_LABEL.mixed : CLEF_MODE_LABEL[settings.clefMode]}
      </p>

      <Vine total={settings.length} outcomes={outcomes} />

      {phase === 'done' ? (
        <Results log={log} settings={settings} outcomes={outcomes} onAgain={() => restart(settings)} onSettings={() => setSheetOpen(true)} />
      ) : (
        <>
          <section className="practice__stage">
            <Staff clef={q.clef} notes={[q.step]} range={range} noteKey={q.id} />
          </section>

          <p className="practice__ask">{settings.drill === 'name' ? 'Nốt này tên gì?' : 'Nốt nằm ở dòng hay khe nào?'}</p>

          <div className="practice__pad">
            {settings.drill === 'name' ? (
              <NamePad stateOf={stateOf} locked={phase !== 'ask'} onPick={onPick} />
            ) : (
              <PositionPad stateOf={stateOf} locked={phase !== 'ask'} onPick={onPick} range={range} />
            )}
          </div>

          <footer className={`practice__feedback practice__feedback--${phase}`} aria-live="polite">
            {phase === 'correct' && (
              <p className="fb-ok">
                Đúng rồi · <span className="latin">{formatSeconds(lastMs)}</span> giây
              </p>
            )}
            {phase === 'wrong' && (
              <>
                <div className="fb-wrong">
                  <p className="fb-wrong__name">
                    {n.vi} <span className="latin">{n.sci}</span> · {pos}
                  </p>
                  <p className="fb-wrong__hint">{landmarkHint(q.clef, q.step)}</p>
                </div>
                <button type="button" className="fb-next" onClick={() => next(log.length)} autoFocus>
                  Tiếp
                </button>
              </>
            )}
          </footer>
        </>
      )}

      <SettingsSheet open={sheetOpen} settings={settings} onClose={() => setSheetOpen(false)} onApply={applySettings} />
    </main>
  );
}
