
import './Workload.css';

export default function Workload({ op, allocated, qualifiedAllocated }) {

  // Calculate operator allocation percentage
  const pct = Math.min(
    100,
    Math.round((allocated / Math.max(1, op.required)) * 100)
  );

  // Check production manpower availability
  const status = allocated < op.required ? 'short' : 'ok';

  return (
    <div className="wl">

      {/* Operation Name and Manpower Status */}
      <div className="wl-top">
        <strong>{op.name}</strong>

        <span
          className={`tag ${status === 'short' ? 'tag-amber' : 'tag-green'}`}
        >
          {allocated}/{op.required} operators
        </span>
      </div>

      {/* Operator Allocation Progress */}
      <div className="wl-bar">
        <i
          className={status}
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Qualified Operator Information */}
      <small>
        {op.dept} · {qualifiedAllocated} of {allocated} allocated operators are qualified
      </small>

    </div>
  );
}
