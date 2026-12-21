

import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  UserRound,
  Settings,
  Building2,
  CalendarCheck,
  Target,
  GraduationCap,
  TrendingUp
} from 'lucide-react';

import useMyStore from '../../hooks/useMyStore';
import SkillLevel from '../../components/skills/SkillLevel';
import EmptyState from '../../components/common/EmptyState';

import { scoreKey, levelOf } from '../../utils/skills';
import { ILUO, THRESHOLDS } from '../../constants/iluo';

import './SkillDetails.css';

const SkillDetails = () => {
  const navigate = useNavigate();
  const { employeeId, operationId } = useParams();

  const {
    employees = [],
    operations = [],
    scores = {}
  } = useMyStore();

  const employee = employees.find(
    (item) => String(item.id) === String(employeeId)
  );

  const operation = operations.find(
    (item) => String(item.id) === String(operationId)
  );

  if (!employee || !operation) {
    return (
      <div className="skill-details-page">
        <EmptyState
          icon="🔍"
          title="Skill Details Not Found"
          description="The production operator or garment operation you requested could not be found."
          actionText="Back to Skills Matrix"
          onAction={() => navigate('/skills-matrix')}
        />
      </div>
    );
  }

  // Get actual skill assessment score from Store
  const key = scoreKey(employee.id, operation.name);
  const score = scores[key];

  const hasAssessment =
    score !== undefined && score !== null;

  const currentLevel = hasAssessment
    ? levelOf(Number(score))
    : null;

  const levelInfo = currentLevel
    ? ILUO[currentLevel]
    : null;

  // Calculate next ILUO improvement target
  const nextTarget = currentLevel === 'I'
    ? THRESHOLDS.L
    : currentLevel === 'L'
      ? THRESHOLDS.U
      : currentLevel === 'U'
        ? THRESHOLDS.O
        : null;

  const progress = hasAssessment
    ? Math.min(Number(score), 100)
    : 0;

  return (
    <div className="skill-details-page">

      {/* Garment Production Skill Details Header */}
      <div className="skill-details-header">
        <div>
          <span className="skill-details-eyebrow">
            GARMENT WORKFORCE DEVELOPMENT
          </span>

          <h1>
            <GraduationCap size={27} />
            Operator Skill Details
          </h1>

          <p>
            View production operator skill assessment, ILUO proficiency
            and improvement targets for garment operations.
          </p>
        </div>

        <button
          className="skill-details-back"
          onClick={() => navigate('/skills-matrix')}
        >
          <ArrowLeft size={17} />
          Back to Skills Matrix
        </button>
      </div>

      {/* Production Operator and Operation Information */}
      <div className="skill-details-profile">

        <div className="skill-details-profile-left">
          <div className="skill-details-avatar">
            {employee.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2>{employee.name}</h2>
            <p>{employee.id}</p>

            <span className="skill-details-designation">
              {employee.designation}
            </span>
          </div>
        </div>

        <div className="skill-details-profile-right">
          <div>
            <Building2 size={17} />
            <span>{employee.dept}</span>
          </div>

          <div>
            <Settings size={17} />
            <span>{operation.name}</span>
          </div>
        </div>

      </div>

      {/* Main Skill Assessment Score and ILUO Level */}
      <div className="skill-details-main-grid">

        <div className="skill-details-score-card">
          <span className="skill-details-label">
            CURRENT SKILL ASSESSMENT SCORE
          </span>

          <div className="skill-details-score">
            {hasAssessment ? score : '—'}
            {hasAssessment && <small>/100</small>}
          </div>

          <div className="skill-details-progress">
            <div
              className="skill-details-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p>
            {hasAssessment
              ? 'Current garment production skill assessment score'
              : 'This production operation has not been assessed yet.'}
          </p>
        </div>

        <div className="skill-details-level-card">
          <span className="skill-details-label">
            ILUO PRODUCTION SKILL LEVEL
          </span>

          {hasAssessment ? (
            <>
              <div className="skill-details-level">
                <strong>{currentLevel}</strong>

                <div>
                  <h2>{levelInfo?.label}</h2>
                  <p>Current operator proficiency level</p>
                </div>
              </div>

              <SkillLevel
                level={currentLevel}
                showLabel={true}
              />
            </>
          ) : (
            <div className="skill-details-not-assessed">
              <h2>Not Assessed</h2>
              <p>
                Complete a skill assessment to assign an ILUO level.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Garment Production Operation Information */}
      <div className="skill-details-section">
        <div className="skill-details-section-heading">
          <Settings size={19} />
          <h3>Production Operation Information</h3>
        </div>

        <div className="skill-details-info-grid">

          <div>
            <span>Operation ID</span>
            <strong>{operation.id}</strong>
          </div>

          <div>
            <span>Operation Name</span>
            <strong>{operation.name}</strong>
          </div>

          <div>
            <span>Production Department</span>
            <strong>{operation.dept}</strong>
          </div>

          <div>
            <span>Machine / Equipment</span>
            <strong>{operation.machine}</strong>
          </div>

          <div>
            <span>Required Production Manpower</span>
            <strong>{operation.required || 0}</strong>
          </div>

          <div>
            <span>Operator Shift</span>
            <strong>{employee.shift || '—'}</strong>
          </div>

        </div>
      </div>

      {/* ILUO Production Skill Progression */}
      <div className="skill-details-section">
        <div className="skill-details-section-heading">
          <TrendingUp size={19} />
          <h3>ILUO Skill Progression</h3>
        </div>

        <div className="skill-details-progression">

          {['I', 'L', 'U', 'O'].map((level) => {
            const active = currentLevel === level;

            return (
              <div
                key={level}
                className={`skill-progression-item ${active ? 'active' : ''}`}
              >
                <div
                  className={`skill-progression-circle level-${level.toLowerCase()}`}
                >
                  {level}
                </div>

                <strong>{ILUO[level].label}</strong>

                {active && (
                  <span className="skill-progression-current">
                    Current Level
                  </span>
                )}
              </div>
            );
          })}

        </div>
      </div>

      {/* Operator Skill Improvement Target */}
      <div className="skill-details-improvement">

        <div className="skill-details-improvement-icon">
          <Target size={23} />
        </div>

        <div className="skill-details-improvement-content">
          <h3>Next Skill Improvement Target</h3>

          {!hasAssessment ? (
            <p>
              Start with a practical skill assessment to identify
              the operator's current proficiency level.
            </p>
          ) : currentLevel === 'O' ? (
            <p>
              <strong>Highest ILUO level achieved.</strong>
              This operator can train other production operators.
            </p>
          ) : (
            <>
              <p>
                Improve from <strong>{currentLevel}</strong> to{' '}
                <strong>{nextLevelLabel(nextTarget)}</strong>.
              </p>

              <span>
                Target score: {nextTarget} / 100
              </span>
            </>
          )}
        </div>

        <button
          onClick={() => navigate('/skills-matrix/assessment')}
        >
          <CalendarCheck size={16} />
          Update Assessment
        </button>

      </div>

    </div>
  );
};

function nextLevelLabel(target) {
  if (target === THRESHOLDS.L) return 'L';
  if (target === THRESHOLDS.U) return 'U';
  if (target === THRESHOLDS.O) return 'O';

  return '';
}

export default SkillDetails;
