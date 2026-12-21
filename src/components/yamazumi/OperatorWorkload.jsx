
import React, { useMemo } from 'react';
import {
  Users,
  Clock,
  Activity,
  AlertTriangle,
  CheckCircle,
  UserCheck
} from 'lucide-react';

import { ILUO } from '../../constants/iluo';
import { levelOf, scoreKey } from '../../utils/skills';

import './OperatorWorkload.css';

const OperatorWorkload = ({
  employees = [],
  operations = [],
  allocation = {},
  times = {},
  scores = {},
  availableTime = 27000
}) => {

  // Get operation assigned to an employee
  const getAssignedOperation = (employeeId) => {
    return allocation?.[employeeId] || '';
  };

  // Calculate operation time
  const getOperationTime = (operationName) => {
    const timing = times?.[operationName] || {};

    const va = Number(timing.va) || 0;
    const nnva = Number(timing.nnva) || 0;
    const waste = Number(timing.waste) || 0;

    return {
      va,
      nnva,
      waste,
      total: va + nnva + waste
    };
  };

  // Prepare operator workload data
  const operatorData = useMemo(() => {

    return employees.map((employee) => {

      const operationName = getAssignedOperation(employee.id);

      const operation = operations.find(
        (item) => item.name === operationName
      );

      const timing = getOperationTime(operationName);

      const skillScore = operationName
        ? scores?.[scoreKey(employee.id, operationName)]
        : null;

      const skillLevel = operationName
        ? levelOf(skillScore)
        : null;

      const workloadPercentage = Number(availableTime) > 0
        ? Math.round(
            (timing.total / Number(availableTime)) * 100
          )
        : 0;

      let status = 'Unassigned';

      if (operationName) {
        if (workloadPercentage > 100) {
          status = 'Overloaded';
        } else if (workloadPercentage < 70) {
          status = 'Underloaded';
        } else {
          status = 'Balanced';
        }
      }

      return {
        ...employee,
        operationName,
        operation,
        ...timing,
        skillLevel,
        workloadPercentage,
        status
      };

    });

  }, [employees, operations, allocation, times, scores, availableTime]);

  // Summary calculations
  const summary = useMemo(() => {

    return {
      total: operatorData.length,

      assigned: operatorData.filter(
        (item) => item.operationName
      ).length,

      balanced: operatorData.filter(
        (item) => item.status === 'Balanced'
      ).length,

      overloaded: operatorData.filter(
        (item) => item.status === 'Overloaded'
      ).length,

      underloaded: operatorData.filter(
        (item) => item.status === 'Underloaded'
      ).length
    };

  }, [operatorData]);

  // Status icon
  const getStatusIcon = (status) => {

    if (status === 'Balanced') {
      return <CheckCircle size={15} />;
    }

    if (status === 'Overloaded') {
      return <AlertTriangle size={15} />;
    }

    if (status === 'Unassigned') {
      return <Users size={15} />;
    }

    return <Activity size={15} />;
  };

  return (
    <div className="operator-workload">

      {/* Header */}
      <div className="operator-workload-header">

        <div>
          <h2>
            <Users size={21} />
            Operator Workload Analysis
          </h2>

          <p>
            Garment production employee-wise workload monitoring
          </p>
        </div>

        <div className="operator-workload-total">
          <UserCheck size={17} />
          {summary.assigned}/{summary.total} Assigned
        </div>

      </div>

      {/* Summary Cards */}
      <div className="operator-workload-summary">

        <div className="operator-summary-card">
          <span>Total Operators</span>
          <h3>{summary.total}</h3>
        </div>

        <div className="operator-summary-card">
          <span>Balanced</span>
          <h3>{summary.balanced}</h3>
        </div>

        <div className="operator-summary-card">
          <span>Underloaded</span>
          <h3>{summary.underloaded}</h3>
        </div>

        <div className="operator-summary-card">
          <span>Overloaded</span>
          <h3>{summary.overloaded}</h3>
        </div>

      </div>

      {/* Operator Table */}
      <div className="operator-workload-table-wrap">

        <table className="operator-workload-table">

          <thead>
            <tr>
              <th>Production Operator</th>
              <th>Department</th>
              <th>Assigned Operation</th>
              <th>ILUO Level</th>
              <th>Total Time</th>
              <th>Workload</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {operatorData.map((employee) => (

              <tr key={employee.id}>

                <td>
                  <div className="operator-name-cell">

                    <div className="operator-avatar">
                      {employee.name?.charAt(0)?.toUpperCase() || 'O'}
                    </div>

                    <div>
                      <strong>{employee.name}</strong>
                      <small>{employee.id}</small>
                    </div>

                  </div>
                </td>

                <td>{employee.dept || '–'}</td>

                <td>
                  <span className="operator-operation-name">
                    {employee.operationName || 'Not Assigned'}
                  </span>
                </td>

                <td>

                  {employee.skillLevel && ILUO[employee.skillLevel] ? (

                    <span
                      className="operator-iluo-badge"
                      style={{
                        background: ILUO[employee.skillLevel].bg,
                        color: ILUO[employee.skillLevel].color
                      }}
                    >
                      {employee.skillLevel}
                    </span>

                  ) : '–'}

                </td>

                <td>
                  <span className="operator-time">
                    <Clock size={14} />
                    {employee.total} sec
                  </span>
                </td>

                <td>

                  <div className="operator-workload-progress">

                    <div className="operator-progress-track">

                      <div
                        className={`operator-progress-fill ${
                          employee.status.toLowerCase()
                        }`}
                        style={{
                          width: `${Math.min(
                            employee.workloadPercentage,
                            100
                          )}%`
                        }}
                      />

                    </div>

                    <strong>
                      {employee.workloadPercentage}%
                    </strong>

                  </div>

                </td>

                <td>

                  <span
                    className={`operator-status ${employee.status
                      .toLowerCase()
                      .replace(/\s+/g, '-')}`}
                  >
                    {getStatusIcon(employee.status)}
                    {employee.status}
                  </span>

                </td>

              </tr>

            ))}

            {operatorData.length === 0 && (

              <tr>
                <td colSpan="7" className="operator-empty">
                  No production operators available.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* Information */}
      <div className="operator-workload-info">
        <Activity size={17} />

        <p>
          Workload percentage is calculated using the assigned
          operation cycle time divided by available shift time.
          It is an indicative workload measure, not actual
          operator utilization.
        </p>
      </div>

    </div>
  );
};

export default OperatorWorkload;
