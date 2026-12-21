
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import Card from '../../../components/common/Card';
import useMyStore from '../../../hooks/useMyStore';

import {
  DEPARTMENT_NAMES,
  OPERATIONS
} from '../../../constants/departments';

import { ILUO } from '../../../constants/iluo';

import {
  allocationCounts,
  levelOf,
  scoreKey,
  taktOf
} from '../../../utils/skills';

import './YamaziniBoard.css';

export default function Yamaziniboard() {
  const {
    employees,
    scores,
    times,
    setTime,
    allocation,
    allocate,
    takt,
    setTakt
  } = useMyStore();

  const [dept, setDept] = useState(DEPARTMENT_NAMES[0]);

  // Department-wise operations
  const ops = useMemo(
    () => OPERATIONS.filter(
      (operation) => operation.dept === dept
    ),
    [dept]
  );

  // Department-wise employees
  const people = useMemo(
    () => employees.filter(
      (employee) => employee.dept === dept
    ),
    [employees, dept]
  );

  // Operator allocation count
  const counts = useMemo(
    () => allocationCounts(allocation),
    [allocation]
  );

  // Takt calculation
  const taktTime = taktOf(takt);

  // Safe numeric input
  const num = (value) => Math.max(1, Number(value) || 1);

  // Operation cycle time
  const getOperationTime = (operationName) => {
    return times?.[operationName] || {
      va: 0,
      nnva: 0,
      waste: 0
    };
  };

  // Total operation time
  const getTotalTime = (operationName) => {
    const time = getOperationTime(operationName);

    return (
      Number(time.va || 0) +
      Number(time.nnva || 0) +
      Number(time.waste || 0)
    );
  };

  // Employee assigned operation
  const getEmployeeOperation = (employeeId) => {
    const assigned = allocation?.[employeeId] || '';

    return ops.some((operation) => operation.name === assigned)
      ? assigned
      : '';
  };

  // Department summary
  const summary = useMemo(() => {
    let totalVA = 0;
    let totalNNVA = 0;
    let totalWaste = 0;
    let assignedOperators = 0;
    let qualifiedOperators = 0;
    let trainingRequired = 0;

    ops.forEach((operation) => {
      const time = times?.[operation.name] || {};

      totalVA += Number(time.va || 0);
      totalNNVA += Number(time.nnva || 0);
      totalWaste += Number(time.waste || 0);

      assignedOperators += Number(
        counts[operation.name] || 0
      );
    });

    people.forEach((employee) => {
      const operation = allocation?.[employee.id];

      if (!operation || !ops.some(
        (item) => item.name === operation
      )) {
        return;
      }

      const level = levelOf(
        scores?.[scoreKey(employee.id, operation)]
      );

      if (level === 'U' || level === 'O') {
        qualifiedOperators++;
      } else {
        trainingRequired++;
      }
    });

    return {
      totalVA,
      totalNNVA,
      totalWaste,
      totalCycle: totalVA + totalNNVA + totalWaste,
      assignedOperators,
      unassignedOperators: Math.max(
        0,
        people.length - assignedOperators
      ),
      qualifiedOperators,
      trainingRequired,
      operationCount: ops.length
    };
  }, [ops, times, counts, people, allocation, scores]);

  // Operation balancing status
  const getOperationStatus = (operationName) => {
    const total = getTotalTime(operationName);
    const operators = counts[operationName] || 0;

    if (!operators) {
      return {
        label: 'No Operator',
        type: 'danger'
      };
    }

    if (total / operators > taktTime) {
      return {
        label: 'Above Takt',
        type: 'warning'
      };
    }

    return {
      label: 'Within Takt',
      type: 'success'
    };
  };

  return (
    <div className="wrap yi">

      {/* PAGE HEADER */}

      <section className="yi-welcome">
        <div className="yi-welcome-content">
          <div className="yi-eyebrow">
            <span className="yi-live-dot"></span>
            PRODUCTION ENGINEERING
          </div>

          <h1>Yamazumi Input Board</h1>

          <p>
            Manage garment production cycle times, takt time
            and operator allocation department-wise.
          </p>

          <div className="yi-welcome-info">
            <span>Department: {dept}</span>
            <span>{ops.length} Operations</span>
            <span>{people.length} Employees</span>
          </div>
        </div>

        <div className="yi-welcome-actions">
          <Link
            to="/yamazumi"
            className="btn btn-outline btn-sm"
          >
            ← Yamazumi Analysis
          </Link>

          <div className="yi-live-status">
            <span className="yi-live-dot"></span>
            Input Board Active
          </div>
        </div>
      </section>

      {/* DEPARTMENT FILTER */}

      <section className="yi-section">
        <div className="yi-section-heading">
          <div>
            <span className="yi-eyebrow">PRODUCTION DEPARTMENTS</span>
            <h2>Department Selection</h2>
            <p>Select a department to manage its operations and employees.</p>
          </div>
        </div>

        <div className="chips">
          {DEPARTMENT_NAMES.map((department) => (
            <button
              key={department}
              type="button"
              className={`chip ${dept === department ? 'on' : ''}`}
              onClick={() => setDept(department)}
              aria-pressed={dept === department}
            >
              {department}
            </button>
          ))}
        </div>
      </section>

      {/* KPI SUMMARY */}

      <section className="yi-section">
        <div className="yi-section-heading">
          <div>
            <span className="yi-eyebrow">DEPARTMENT OVERVIEW</span>
            <h2>Production Performance Summary</h2>
          </div>
        </div>

        <div className="yi-stat-grid">

          <div className="yi-stat-card">
            <div className="yi-stat-icon">⚙</div>
            <span>Total Operations</span>
            <strong>{summary.operationCount}</strong>
            <small>Selected department</small>
          </div>

          <div className="yi-stat-card">
            <div className="yi-stat-icon">👥</div>
            <span>Production Employees</span>
            <strong>{people.length}</strong>
            <small>Department workforce</small>
          </div>

          <div className="yi-stat-card">
            <div className="yi-stat-icon">✓</div>
            <span>Assigned Operators</span>
            <strong>{summary.assignedOperators}</strong>
            <small>Current allocation</small>
          </div>

          <div className="yi-stat-card">
            <div className="yi-stat-icon">◷</div>
            <span>Takt Time</span>
            <strong>{taktTime.toFixed(1)}s</strong>
            <small>Seconds per garment</small>
          </div>

        </div>
      </section>

      {/* TAKT TIME SETTINGS */}

      <section className="yi-section">
        <div className="yi-section-heading">
          <div>
            <span className="yi-eyebrow">PRODUCTION TARGET</span>
            <h2>Takt Time Configuration</h2>
            <p>
              Define available production time and required garment demand.
            </p>
          </div>
        </div>

        <Card
          title="Production Takt Time"
          subtitle="Takt Time = Available Production Time ÷ Garment Demand"
        >
          <div className="yi-fields">

            <label>
              Available Production Time per Shift (Seconds)

              <input
                type="number"
                min="1"
                value={takt.available}
                onChange={(e) =>
                  setTakt({
                    ...takt,
                    available: num(e.target.value)
                  })
                }
              />
            </label>

            <label>
              Garment Production Demand (Units per Shift)

              <input
                type="number"
                min="1"
                value={takt.demand}
                onChange={(e) =>
                  setTakt({
                    ...takt,
                    demand: num(e.target.value)
                  })
                }
              />
            </label>

            <div className="yi-takt-result">
              <span>Calculated Takt Time</span>
              <strong>{taktTime.toFixed(2)} sec</strong>
              <small>Target cycle time per garment</small>
            </div>

          </div>
        </Card>
      </section>

      {/* CYCLE TIME SUMMARY */}

      <section className="yi-section">
        <div className="yi-section-heading">
          <div>
            <span className="yi-eyebrow">TIME ANALYSIS</span>
            <h2>Operation Time Distribution</h2>
            <p>
              Department-wise Value Added, Necessary Non-Value Added
              and production waste.
            </p>
          </div>
        </div>

        <div className="yi-summary-strip">
          <div>
            <span>Value Added</span>
            <strong>{summary.totalVA.toFixed(1)}s</strong>
          </div>

          <div>
            <span>Necessary Non-Value Added</span>
            <strong>{summary.totalNNVA.toFixed(1)}s</strong>
          </div>

          <div>
            <span>Production Waste</span>
            <strong>{summary.totalWaste.toFixed(1)}s</strong>
          </div>

          <div>
            <span>Total Recorded Time</span>
            <strong>{summary.totalCycle.toFixed(1)}s</strong>
          </div>
        </div>
      </section>

      {/* OPERATION CYCLE TIME TABLE */}

      <section className="yi-section">
        <div className="yi-section-heading">
          <div>
            <span className="yi-eyebrow">PROCESS ENGINEERING</span>
            <h2>Garment Operation Cycle Times</h2>
            <p>
              Enter operation time in seconds per garment.
              VA, NNVA and Waste are recorded separately.
            </p>
          </div>
        </div>

        <Card
          title="Operation Time Register"
          subtitle={`Managing ${ops.length} operations in ${dept}`}
        >
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Production Operation</th>
                  <th>Value Added (VA)</th>
                  <th>Necessary Non-Value Added</th>
                  <th>Production Waste</th>
                  <th>Total Cycle Time</th>
                  <th>Operators</th>
                  <th>Balance Status</th>
                </tr>
              </thead>

              <tbody>
                {ops.map((operation) => {
                  const operationTime = getOperationTime(
                    operation.name
                  );

                  const total = getTotalTime(operation.name);
                  const status = getOperationStatus(operation.name);

                  return (
                    <tr key={operation.id}>
                      <td>
                        <strong>{operation.name}</strong>
                        <small>{operation.machine}</small>
                      </td>

                      {['va', 'nnva', 'waste'].map((field) => (
                        <td key={field}>
                          <input
                            className="num"
                            type="number"
                            min="0"
                            value={operationTime[field] ?? 0}
                            onChange={(e) =>
                              setTime(
                                operation.name,
                                field,
                                e.target.value
                              )
                            }
                            aria-label={`${operation.name} ${field}`}
                          />
                        </td>
                      ))}

                      <td>
                        <strong>{total.toFixed(1)}s</strong>
                      </td>

                      <td>{counts[operation.name] || 0}</td>

                      <td>
                        <span className={`yi-status yi-status-${status.type}`}>
                          {status.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {ops.length === 0 && (
                  <tr>
                    <td colSpan="7">
                      No operations found for this department.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      {/* WORKFORCE INTELLIGENCE */}

      <section className="yi-section">
        <div className="yi-section-heading">
          <div>
            <span className="yi-eyebrow">WORKFORCE INTELLIGENCE</span>
            <h2>Production Operator Allocation</h2>
            <p>
              Assign employees to production operations and monitor
              their ILUO qualification.
            </p>
          </div>
        </div>

        <div className="yi-allocation-summary">
          <div>
            <span>Qualified Operators</span>
            <strong>{summary.qualifiedOperators}</strong>
          </div>

          <div>
            <span>Training Required</span>
            <strong>{summary.trainingRequired}</strong>
          </div>

          <div>
            <span>Unassigned Employees</span>
            <strong>{summary.unassignedOperators}</strong>
          </div>
        </div>

        <Card
          title="Operator Allocation Register"
          subtitle="U = Independent Operator | O = Trainer / Expert"
        >
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Production Employee</th>
                  <th>Production Shift</th>
                  <th>Allocated Operation</th>
                  <th>ILUO Skill Level</th>
                  <th>Qualification Status</th>
                </tr>
              </thead>

              <tbody>
                {people.map((employee) => {
                  const operation = getEmployeeOperation(employee.id);

                  const level = operation
                    ? levelOf(
                        scores?.[scoreKey(employee.id, operation)]
                      )
                    : null;

                  const isQualified =
                    level === 'U' || level === 'O';

                  return (
                    <tr key={employee.id}>
                      <td>
                        <strong>{employee.name}</strong>
                        <small>{employee.id}</small>
                      </td>

                      <td>{employee.shift}</td>

                      <td>
                        <select
                          value={operation}
                          onChange={(e) =>
                            allocate(employee.id, e.target.value)
                          }
                          aria-label={`Operation for ${employee.name}`}
                          disabled={ops.length === 0}
                        >
                          <option value="">Select Operation</option>

                          {ops.map((item) => (
                            <option key={item.id} value={item.name}>
                              {item.name}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td>
                        {level && ILUO[level] ? (
                          <span
                            className="lv"
                            style={{
                              background: ILUO[level].bg,
                              color: ILUO[level].color
                            }}
                          >
                            {level}
                          </span>
                        ) : (
                          '–'
                        )}
                      </td>

                      <td>
                        <span
                          className={`tag ${
                            isQualified ? 'tag-green' : 'tag-amber'
                          }`}
                        >
                          {isQualified
                            ? 'Qualified'
                            : level
                              ? 'Needs Training'
                              : 'Not Assessed'}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {people.length === 0 && (
                  <tr>
                    <td colSpan="5">
                      No employees found for this department.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      {/* FOOTER */}

      <div className="yi-bottom">
        <div>
          <strong>Yamazumi Input Board</strong>
          <p>
            Production cycle time and workforce allocation management.
          </p>
        </div>

        <Link to="/yamazumi" className="btn btn-primary">
          View Yamazumi Analysis →
        </Link>
      </div>

    </div>
  );
}
