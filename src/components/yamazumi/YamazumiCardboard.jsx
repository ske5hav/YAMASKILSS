
import { opLoad } from '../../utils/skills';
import './YamazumiCardboard.css';

// Workload status styling
const TAG = {
  Overloaded: 'tag-red',
  Underloaded: 'tag-amber',
  Balanced: 'tag-green',
  'No operator': 'tag-red',
};

export default function YamazumiCardboard({
  op,
  times,
  operators,
  takt
}) {

  // Calculate garment production operation workload
  const m = opLoad(times, operators, takt);

  // Calculate chart scale
  const scale = Math.max(takt * 1.25, m.ct);

  const w = (v) => `${(v / scale) * 100}%`;

  return (
    <article className="yz-card">

      {/* Operation Header */}
      <header>
        <h4>{op.name}</h4>

        <span className={`tag ${TAG[m.status]}`}>
          {m.status}
        </span>
      </header>

      {/* Production Department and Operator Count */}
      <p className="yz-sub">
        {op.dept} · {operators} production operator{operators === 1 ? '' : 's'}
      </p>

      {/* Yamazumi Workload Bar */}
      <div
        className="yz-bar"
        aria-label={`Cycle time ${m.ct.toFixed(0)} seconds against takt ${takt.toFixed(0)} seconds`}
      >

        {/* Value Added Time */}
        <i
          className="va"
          style={{ width: w(m.va) }}
        />

        {/* Non-Value Added Time */}
        <i
          className="nn"
          style={{ width: w(m.nn) }}
        />

        {/* Production Waste */}
        <i
          className="ws"
          style={{ width: w(m.w) }}
        />

        {/* Production Takt Time Marker */}
        <span
          className="yz-takt"
          style={{ left: w(takt) }}
          title="Production Takt Time"
        />

      </div>

      {/* Workload Time Breakdown */}
      <div className="yz-legend">

        <span>
          <b className="va" />
          VA {m.va.toFixed(0)}s
        </span>

        <span>
          <b className="nn" />
          NVA {m.nn.toFixed(0)}s
        </span>

        <span>
          <b className="ws" />
          Waste {m.w.toFixed(0)}s
        </span>

      </div>

      {/* Workload Summary */}
      <footer>
        Cycle {m.ct.toFixed(0)}s vs takt {takt.toFixed(0)}s ·{' '}
        <strong>{Math.round(m.load * 100)}%</strong>
      </footer>

    </article>
  );
}
