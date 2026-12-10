import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import './Vine.css';

export type Outcome = 'fast' | 'slow' | 'wrong';

interface VineProps {
  total: number;
  outcomes: Outcome[];
  height?: number;
}

interface Pt {
  x: number;
  y: number;
  a: number; // tangent angle in degrees
}

/** The session's progress drawn as an Art Nouveau vine: one segment per question. */
export function Vine({ total, outcomes, height = 88 }: VineProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [w, setW] = useState(0);
  const [len, setLen] = useState(0);
  const [pts, setPts] = useState<Pt[]>([]);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A whiplash curve entering from the right edge and settling to the left.
  const d = useMemo(() => {
    if (!w) return '';
    const h = height;
    return [
      `M ${w + 2} ${h * 0.12}`,
      `C ${w * 0.84} ${h * 0.04}, ${w * 0.8} ${h * 0.7}, ${w * 0.6} ${h * 0.62}`,
      `S ${w * 0.38} ${h * 0.08}, ${w * 0.22} ${h * 0.3}`,
      `S ${w * 0.04} ${h * 0.86}, ${w * 0.1} ${h * 0.98}`,
      `S ${w * 0.2} ${h * 0.86}, ${w * 0.15} ${h * 0.78}`,
    ].join(' ');
  }, [w, height]);

  useLayoutEffect(() => {
    const p = pathRef.current;
    if (!p || !d) return;
    const L = p.getTotalLength();
    setLen(L);
    const out: Pt[] = [];
    for (let i = 0; i < total; i++) {
      const at = ((i + 0.6) / total) * L * 0.9;
      const a = p.getPointAtLength(at);
      const b = p.getPointAtLength(Math.min(L, at + 1));
      out.push({ x: a.x, y: a.y, a: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI });
    }
    setPts(out);
  }, [d, total]);

  const done = outcomes.length;
  // a sprout is always visible; the stem reaches the tip of the last answered segment
  const grown = total ? Math.min(1, ((done + 0.6) / total) * 0.9 + 0.02) : 0;

  return (
    <div ref={wrap} className="vine" style={{ height }} aria-hidden="true">
      {w > 0 && (
        <svg width={w} height={height} viewBox={`0 0 ${w} ${height}`}>
          <path className="vine__rest" d={d} />
          <path
            ref={pathRef}
            className="vine__stem"
            d={d}
            style={{ strokeDasharray: len, strokeDashoffset: len * (1 - grown) }}
          />
          {pts.map((p, i) => {
            const o = outcomes[i];
            if (!o) return i === done ? <circle key={i} className="vine__tip" cx={p.x} cy={p.y} r={3.5} /> : null;
            const side = i % 2 ? 1 : -1;
            return (
              <g key={i} className={`vine__orn vine__orn--${o}`} transform={`translate(${p.x} ${p.y}) rotate(${p.a + side * 55})`}>
                {o === 'fast' && <path d="M0 0 C4 -6.5 12 -6.5 17 0 C12 6.5 4 6.5 0 0 Z" />}
                {o === 'slow' && (
                  <>
                    <line x1={0} y1={0} x2={6} y2={0} />
                    <ellipse cx={9.5} cy={0} rx={4} ry={3.2} />
                  </>
                )}
                {o === 'wrong' && (
                  <g transform="translate(8 0)">
                    {[0, 72, 144, 216, 288].map((r) => (
                      <ellipse key={r} cx={0} cy={-3.4} rx={2.6} ry={3.4} transform={`rotate(${r})`} />
                    ))}
                    <circle className="vine__heart" r={1.8} />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
