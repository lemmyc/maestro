import type { SVGProps } from 'react';
import './Logo.css';

/**
 * The Maestro mark: a conductor in profile, hair flying back in Art Nouveau curls,
 * eyes closed, baton raised. Drawn with a simulated broad-nib pen: each stroke is
 * stamped along a slanted nib so it swells and thins with its direction.
 */
const NIB_ANGLE = (-38 * Math.PI) / 180;

const STROKES: { d: string; w: number }[] = [
  // profile: forehead, brow, nose, lips, chin, jaw
  { d: 'M61 18C63 25 65 30 64 35C63 38 64 40 66 42C69 45 72 47 74 49L67 51C68 52.5 68.5 54 68 55.5L65.5 56.5C67 57.5 67.5 59 67 60.5C66.5 64 64.5 67 60.5 69C58.5 70 56.5 71.5 55.5 75', w: 3.6 },
  // hair, three curls flowing back
  { d: 'M60 18C52 8 36 6 24 12C15 17 13 28 21 30C27 31.5 29.5 24 24.5 22.5', w: 5.5 },
  { d: 'M58.5 27C49 20 35 22 27 32C22 39 26 46 31.5 43', w: 4.5 },
  { d: 'M57 36C49 35.5 42 41 40 49C39 54.5 44 56.5 46 52.5', w: 3.6 },
  // wing collar, back of the tailcoat, front of the coat
  { d: 'M55 77C59 79.5 63 80.5 67 80', w: 2.6 },
  { d: 'M52 76C43 82 37 94 35 112', w: 5.5 },
  { d: 'M60 85C62 95 61 104 58 112', w: 4.2 },
  // raised arm from the chest
  { d: 'M61 96C67 88 74 76 86 60', w: 4.8 },
];
const EYE = 'M62 41.5C63.5 42.6 65.2 42.6 66.4 41.6';
const BATON = 'M86 60L112 26';

function Nib({ d, w }: { d: string; w: number }) {
  const n = Math.max(2, Math.round(w / 0.4));
  const copies = [];
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1) - 0.5) * w;
    copies.push(
      <path key={i} d={d} transform={`translate(${(t * Math.cos(NIB_ANGLE)).toFixed(2)} ${(t * Math.sin(NIB_ANGLE)).toFixed(2)})`} />,
    );
  }
  return <>{copies}</>;
}

interface MarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
  tone?: 'rose' | 'light';
  title?: string;
}

export function LogoMark({ size = 40, tone = 'rose', title, className = '', ...rest }: MarkProps) {
  return (
    <svg
      className={`logo-mark logo-mark--${tone} ${className}`}
      width={size}
      height={size}
      viewBox="8 2 108 114"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      {...rest}
    >
      {title && <title>{title}</title>}
      <path className="logo-mark__baton" d={BATON} style={size < 64 ? { strokeWidth: 4 } : undefined} />
      {/* small sizes get a heavier pen so the mark keeps its weight next to the wordmark */}
      <g className="logo-mark__ink" style={size < 64 ? { strokeWidth: 2.6 } : undefined}>
        {STROKES.map((s) => (
          <Nib key={s.d} d={s.d} w={s.w} />
        ))}
        <path d={EYE} strokeWidth={1.4} />
      </g>
    </svg>
  );
}

export function Wordmark({ size = 36, className = '' }: { size?: number; className?: string }) {
  return (
    <span className={`wordmark ${className}`}>
      <LogoMark size={size} />
      <span className="wordmark__text latin">Maestro</span>
    </span>
  );
}
