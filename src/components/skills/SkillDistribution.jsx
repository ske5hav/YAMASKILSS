
import React, { useMemo } from 'react';
import {
  Award,
  Users,
  TrendingUp,
} from 'lucide-react';

import { ILUO } from '../../constants/iluo';
import { scoreKey, levelOf } from '../../utils/skills';

import './SkillDistribution.css';

const SkillDistribution = ({
  employees = [],
  operations = [],
  scores = {},
}) => {

  // Calculate garment production operator skill distribution
  const distribution = useMemo(() => {
    const counts = {
      I: 0,
      L: 0,
      U: 0,
      O: 0,
    };

    let total = 0;

    employees.forEach((employee) => {
      const employeeOperations = operations.filter(
        (operation) => operation.dept === employee.dept
      );

      employeeOperations.forEach((operation) => {
        const key = scoreKey(employee.id, operation.name);
        const score = scores[key];

        if (score === undefined || score === null) return;

        const level = levelOf(score);

        if (counts[level] !== undefined) {
          counts[level] += 1;
          total += 1;
        }
      });
    });

    return { counts, total };
  }, [employees, operations, scores]);

  // Calculate skill percentage
  const getPercentage = (count) => {
    if (!distribution.total) return 0;

    return Math.round(
      (count / distribution.total) * 100
    );
  };

  // ILUO levels for garment manufacturing operators
  const levels = [
    {
      key: 'I',
      title: 'Instructor Required',
      description: 'Needs complete guidance to perform the operation.',
    },
    {
      key: 'L',
      title: 'Learning',
      description: 'Learning the garment production operation under supervision.',
    },
    {
      key: 'U',
      title: 'Independent Operator',
      description: 'Can perform the operation independently.',
    },
    {
      key: 'O',
      title: 'Trainer / Expert',
      description: 'Can perform, guide and train other operators.',
    },
  ];

  // U + O represent independently capable operators
  const independentCount =
    distribution.counts.U + distribution.counts.O;

  const independentPercentage = getPercentage(independentCount);

  return (
    <div className="skill-distribution">

      {/* Skill Distribution Header */}
      <div className="skill-distribution-header">
        <div>
          <h3>Operator Skill Distribution</h3>
          <p>Garment production workforce skill analysis across ILUO levels.</p>
        </div>

        <div className="skill-distribution-icon">
          <Award size={20} />
        </div>
      </div>

      {/* Skill Summary */}
      <div className="skill-distribution-summary">

        <div className="distribution-summary-card">
          <div className="summary-icon">
            <Users size={17} />
          </div>

          <div>
            <span>Total Skill Assessments</span>
            <h2>{distribution.total}</h2>
          </div>
        </div>

        <div className="distribution-summary-card">
          <div className="summary-icon independent-icon">
            <TrendingUp size={17} />
          </div>

          <div>
            <span>Independent Skill Coverage</span>
            <h2>{independentPercentage}%</h2>
          </div>
        </div>

      </div>

      {/* ILUO Skill Levels */}
      <div className="skill-distribution-list">
        {levels.map((item) => {
          const count = distribution.counts[item.key];
          const percentage = getPercentage(count);
          const config = ILUO[item.key];

          return (
            <div className="skill-level-item" key={item.key}>

              <div className="skill-level-top">
                <div className="skill-level-info">

                  <span
                    className="skill-level-badge"
                    style={{
                      color: config.color,
                      background: config.bg,
                    }}
                  >
                    {item.key}
                  </span>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>

                </div>

                <div className="skill-level-count">
                  <strong>{count}</strong>
                  <span>{percentage}%</span>
                </div>

              </div>

              {/* Skill Progress Bar */}
              <div className="skill-progress-track">
                <div
                  className="skill-progress-fill"
                  style={{
                    width: `${percentage}%`,
                    background: config.color,
                  }}
                />
              </div>

            </div>
          );
        })}
      </div>

      {/* Independent Skill Coverage */}
      <div className="skill-distribution-footer">
        <span>U + O Operator Skill Coverage</span>
        <strong>{independentPercentage}%</strong>
      </div>

    </div>
  );
};

export default SkillDistribution;
