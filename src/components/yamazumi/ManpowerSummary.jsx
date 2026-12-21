
import React, { useMemo } from 'react';
import {
  Users,
  UserCheck,
  UserMinus,
  AlertTriangle,
  CheckCircle,
  Factory
} from 'lucide-react';

import './ManpowerSummary.css';

const ManpowerSummary = ({
  employees = [],
  operations = [],
  times = {},
  taktTime = 90,
  availableTime = 27000,
  department = ''
}) => {

  // Calculate operation-wise manpower
  const manpowerData = useMemo(() => {

    return operations.map((operation) => {

      const timing = times?.[operation.name] || {};

      const va = Number(timing.va) || 0;
      const nnva = Number(timing.nnva) || 0;
      const waste = Number(timing.waste) || 0;

      const cycleTime = va + nnva + waste;

      const requiredManpower =
        Number(taktTime) > 0
          ? Math.ceil(cycleTime / Number(taktTime))
          : 0;

      return {
        ...operation,
        cycleTime,
        requiredManpower
      };

    });

  }, [operations, times, taktTime]);

  // Calculate available and required manpower
  const summary = useMemo(() => {

    const assignedEmployees = employees.filter(
      (employee) => employee.dept === department
    );

    const availableManpower = assignedEmployees.length;

    const requiredManpower = manpowerData.reduce(
      (total, operation) => total + operation.requiredManpower,
      0
    );

    const shortage = Math.max(
      requiredManpower - availableManpower,
      0
    );

    const surplus = Math.max(
      availableManpower - requiredManpower,
      0
    );

    const coverage = requiredManpower > 0
      ? Math.round(
          (availableManpower / requiredManpower) * 100
        )
      : 100;

    return {
      availableManpower,
      requiredManpower,
      shortage,
      surplus,
      coverage
    };

  }, [employees, manpowerData, department]);

  const getStatus = (required, available) => {

    if (available < required) {
      return 'Shortage';
    }

    if (available > required) {
      return 'Surplus';
    }

    return 'Balanced';
  };

  return (
    <div className="manpower-summary">

      {/* Header */}
      <div className="manpower-header">

        <div>
          <h2>
            <Users size={21} />
            Manpower Planning Summary
          </h2>

          <p>
            Production manpower requirement and availability
          </p>
        </div>

        <span className="manpower-department">
          <Factory size={15} />
          {department || 'All Departments'}
        </span>

      </div>

      {/* Summary Cards */}
      <div className="manpower-cards">

        <div className="manpower-card">
          <div className="manpower-card-icon">
            <Users size={19} />
          </div>

          <span>Required Manpower</span>
          <strong>{summary.requiredManpower}</strong>
          <small>Estimated operators</small>
        </div>

        <div className="manpower-card">
          <div className="manpower-card-icon">
            <UserCheck size={19} />
          </div>

          <span>Available Manpower</span>
          <strong>{summary.availableManpower}</strong>
          <small>Department employees</small>
        </div>

        <div className="manpower-card shortage">
          <div className="manpower-card-icon">
            <UserMinus size={19} />
          </div>

          <span>Manpower Shortage</span>
          <strong>{summary.shortage}</strong>
          <small>Additional operators needed</small>
        </div>

        <div className="manpower-card surplus">
          <div className="manpower-card-icon">
            <CheckCircle size={19} />
          </div>

          <span>Manpower Surplus</span>
          <strong>{summary.surplus}</strong>
          <small>Extra available operators</small>
        </div>

      </div>

      {/* Coverage */}
      <div className="manpower-coverage">

        <div className="manpower-coverage-heading">
          <div>
            <h3>Manpower Coverage</h3>
            <p>Available manpower against estimated requirement</p>
          </div>

          <strong>{summary.coverage}%</strong>
        </div>

        <div className="manpower-coverage-track">
          <div
            className="manpower-coverage-fill"
            style={{
              width: `${Math.min(summary.coverage, 100)}%`
            }}
          />
        </div>

      </div>

      {/* Operation Table */}
      <div className="manpower-table-wrap">

        <table className="manpower-table">

          <thead>
            <tr>
              <th>Production Operation</th>
              <th>Cycle Time</th>
              <th>Takt Time</th>
              <th>Required Operators</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {manpowerData.map((operation) => {

              // This is an operation-level estimate.
              // Department availability is not operation allocation.
              const status = getStatus(
                operation.requiredManpower,
                0
              );

              return (
                <tr key={operation.id || operation.name}>

                  <td>
                    <strong>{operation.name}</strong>
                  </td>

                  <td>{operation.cycleTime} sec</td>

                  <td>{taktTime} sec</td>

                  <td>
                    <strong className="manpower-required">
                      {operation.requiredManpower}
                    </strong>
                  </td>

                  <td>
                    <span className={`manpower-status ${
                      operation.requiredManpower > 0
                        ? 'planning'
                        : 'balanced'
                    }`}>
                      {operation.requiredManpower > 0
                        ? 'Planning Required'
                        : 'No Time Recorded'}
                    </span>
                  </td>

                </tr>
              );

            })}

            {manpowerData.length === 0 && (
              <tr>
                <td colSpan="5" className="manpower-empty">
                  No production operations available.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

      {/* Alert */}
      {summary.shortage > 0 && (
        <div className="manpower-alert">
          <AlertTriangle size={18} />

          <p>
            Department-level manpower is below the estimated
            requirement by {summary.shortage} operator(s).
            Review operation allocation before production planning.
          </p>
        </div>
      )}

    </div>
  );
};

export default ManpowerSummary;
