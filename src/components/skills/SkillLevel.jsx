
import React from 'react';
import { ILUO } from '../../constants/iluo';
import { levelOf } from '../../utils/skills';

import './SkillLevel.css';

const SkillLevel = ({
  level,
  score,
  showLabel = true,
  showScore = false,
  size = 'normal',
}) => {

  // Automatically calculate garment operator skill level from assessment score
  const currentLevel = score !== undefined && score !== null
    ? levelOf(Number(score))
    : level;

  // Get ILUO configuration
  const config = ILUO[currentLevel];

  // Show fallback when operator skill is not assessed
  if (!config) {
    return (
      <span className={`skill-level-badge skill-level-${size} unknown`}>
        Not Assessed
      </span>
    );
  }

  return (
    <span
      className={`skill-level-badge skill-level-${size}`}
      style={{
        color: config.color,
        backgroundColor: config.bg,
      }}
      title={`${currentLevel} - ${config.label}`}
    >
      {/* ILUO Skill Level */}
      <strong className="skill-level-letter">
        {currentLevel}
      </strong>

      {/* Skill Level Description */}
      {showLabel && (
        <span className="skill-level-label">
          {config.label}
        </span>
      )}

      {/* Operator Assessment Score */}
      {showScore && score !== undefined && (
        <span className="skill-level-score">
          {score}/100
        </span>
      )}
    </span>
  );
};

export default SkillLevel;
