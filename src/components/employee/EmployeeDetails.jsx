
import {
  UserRound,
  Building2,
  BriefcaseBusiness,
  CalendarDays,
  Clock,
  Award,
  X,
} from 'lucide-react';

import './EmployeeDetails.css';

const EmployeeDetails = ({
  employee,
  scores = {},
  operations = [],
  onClose,
}) => {
  if (!employee) return null;

  const employeeName = employee.name || 'Unnamed Employee';

  // Get employee skill score for a particular garment operation
  const getScore = (operationName) => {
    const key = `${employee.id}__${operationName}`;
    const score = Number(scores[key] ?? 0);

    return Number.isFinite(score) ? score : 0;
  };

  // Convert skill score into ILUO proficiency level
  const getLevel = (score) => {
    if (score >= 85) return 'O';
    if (score >= 65) return 'U';
    if (score >= 40) return 'L';
    return 'I';
  };

  // Get garment production operations for employee department
  const employeeOperations = operations.filter(
    (op) => op.dept === employee.dept
  );

  // Calculate employee ILUO skill distribution
  const levelCounts = {
    I: 0,
    L: 0,
    U: 0,
    O: 0,
  };

  employeeOperations.forEach((op) => {
    const level = getLevel(getScore(op.name));
    levelCounts[level]++;
  });

  // Calculate garment operation skill coverage
  const totalSkills = employeeOperations.length;
  const qualifiedSkills = levelCounts.U + levelCounts.O;

  const coverage = totalSkills
    ? Math.round((qualifiedSkills / totalSkills) * 100)
    : 0;

  // Format employee joining date
  const formatDate = (date) => {
    if (!date) return 'Not Available';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Not Available';
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const levelColors = {
    I: '#b91c1c',
    L: '#b45309',
    U: '#0369a1',
    O: '#15803d',
  };

  const levelNames = {
    I: 'Basic',
    L: 'Learning',
    U: 'Independent',
    O: 'Can Train Others',
  };

  return (
    <div className="employee-details">

      {/* EMPLOYEE PROFILE HEADER */}
      <div className="employee-details-header">

        <div className="employee-profile">
          <div className="employee-avatar">
            {employeeName.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2>{employeeName}</h2>
            <p>{employee.id ?? 'ID Not Available'}</p>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            className="employee-details-close"
            onClick={onClose}
            aria-label="Close employee details"
          >
            <X size={19} />
          </button>
        )}

      </div>

      {/* EMPLOYEE PERSONAL AND JOB INFORMATION */}
      <section className="employee-details-section">

        <h3>Personal & Job Information</h3>

        <div className="employee-info-grid">

          <div className="employee-info-item">
            <UserRound size={17} />
            <div>
              <span>Employee Name</span>
              <strong>{employeeName}</strong>
            </div>
          </div>

          <div className="employee-info-item">
            <Building2 size={17} />
            <div>
              <span>Production Department</span>
              <strong>{employee.dept || 'Not Assigned'}</strong>
            </div>
          </div>

          <div className="employee-info-item">
            <BriefcaseBusiness size={17} />
            <div>
              <span>Designation</span>
              <strong>{employee.designation || 'Not Assigned'}</strong>
            </div>
          </div>

          <div className="employee-info-item">
            <Clock size={17} />
            <div>
              <span>Experience</span>
              <strong>{employee.exp ?? 0} Years</strong>
            </div>
          </div>

          <div className="employee-info-item">
            <CalendarDays size={17} />
            <div>
              <span>Date of Joining</span>
              <strong>{formatDate(employee.doj)}</strong>
            </div>
          </div>

          <div className="employee-info-item">
            <Award size={17} />
            <div>
              <span>Production Shift</span>
              <strong>{employee.shift || 'Not Assigned'}</strong>
            </div>
          </div>

        </div>

      </section>

      {/* ILUO SKILL SUMMARY */}
      <section className="employee-details-section">

        <h3>ILUO Skill Summary</h3>

        <div className="employee-skill-summary">

          <div className="employee-skill-coverage">

            <span>Garment Operation Skill Coverage</span>

            <strong>{coverage}%</strong>

            <div
              className="employee-coverage-track"
              role="progressbar"
              aria-label="Employee skill coverage"
              aria-valuenow={coverage}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                style={{ width: `${coverage}%` }}
              />
            </div>

            <small>
              {qualifiedSkills} of {totalSkills} operations qualified at U/O
            </small>

          </div>

          <div className="employee-level-grid">

            {Object.entries(levelCounts).map(([level, count]) => (
              <div
                className="employee-level-card"
                key={level}
              >
                <strong style={{ color: levelColors[level] }}>
                  {count}
                </strong>

                <span>{level} Level</span>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* DEPARTMENT-WISE GARMENT OPERATION SKILLS */}
      <section className="employee-details-section">

        <h3>Department Operations & Skills</h3>

        {employeeOperations.length === 0 ? (
          <p className="employee-no-skills">
            No garment production operations available for this department.
          </p>
        ) : (
          <div className="employee-operation-list">

            {employeeOperations.map((op) => {
              const score = getScore(op.name);
              const level = getLevel(score);

              return (
                <div
                  className="employee-operation-row"
                  key={op.id ?? op.name}
                >

                  <div>
                    <strong>{op.name || 'Unnamed Operation'}</strong>
                    <span>{op.machine || 'Machine Not Assigned'}</span>
                  </div>

                  <div className="employee-operation-skill">

                    <div className={`employee-level-badge level-${level}`}>
                      {level} - {levelNames[level]}
                    </div>

                    <span>{score}%</span>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </section>

    </div>
  );
};

export default EmployeeDetails;
