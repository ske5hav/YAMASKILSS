
import React from 'react';
import { Eye, Pencil, Users, Award } from 'lucide-react';

import SkillLevel from './SkillLevel';
import EmptyState from '../common/EmptyState';
import { scoreKey } from '../../utils/skills';

import './SkillTable.css';

const SkillTable = ({
  employees = [],
  operations = [],
  scores = {},
  onView,
  onEdit,
}) => {

  if (employees.length === 0 || operations.length === 0) {
    return (
      <EmptyState
        icon="🎓"
        title="No Operator Skill Data Found"
        description="Add production operators and garment operations to start managing skill assessments."
      />
    );
  }

  return (
    <div className="skill-table-wrapper">

      {/* Garment Production Skill Matrix Header */}
      <div className="skill-table-header">
        <div>
          <h3>Operator Skill Matrix</h3>
          <p>Department-wise garment production operator skill assessment and ILUO proficiency levels.</p>
        </div>

        <span className="skill-table-total">
          <Users size={14} />
          {employees.length} Operators
        </span>
      </div>

      {/* Operator Skill Matrix Table */}
      <div className="skill-table-scroll">
        <table className="skill-table">

          <thead>
            <tr>
              <th>Production Operator</th>
              <th>Production Department</th>

              {operations.map((operation) => (
                <th key={operation.id}>
                  {operation.name}
                </th>
              ))}

              <th>Assessed Skills</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => {

              const employeeOperations = operations.filter(
                (operation) => operation.dept === employee.dept
              );

              const assessedCount = employeeOperations.filter(
                (operation) => {
                  const key = scoreKey(employee.id, operation.name);
                  return scores[key] !== undefined && scores[key] !== null;
                }
              ).length;

              return (
                <tr key={employee.id}>

                  {/* Production Operator Details */}
                  <td>
                    <div className="skill-employee-cell">
                      <div className="skill-employee-avatar">
                        {employee.name?.charAt(0)?.toUpperCase()}
                      </div>

                      <div>
                        <strong>{employee.name}</strong>
                        <span>{employee.id}</span>
                      </div>
                    </div>
                  </td>

                  {/* Production Department */}
                  <td>
                    <span className="skill-department">
                      {employee.dept}
                    </span>
                  </td>

                  {/* Garment Production Operation Skills */}
                  {operations.map((operation) => {

                    if (operation.dept !== employee.dept) {
                      return (
                        <td key={operation.id}>
                          <span className="skill-not-applicable">—</span>
                        </td>
                      );
                    }

                    const key = scoreKey(employee.id, operation.name);
                    const score = scores[key];

                    return (
                      <td key={operation.id}>
                        {score !== undefined && score !== null ? (
                          <SkillLevel
                            score={score}
                            showScore
                            size="small"
                          />
                        ) : (
                          <span className="skill-pending">
                            Not Assessed
                          </span>
                        )}
                      </td>
                    );
                  })}

                  {/* Total Assessed Operator Skills */}
                  <td>
                    <span className="skill-assessed-count">
                      <Award size={14} />
                      {assessedCount}/{employeeOperations.length}
                    </span>
                  </td>

                  {/* Operator Skill Actions */}
                  <td>
                    <div className="skill-table-actions">

                      <button
                        type="button"
                        className="skill-table-action view"
                        title="View Operator Skills"
                        onClick={() => onView?.(employee)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        type="button"
                        className="skill-table-action edit"
                        title="Edit Operator Skill Assessment"
                        onClick={() => onEdit?.(employee)}
                      >
                        <Pencil size={16} />
                      </button>

                    </div>
                  </td>

                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

      {/* Skill Matrix Footer */}
      <div className="skill-table-footer">
        <span>
          Showing {employees.length} production operators
        </span>

        <span>
          {operations.length} production operations available
        </span>
      </div>

    </div>
  );
};

export default SkillTable;
