import './VineRule.css';

/** An ornamental rule: one gilt whiplash with two leaves and a blossom, drawn in once. */
export function VineRule({ flip = false }: { flip?: boolean }) {
  return (
    <svg className={`vine-rule${flip ? ' vine-rule--flip' : ''}`} viewBox="0 0 320 40" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <path className="vine-rule__stem" pathLength={1} d="M4 22C40 6 70 36 110 22S170 4 200 20S260 34 300 16C308 12 314 14 312 20C310 25 303 24 304 19" />
      <path className="vine-rule__leaf" d="M110 22c4-11 16-14 23-8c-9 1-15 4-23 8z" />
      <path className="vine-rule__leaf" d="M200 20c-3-11 6-20 16-19c-6 5-10 11-16 19z" />
      <g transform="translate(56 18)" className="vine-rule__blossom">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cy={-3.4} rx={2.6} ry={3.4} transform={`rotate(${r})`} />
        ))}
        <circle r={1.8} className="vine-rule__heart" />
      </g>
    </svg>
  );
}
