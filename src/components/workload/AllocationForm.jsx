
import React, { useEffect, useState } from 'react';
import {
  UserRound,
  Settings,
  Users,
  X,
  ClipboardCheck,
} from 'lucide-react';

import FormField from '../common/FormField';
import './AllocationForm.css';

const AllocationForm = ({
  employees = [],
  operations = [],
  allocation = {},
  employee = null,
  onSubmit,
  onCancel,
}) => {

  const [form, setForm] = useState({
    employeeId: '',
    operationName: '',
  });

  const [errors, setErrors] = useState({});

  // Load production operator when editing an allocation
  useEffect(() => {
    if (employee) {
      setForm({
        employeeId: employee.id,
        operationName: allocation[employee.id] || '',
      });
    } else {
      setForm({
        employeeId: '',
        operationName: '',
      });
    }

    setErrors({});
  }, [employee, allocation]);

  // Selected production operator
  const selectedEmployee = employees.find(
    (item) => item.id === form.employeeId
  );

  // Show only operations from selected operator's department
  const availableOperations = selectedEmployee
    ? operations.filter(
        (operation) => operation.dept === selectedEmployee.dept
      )
    : [];

  // Production operator dropdown
  const employeeOptions = employees.map((item) => ({
    value: item.id,
    label: `${item.name} (${item.id})`,
  }));

  // Garment production operation dropdown
  const operationOptions = availableOperations.map((operation) => ({
    value: operation.name,
    label: `${operation.name} - ${operation.machine}`,
  }));

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'employeeId' ? { operationName: '' } : {}),
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: '',
      ...(name === 'employeeId' ? { operationName: '' } : {}),
    }));
  };

  // Validate production allocation
  const validate = () => {
    const newErrors = {};

    if (!form.employeeId) {
      newErrors.employeeId = 'Please select a production operator';
    }

    if (!form.operationName) {
      newErrors.operationName = 'Please select a production operation';
    }

    const operationExists = operations.some(
      (operation) =>
        operation.name === form.operationName &&
        operation.dept === selectedEmployee?.dept
    );

    if (form.operationName && !operationExists) {
      newErrors.operationName = 'Invalid production operation selection';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit production allocation
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit?.({
      employeeId: form.employeeId,
      operationName: form.operationName,
    });
  };

  // Current production operation allocation
  const currentOperation = selectedEmployee
    ? allocation[selectedEmployee.id]
    : null;

  return (
    <form className="allocation-form" onSubmit={handleSubmit}>

      {/* Header */}
      <div className="allocation-form-header">

        <div className="allocation-form-heading">
          <div className="allocation-form-icon">
            <ClipboardCheck size={21} />
          </div>

          <div>
            <h3>
              {employee ? 'Update Operator Allocation' : 'Assign Production Operator'}
            </h3>

            <p>
              Allocate a production operator to a garment manufacturing operation.
            </p>
          </div>
        </div>

        {onCancel && (
          <button
            type="button"
            className="allocation-form-close"
            onClick={onCancel}
            aria-label="Close form"
          >
            <X size={18} />
          </button>
        )}

      </div>

      {/* Production Operator Section */}
      <div className="allocation-form-section">

        <h4>
          <UserRound size={16} />
          Production Operator Information
        </h4>

        <FormField
          label="Select Production Operator"
          name="employeeId"
          type="select"
          value={form.employeeId}
          onChange={handleChange}
          options={employeeOptions}
          placeholder="Choose production operator"
          error={errors.employeeId}
          disabled={!!employee}
          required
        />

        {selectedEmployee && (
          <div className="allocation-employee-info">

            <div>
              <span>Operator Name</span>
              <strong>{selectedEmployee.name}</strong>
            </div>

            <div>
              <span>Production Department</span>
              <strong>{selectedEmployee.dept}</strong>
            </div>

            <div>
              <span>Designation</span>
              <strong>{selectedEmployee.designation}</strong>
            </div>

            <div>
              <span>Production Shift</span>
              <strong>{selectedEmployee.shift}</strong>
            </div>

          </div>
        )}

      </div>

      {/* Production Operation Section */}
      <div className="allocation-form-section">

        <h4>
          <Settings size={16} />
          Production Operation Assignment
        </h4>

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
              : 'Select production operator first'
          }
          disabled={!selectedEmployee}
          error={errors.operationName}
          required
        />

        {selectedEmployee && (
          <div className="allocation-current-info">

            <Users size={16} />

            <span>
              Current operation allocation:{' '}
              <strong>
                {currentOperation || 'Not Assigned'}
              </strong>
            </span>

          </div>
        )}

      </div>

      {/* Footer */}
      <div className="allocation-form-footer">

        <button
          type="button"
          className="allocation-form-cancel"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="allocation-form-submit"
        >
          {employee ? 'Update Allocation' : 'Assign Production Operator'}
        </button>

      </div>

    </form>
  );
};

export default AllocationForm;
