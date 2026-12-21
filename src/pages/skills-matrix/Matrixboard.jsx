

import { useMemo, useState } from 'react';

import useMyStore from '../../hooks/useMyStore';

import {
  DEPARTMENT_NAMES,
  OPERATIONS
} from '../../constants/departments';

import {
  ILUO,
  LEVELS
} from '../../constants/iluo';

import {
  levelOf,
  opStats,
  scoreKey
} from '../../utils/skills';

import './Matrixboard.css';

export default function Matrixboard() {
  const {
    employees,
    scores,
    cycleLevel,
    resetData
  } = useMyStore();

  const [dept, setDept] = useState(DEPARTMENT_NAMES[0]);
  const [q, setQ] = useState('');

  // Get garment production operations for selected department
  const ops = useMemo(
    () => OPERATIONS.filter((o) => o.dept === dept),
    [dept]
  );

  // Get production employees belonging to selected department
  const rows = useMemo(
    () =>
      employees.filter(
        (e) =>
          e.dept === dept &&
          `${e.name} ${e.id}`
            .toLowerCase()
            .includes(q.trim().toLowerCase())
      ),
    [employees, dept, q]
  );

  return (
    <div className="wrap mx">

      {/* Garment Production Skill Matrix Header */}
      <div className="mx-head">
        <div>
          <h1>Garment Production Skill Matrix</h1>

          <p className="muted">
            Track operator skills across garment production operations
            using the ILUO skill assessment system.
          </p>
        </div>

        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            const confirmed = window.confirm(
              'Are you sure you want to reset all demo data? Existing saved demo records may be replaced.'
            );

            if (confirmed) {
              resetData();
            }
          }}
        >
          Reset Demo Data
        </button>
      </div>

      {/* Department Selection and Employee Search */}
      <div className="mx-tools">

        <div className="chips">
          {DEPARTMENT_NAMES.map((d) => (
            <button
              key={d}
              className={`chip ${dept === d ? 'on' : ''}`}
              onClick={() => setDept(d)}
            >
              {d}
            </button>
          ))}
        </div>

        <input
          className="mx-search"
          placeholder="Search production operator..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search production operator"
        />

      </div>

      {/* ILUO Skill Level Legend */}
      <div className="legend-row">

        {LEVELS.map((l) => (
          <span key={l}>
            <b
              style={{
                background: ILUO[l].bg,
                color: ILUO[l].color
              }}
            >
              {l}
            </b>

            {ILUO[l].label}
          </span>
        ))}

        <span>
          <b className="blank">–</b>
          Not Assessed
        </span>

      </div>

      {/* Operator Skill Assessment Matrix */}
      <div className="table-wrap">

        <table className="mx-table">

          <thead>
            <tr>
              <th>Production Operator</th>

              {ops.map((o) => (
                <th
                  key={o.id}
                  title={o.machine}
                >
                  {o.name}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>

            {rows.map((e) => (
              <tr key={e.id}>

                <td>
                  <strong>{e.name}</strong>

                  <small>
                    {e.id} · Shift {e.shift}
                  </small>
                </td>

                {ops.map((o) => {
                  const l = levelOf(
                    scores[scoreKey(e.id, o.name)]
                  );

                  return (
                    <td key={o.id}>

                      <button
                        className="cell"

                        style={
                          l
                            ? {
                                background: ILUO[l].bg,
                                color: ILUO[l].color
                              }
                            : undefined
                        }

                        onClick={() => cycleLevel(e.id, o.name)}

                        title={
                          l
                            ? ILUO[l].label
                            : 'Not assessed. Click to set Basic.'
                        }
                      >
                        {l || '–'}
                      </button>

                    </td>
                  );
                })}

              </tr>
            ))}

            {!rows.length && (
              <tr>
                <td
                  colSpan={ops.length + 1}
                  className="empty"
                >
                  No production operators match your search.
                </td>
              </tr>
            )}

          </tbody>

          {/* Qualified Operator Summary */}
          <tfoot>

            <tr>
              <td>Qualified Operators (U+O) / Required</td>

              {ops.map((o) => {
                const s = opStats(
                  employees,
                  scores,
                  o.name
                );

                return (
                  <td
                    key={o.id}
                    className={
                      s.qualified < o.required
                        ? 'gap'
                        : 'okc'
                    }
                  >
                    {s.qualified} / {o.required}
                  </td>
                );
              })}

            </tr>

          </tfoot>

        </table>

      </div>

    </div>
  );
}
