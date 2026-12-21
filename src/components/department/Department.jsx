
import './Department.css';

export default function Department({
  name,
  stats = {},
  supervisor
}) {
  const coverage = Math.min(
    100,
    Math.max(0, Number(stats.coverage) || 0)
  );

  const gaps = Number(stats.gaps) || 0;
  const headcount = Number(stats.headcount) || 0;
  const ops = Number(stats.ops) || 0;

  const tone =
    coverage >= 60
      ? 'good'
      : coverage >= 45
        ? 'mid'
        : 'low';

  return (
    <article className="dept">
      <div className="dept-head">
        <h4>{name}</h4>

        {gaps > 0 ? (
          <span className="tag tag-red">
            {gaps} Skill Gaps
          </span>
        ) : (
          <span className="tag tag-green">
            Skills Covered
          </span>
        )}
      </div>

      <p className="dept-sub">
        {headcount} Garment Operators · {ops} Garment Operations
        {supervisor ? ` · ${supervisor}` : ''}
      </p>

      <div
        className="dept-bar"
        role="progressbar"
        aria-label={`${name} operator skill coverage`}
        aria-valuenow={coverage}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <i
          className={tone}
          style={{ width: `${coverage}%` }}
        />
      </div>

      <small>{coverage}% Operator Skill Coverage (U + O)</small>
    </article>
  );
}
