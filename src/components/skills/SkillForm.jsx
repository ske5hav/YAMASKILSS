
import React, { useEffect, useState } from 'react';
import { Award, X } from 'lucide-react';

import FormField from '../common/FormField';
import { LEVEL_SCORE } from '../../constants/iluo';
import { scoreKey, levelOf } from '../../utils/skills';

import './SkillForm.css';

const SkillForm = ({
  employees = [],
  operations = [],
  scores = {},
  selectedAssessment = null,
  onSubmit,
  onCancel,
}) => {
  const [form, setForm] = useState({
    employeeId: '',
    operationName: '',
    score: 20,
  });

  const [errors, setErrors] = useState({});

  // Load existing garment production skill assessment
  useEffect(() => {
    if (selectedAssessment) {
      setForm({
        employeeId: selectedAssessment.employeeId || '',
        operationName: selectedAssessment.operationName || '',
        score: Number(selectedAssessment.score ?? 20),
      });
    } else {
      setForm({
        employeeId: '',
        operationName: '',
        score: 20,
      });
    }

    setErrors({});
  }, [selectedAssessment]);

  // Selected production operator
  const selectedEmployee = employees.find(
    (employee) => employee.id === form.employeeId
  );

  // Get production operations from selected operator's department
  const availableOperations = selectedEmployee
    ? operations.filter(
        (operation) => operation.dept === selectedEmployee.dept
      )
    : [];

  // Calculate current ILUO level
  const currentLevel = levelOf(Number(form.score));

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === 'score' ? Number(value) : value,
      ...(name === 'employeeId' ? { operationName: '' } : {}),
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: '',
      ...(name === 'employeeId' ? { operationName: '' } : {}),
    }));
  };

  // Validate garment production skill assessment
  const validate = () => {
    const newErrors = {};

    if (!form.employeeId) {
      newErrors.employeeId = 'Please select a production operator';
    }

    if (!form.operationName) {
      newErrors.operationName = 'Please select a production operation';
    }

    if (
      !Number.isFinite(Number(form.score)) ||
      Number(form.score) < 0 ||
      Number(form.score) > 100
    ) {
      newErrors.score = 'Assessment score must be between 0 and 100';
    }

    const key = scoreKey(form.employeeId, form.operationName);

    if (
      !selectedAssessment &&
      form.employeeId &&
      form.operationName &&
      scores[key] !== undefined
    ) {
      newErrors.operationName =
        'Skill assessment already exists. Edit the existing assessment instead.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit production operator skill assessment
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit?.({
      employeeId: form.employeeId,
      operationName: form.operationName,
      score: Number(form.score),
      level: levelOf(Number(form.score)),
    });
  };

  // Production operator dropdown options
  const employeeOptions = employees.map((employee) => ({
    value: employee.id,
    label: `${employee.name} (${employee.id})`,
  }));

  // Department-specific production operation options
  const operationOptions = availableOperations.map((operation) => ({
    value: operation.name,
    label: operation.name,
  }));

  return (
    <form className="skill-form" onSubmit={handleSubmit}>

      {/* Form Header */}
      <div className="skill-form-header">
        <div className="skill-form-heading">
          <div className="skill-form-icon">
            <Award size={20} />
          </div>

          <div>
            <h3>
              {selectedAssessment
                ? 'Update Operator Skill Assessment'
                : 'New Operator Skill Assessment'}
            </h3>
            <p>
              Evaluate garment production operator skills using ILUO levels.
            </p>
          </div>
        </div>

        {onCancel && (
          <button
            type="button"
            className="skill-form-close"
            onClick={onCancel}
            aria-label="Close form"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Production Operator and Operation Fields */}
      <div className="skill-form-grid">

        <FormField
          label="Select Production Operator"
          name="employeeId"
          type="select"
          value={form.employeeId}
          onChange={handleChange}
          options={employeeOptions}
          placeholder="Choose production operator"
          error={errors.employeeId}
          required
        />

        <FormField
          label="Select Garment Production Operation"
          name="operationName"
          type="select"
          value={form.operationName}
          onChange={handleChange}
          options={operationOptions}
          placeholder={
            selectedEmployee
              ? 'Choose production operation'
              : 'Select operator first'
          }
          disabled={!selectedEmployee}
          error={errors.operationName}
          required
        />

      </div>

      {/* Practical Skill Assessment Score */}
      <div className="skill-score-section">

        <div className="skill-score-heading">
          <label htmlFor="skill-score">
            Practical Skill Assessment Score
          </label>

          <span className="skill-score-value">
            {form.score}/100
          </span>
        </div>

        <input
          id="skill-score"
          className="skill-score-slider"
          type="range"
          name="score"
          min="0"
          max="100"
          step="1"
          value={form.score}
          onChange={handleChange}
        />

        {errors.score && (
          <span className="skill-form-error">
            {errors.score}
          </span>
        )}

        <div className="skill-score-range">
          <span>0 - Beginner</span>
          <span>100 - Expert</span>
        </div>

      </div>

      {/* Automatic ILUO Skill Level Preview */}
      <div className="skill-level-preview">

        <div>
          <span className="skill-preview-label">
            Calculated Operator Skill Level
          </span>

          <h4>
            {currentLevel} - {
              currentLevel === 'I' ? 'Instructor Required' :
              currentLevel === 'L' ? 'Learning' :
              currentLevel === 'U' ? 'Independent Operator' :
              'Trainer / Expert'
            }
          </h4>
        </div>

        <span className={`skill-preview-badge level-${currentLevel.toLowerCase()}`}>
          {currentLevel}
        </span>

      </div>

      {/* Form Actions */}
      <div className="skill-form-footer">

        <button
          type="button"
          className="skill-form-cancel"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="skill-form-submit"
        >
          {selectedAssessment
            ? 'Update Skill Assessment'
            : 'Save Skill Assessment'}
        </button>

      </div>

    </form>
  );
};

export default SkillForm;
