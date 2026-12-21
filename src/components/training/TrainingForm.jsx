import React, { useEffect, useState } from 'react';

import {
  GraduationCap,
  X,
  CalendarDays,
} from 'lucide-react';

import FormField from '../common/FormField';
import './TrainingForm.css';

// Initial form data
const getInitialForm = (training) => {
  const status = training?.status || 'Pending';

  const rawProgress = Number(training?.progress ?? 0);

  return {
    employeeId: training?.employeeId || '',
    operationName: training?.operationName || '',
    trainerId: training?.trainerId || '',
    startDate: training?.startDate?.slice(0, 10) || '',
    endDate: training?.endDate?.slice(0, 10) || '',
    status,
    progress: status === 'Completed'
      ? 100
      : Math.min(100, Math.max(0, Number.isFinite(rawProgress) ? rawProgress : 0)),
  };
};

const TrainingForm = ({
  training = null,
  employees = [],
  operations = [],
  onSubmit,
  onCancel,
}) => {
  const [form, setForm] = useState(() => getInitialForm(training));
  const [errors, setErrors] = useState({});

  // Load selected training whenever edit record changes
  useEffect(() => {
    setForm(getInitialForm(training));
    setErrors({});
  }, [training]);

  // Selected production operator
  const selectedEmployee = employees.find(
    (employee) => String(employee.id) === String(form.employeeId)
  );

  // Department-specific operations
  const availableOperations = selectedEmployee
    ? operations.filter(
        (operation) => operation.dept === selectedEmployee.dept
      )
    : [];

  // Employee dropdown
  const employeeOptions = employees.map((employee) => ({
    value: employee.id,
    label: `${employee.name} (${employee.id})`,
  }));

  // Operation dropdown
  const operationOptions = availableOperations.map((operation) => ({
    value: operation.name,
    label: operation.name,
  }));

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const updatedForm = {
        ...prev,
        [name]: value,
      };

      // Completed status means 100% progress
      if (name === 'status' && value === 'Completed') {
        updatedForm.progress = 100;
      }

      // Keep progress between 0 and 100
      if (name === 'progress') {
        if (value === '') {
          updatedForm.progress = '';
        } else {
          const numericValue = Number(value);

          updatedForm.progress = Number.isFinite(numericValue)
            ? Math.min(100, Math.max(0, numericValue))
            : 0;
        }
      }

      // Reset operation when employee changes
      if (name === 'employeeId') {
        updatedForm.operationName = '';
      }

      return updatedForm;
    });

    setErrors((prev) => ({
      ...prev,
      [name]: '',
      ...(name === 'employeeId' ? { operationName: '' } : {}),
    }));
  };

  // Validate form
  const validate = () => {
    const newErrors = {};

    if (!form.employeeId) {
      newErrors.employeeId = 'Please select a production operator';
    }

    if (!form.operationName) {
      newErrors.operationName = 'Please select a production operation';
    }

    if (!form.trainerId) {
      newErrors.trainerId = 'Please select a training instructor';
    }

    if (!form.startDate) {
      newErrors.startDate = 'Training start date is required';
    }

    if (!form.endDate) {
      newErrors.endDate = 'Training end date is required';
    }

    if (
      form.startDate &&
      form.endDate &&
      form.endDate < form.startDate
    ) {
      newErrors.endDate = 'End date cannot be before start date';
    }

    const progress = Number(form.progress);

    if (
      form.progress === '' ||
      !Number.isFinite(progress) ||
      progress < 0 ||
      progress > 100
    ) {
      newErrors.progress = 'Progress must be between 0 and 100';
    }

    if (form.status === 'Completed' && progress !== 100) {
      newErrors.progress = 'Completed training must have 100% progress';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit create/update
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const employee = employees.find(
      (item) => String(item.id) === String(form.employeeId)
    );

    const trainer = employees.find(
      (item) => String(item.id) === String(form.trainerId)
    );

    const trainingData = {
      ...(training?.id ? { id: training.id } : {}),
      employeeId: form.employeeId,
      employeeName: employee?.name || '',
      operationName: form.operationName,
      trainerId: form.trainerId,
      trainerName: trainer?.name || '',
      startDate: form.startDate,
      endDate: form.endDate,
      status: form.status,
      progress: form.status === 'Completed'
        ? 100
        : Math.min(100, Math.max(0, Number(form.progress))),
    };

    onSubmit?.(trainingData);
  };

  return (
    <form className="training-form" onSubmit={handleSubmit}>

      {/* Header */}
      <div className="training-form-header">
        <div className="training-form-heading">
          <div className="training-form-icon">
            <GraduationCap size={21} />
          </div>

          <div>
            <h3>
              {training ? 'Edit Operator Training' : 'Create Operator Training'}
            </h3>

            <p>
              Schedule and manage garment production operator skill development.
            </p>
          </div>
        </div>

        {onCancel && (
          <button
            type="button"
            className="training-form-close"
            onClick={onCancel}
            aria-label="Close form"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Operator Information */}
      <div className="training-form-section">
        <h4>Operator Training Information</h4>

        <div className="training-form-grid">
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

          <FormField
            label="Select Training Instructor"
            name="trainerId"
            type="select"
            value={form.trainerId}
            onChange={handleChange}
            options={employeeOptions.filter(
              (option) => String(option.value) !== String(form.employeeId)
            )}
            placeholder="Choose training instructor"
            error={errors.trainerId}
            required
          />
        </div>
      </div>

      {/* Schedule */}
      <div className="training-form-section">
        <div className="training-form-section-heading">
          <CalendarDays size={17} />
          <h4>Training Schedule</h4>
        </div>

        <div className="training-form-grid">
          <FormField
            label="Training Start Date"
            name="startDate"
            type="date"
            value={form.startDate}
            onChange={handleChange}
            error={errors.startDate}
            required
          />

          <FormField
            label="Training End Date"
            name="endDate"
            type="date"
            value={form.endDate}
            onChange={handleChange}
            error={errors.endDate}
            required
          />
        </div>
      </div>

      {/* Progress and Status */}
      <div className="training-form-section">
        <h4>Training Progress & Status</h4>

        <div className="training-form-grid">
          <FormField
            label="Training Status"
            name="status"
            type="select"
            value={form.status}
            onChange={handleChange}
            options={[
              { value: 'Pending', label: 'Pending' },
              { value: 'In Progress', label: 'In Progress' },
              { value: 'Completed', label: 'Completed' },
            ]}
            required
          />

          <FormField
            label="Training Progress (%)"
            name="progress"
            type="number"
            value={form.progress}
            onChange={handleChange}
            placeholder="0 - 100"
            error={errors.progress}
            required
            min={0}
            max={100}
            disabled={form.status === 'Completed'}
          />
        </div>

        {form.status === 'Completed' && (
          <p className="training-form-progress-message">
            Training completed. Progress has automatically been set to 100%.
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="training-form-footer">
        <button
          type="button"
          className="training-form-cancel"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="training-form-submit"
        >
          {training ? 'Update Operator Training' : 'Create Operator Training'}
        </button>
      </div>

    </form>
  );
};

export default TrainingForm;