

import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ClipboardCheck,
  Users,
  Settings,
  GraduationCap
} from 'lucide-react';

import useMyStore from '../../hooks/useMyStore';
import SkillForm from '../../components/skills/SkillForm';

import './SkillAssessment.css';

const SkillAssessment = () => {
  const navigate = useNavigate();

  const {
    employees = [],
    operations = [],
    scores = {},
    setScore
  } = useMyStore();

  // Save production operator skill assessment
  const handleSubmit = (assessmentData) => {
    const { employeeId, operationName, score } = assessmentData;

    setScore(employeeId, operationName, Number(score));

    navigate('/skills-matrix');
  };

  return (
    <div className="skill-assessment-page">

      {/* Garment Production Skill Assessment Header */}
      <div className="skill-assessment-header">
        <div>
          <span className="skill-assessment-eyebrow">
            GARMENT WORKFORCE DEVELOPMENT
          </span>

          <h1>
            <ClipboardCheck size={27} />
            Operator Skill Assessment
          </h1>

          <p>
            Evaluate garment production operator skills and assign
            ILUO proficiency levels for different production operations.
          </p>
        </div>

        <button
          className="skill-assessment-back"
          onClick={() => navigate('/skills-matrix')}
        >
          <ArrowLeft size={17} />
          Back to Skill Matrix
        </button>
      </div>

      {/* Production Skill Assessment Statistics */}
      <div className="skill-assessment-stats">

        <div className="skill-assessment-stat">
          <div className="skill-assessment-icon gold">
            <Users size={21} />
          </div>

          <div>
            <span>Total Production Operators</span>
            <h2>{employees.length}</h2>
          </div>
        </div>

        <div className="skill-assessment-stat">
          <div className="skill-assessment-icon blue">
            <Settings size={21} />
          </div>

          <div>
            <span>Total Production Operations</span>
            <h2>{operations.length}</h2>
          </div>
        </div>

        <div className="skill-assessment-stat">
          <div className="skill-assessment-icon green">
            <ClipboardCheck size={21} />
          </div>

          <div>
            <span>Assessments Completed</span>
            <h2>
              {Object.keys(scores).filter(
                (key) =>
                  scores[key] !== null &&
                  scores[key] !== undefined
              ).length}
            </h2>
          </div>
        </div>

      </div>

      {/* ILUO Production Skill Assessment Information */}
      <div className="skill-assessment-info">

        <div className="skill-assessment-info-heading">
          <GraduationCap size={20} />
          <h3>ILUO Production Skill Levels</h3>
        </div>

        <div className="skill-assessment-levels">

          <div className="assessment-level level-i">
            <strong>I</strong>

            <div>
              <h4>Instructor Required</h4>
              <span>Requires continuous guidance</span>
            </div>
          </div>

          <div className="assessment-level level-l">
            <strong>L</strong>

            <div>
              <h4>Learning</h4>
              <span>Learning the production operation</span>
            </div>
          </div>

          <div className="assessment-level level-u">
            <strong>U</strong>

            <div>
              <h4>Independent Operator</h4>
              <span>Performs operation independently</span>
            </div>
          </div>

          <div className="assessment-level level-o">
            <strong>O</strong>

            <div>
              <h4>Trainer / Expert</h4>
              <span>Can train other production operators</span>
            </div>
          </div>

        </div>
      </div>

      {/* Production Operator Skill Assessment Form */}
      <div className="skill-assessment-form-section">

        <div className="skill-assessment-form-heading">
          <div>
            <h3>New Operator Skill Assessment</h3>

            <p>
              Select a production operator and garment operation,
              then enter the practical skill assessment score.
            </p>
          </div>
        </div>

        {employees.length === 0 || operations.length === 0 ? (
          <div className="skill-assessment-empty">

            <ClipboardCheck size={30} />

            <h3>Assessment Not Available</h3>

            <p>
              Please add production operators and garment production
              operations before starting a skill assessment.
            </p>

          </div>
        ) : (
          <SkillForm
            employees={employees}
            operations={operations}
            scores={scores}
            selectedAssessment={null}
            onSubmit={handleSubmit}
            onCancel={() => navigate('/skills-matrix')}
          />
        )}

      </div>

    </div>
  );
};

export default SkillAssessment;
