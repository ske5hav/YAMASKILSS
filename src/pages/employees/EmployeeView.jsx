
import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Pencil,
  UserRound,
  Building2,
  CalendarDays,
  Clock,
  BriefcaseBusiness,
  Award,
  Settings,
  Users
} from 'lucide-react';

import useMyStore from '../../hooks/useMyStore';
import SkillLevel from '../../components/skills/SkillLevel';
import EmptyState from '../../components/common/EmptyState';
import { scoreKey, levelOf } from '../../utils/skills';

import './EmployeeView.css';

// ANIMATED NUMBER COUNTER

const AnimatedNumber = ({ value, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    const duration = 800;
    const steps = 30;
    const increment = target / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;

      setCount(
        currentStep >= steps
          ? target
          : Math.floor(increment * currentStep)
      );

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return <>{count}{suffix}</>;
};

const EmployeeView = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    employees = [],
    departments = [],
    operations = [],
    scores = {},
    allocation = {},
    trainings = []
  } = useMyStore();

  // FIND PRODUCTION EMPLOYEE

  const employee = employees.find(
    (item) => String(item.id) === String(id)
  );

  // FIND EMPLOYEE DEPARTMENT

  const department = departments.find(
    (item) => item.name === employee?.dept
  );

  // GET DEPARTMENT OPERATIONS

  const employeeOperations = useMemo(() => {
    if (!employee) return [];

    return operations.filter(
      (operation) => operation.dept === employee.dept
    );
  }, [employee, operations]);

  // CALCULATE EMPLOYEE ILUO SKILL SUMMARY

  const skillSummary = useMemo(() => {
    const summary = { I: 0, L: 0, U: 0, O: 0, total: 0 };

    employeeOperations.forEach((operation) => {
      const key = scoreKey(employee.id, operation.name);
      const score = scores[key];

      if (score === undefined || score === null || score === '') return;

      const level = levelOf(score);

      if (summary[level] !== undefined) {
        summary[level]++;
        summary.total++;
      }
    });

    return summary;
  }, [employee, employeeOperations, scores]);

  // FIND CURRENT PRODUCTION OPERATION ALLOCATION

  const assignedOperation = operations.find(
    (operation) => operation.name === allocation[employee?.id]
  );

  // GET EMPLOYEE TRAINING RECORDS

  const employeeTrainings = trainings.filter(
    (training) => training.employeeId === employee?.id
  );

  // CALCULATE INDEPENDENT SKILL COVERAGE

  const coverage = skillSummary.total
    ? Math.round(
        ((skillSummary.U + skillSummary.O) / skillSummary.total) * 100
      )
    : 0;

  // EMPLOYEE NOT FOUND

  if (!employee) {
    return (
      <div className="employee-view-not-found">
        <EmptyState
          icon="👤"
          title="Production Employee Not Found"
          description="The production employee profile you are looking for does not exist."
          actionText="Back to Employees"
          onAction={() => navigate('/employees')}
        />
      </div>
    );
  }

  // EMPLOYEE PROFILE UI

  return (
    <div className="employee-view-page">

      {/* PAGE HEADER */}

      <div className="employee-view-header">
        <div>
          <span className="employee-view-eyebrow">
            GARMENT WORKFORCE MANAGEMENT
          </span>

          <h1>Production Employee Profile</h1>

          <p>
            Complete employee information, production allocation
            and garment manufacturing skill performance.
          </p>
        </div>

        <div className="employee-view-header-actions">
          <button
            className="employee-view-back"
            onClick={() => navigate('/employees')}
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <button
            className="employee-view-edit"
            onClick={() =>
              navigate(`/employees/edit/${encodeURIComponent(employee.id)}`)
            }
          >
            <Pencil size={16} />
            Edit Profile
          </button>
        </div>
      </div>

      {/* EMPLOYEE PROFILE CARD */}

      <div className="employee-profile-card">
        <div className="employee-profile-avatar">
          {employee.name?.charAt(0).toUpperCase()}
        </div>

        <div className="employee-profile-main">
          <h2>{employee.name}</h2>
          <p>{employee.designation || 'Production Employee'}</p>
          <span>{employee.id}</span>
        </div>

        <div className="employee-profile-department">
          <Building2 size={17} />
          {employee.dept}
        </div>
      </div>

      {/* EMPLOYEE OVERVIEW STATISTICS */}

      <div className="employee-view-stats">

        <div className="employee-view-stat">
          <span>Skill Assessments</span>
          <h2>
            <AnimatedNumber value={skillSummary.total} />
          </h2>
        </div>

        <div className="employee-view-stat">
          <span>Independent Skills</span>
          <h2>
            <AnimatedNumber value={skillSummary.U + skillSummary.O} />
          </h2>
        </div>

        <div className="employee-view-stat">
          <span>Skill Coverage</span>
          <h2>
            <AnimatedNumber value={coverage} suffix="%" />
          </h2>
        </div>

        <div className="employee-view-stat">
          <span>Training Records</span>
          <h2>
            <AnimatedNumber value={employeeTrainings.length} />
          </h2>
        </div>

      </div>

      {/* EMPLOYEE INFORMATION GRID */}

      <div className="employee-view-grid">

        {/* PERSONAL AND EMPLOYMENT INFORMATION */}

        <section className="employee-view-section">
          <div className="employee-section-heading">
            <UserRound size={18} />
            <h3>Personal & Employment Details</h3>
          </div>

          <div className="employee-details-grid">

            <div className="employee-detail-item">
              <span>Employee Name</span>
              <strong>{employee.name}</strong>
            </div>

            <div className="employee-detail-item">
              <span>Employee ID</span>
              <strong>{employee.id}</strong>
            </div>

            <div className="employee-detail-item">
              <span>Production Department</span>
              <strong>{employee.dept}</strong>
            </div>

            <div className="employee-detail-item">
              <span>Designation</span>
              <strong>{employee.designation || 'Not Assigned'}</strong>
            </div>

            <div className="employee-detail-item">
              <span>Production Shift</span>
              <strong>Shift {employee.shift || 'Not Assigned'}</strong>
            </div>

            <div className="employee-detail-item">
              <span>Work Experience</span>
              <strong>{employee.exp ?? 0} Years</strong>
            </div>

            <div className="employee-detail-item">
              <span>Joining Date</span>
              <strong>{employee.doj || 'Not Available'}</strong>
            </div>

            <div className="employee-detail-item">
              <span>Department Supervisor</span>
              <strong>{department?.supervisor || 'Not Assigned'}</strong>
            </div>

          </div>
        </section>

        {/* CURRENT PRODUCTION ALLOCATION */}

        <section className="employee-view-section">
          <div className="employee-section-heading">
            <Settings size={18} />
            <h3>Current Production Allocation</h3>
          </div>

          {assignedOperation ? (
            <div className="employee-allocation-card">
              <span>ASSIGNED PRODUCTION OPERATION</span>
              <h3>{assignedOperation.name}</h3>
              <p>{assignedOperation.machine}</p>

              <div className="employee-allocation-dept">
                <Building2 size={15} />
                {assignedOperation.dept}
              </div>
            </div>
          ) : (
            <div className="employee-no-allocation">
              <Users size={24} />
              <p>No production operation currently assigned.</p>
            </div>
          )}
        </section>

      </div>

      {/* ILUO SKILL SUMMARY */}

      <section className="employee-view-section employee-skill-section">
        <div className="employee-section-heading">
          <Award size={18} />
          <h3>ILUO Production Skill Summary</h3>
        </div>

        <div className="employee-iluo-grid">

          <div className="employee-iluo-item level-i">
            <span>Instructor Required</span>
            <h2><AnimatedNumber value={skillSummary.I} /></h2>
            <small>I Level</small>
          </div>

          <div className="employee-iluo-item level-l">
            <span>Learning</span>
            <h2><AnimatedNumber value={skillSummary.L} /></h2>
            <small>L Level</small>
          </div>

          <div className="employee-iluo-item level-u">
            <span>Independent Operator</span>
            <h2><AnimatedNumber value={skillSummary.U} /></h2>
            <small>U Level</small>
          </div>

          <div className="employee-iluo-item level-o">
            <span>Trainer / Expert</span>
            <h2><AnimatedNumber value={skillSummary.O} /></h2>
            <small>O Level</small>
          </div>

        </div>
      </section>

      {/* OPERATION-WISE SKILL ASSESSMENT */}

      <section className="employee-view-section employee-skill-section">
        <div className="employee-section-heading">
          <Settings size={18} />
          <h3>Garment Production Operation Skills</h3>
        </div>

        {employeeOperations.length === 0 ? (
          <p className="employee-muted-text">
            No production operations found in this department.
          </p>
        ) : (
          <div className="employee-skills-table-wrapper">
            <table className="employee-skills-table">
              <thead>
                <tr>
                  <th>Production Operation</th>
                  <th>Machine</th>
                  <th>Skill Score</th>
                  <th>ILUO Level</th>
                </tr>
              </thead>

              <tbody>
                {employeeOperations.map((operation) => {
                  const key = scoreKey(employee.id, operation.name);
                  const score = scores[key];

                  return (
                    <tr key={operation.id || operation.name}>
                      <td>{operation.name}</td>
                      <td>{operation.machine}</td>
                      <td>
                        {score !== undefined && score !== null
                          ? `${score}/100`
                          : 'Not Assessed'}
                      </td>
                      <td>
                        <SkillLevel
                          score={score}
                          showLabel
                          size="small"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* EMPLOYEE TRAINING HISTORY */}

      <section className="employee-view-section employee-skill-section">
        <div className="employee-section-heading">
          <CalendarDays size={18} />
          <h3>Production Training History</h3>
        </div>

        {employeeTrainings.length === 0 ? (
          <p className="employee-muted-text">
            No production training records available for this employee.
          </p>
        ) : (
          <div className="employee-training-list">
            {employeeTrainings.map((training) => (
              <div className="employee-training-row" key={training.id}>
                <div>
                  <strong>{training.operationName}</strong>
                  <span>
                    Training Instructor: {training.trainerName || 'Not Assigned'}
                  </span>
                </div>

                <div className="employee-training-meta">
                  <span>{training.status}</span>
                  <small>{training.progress ?? 0}%</small>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};

export default EmployeeView;
