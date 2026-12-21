
import { useEffect, useState } from 'react';
import {
  Settings,
  X,
} from 'lucide-react';

import FormField from '../common/FormField';
import './OperationForm.css';

const INITIAL_FORM = {
  name: '',
  machine: '',
  dept: '',
  required: '',
};

const OperationForm = ({
  operation = null,
  departments = [],
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  // Load existing garment operation data in edit mode
  useEffect(() => {
    if (operation) {
      setForm({
        name: operation.name || '',
        machine: operation.machine || '',
        dept: operation.dept || '',
        required: operation.required ?? '',
      });
    } else {
      setForm({ ...INITIAL_FORM });
    }

    setErrors({});
  }, [operation]);

  // Handle operation form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));
  };

  // Validate garment production operation details
  const validate = () => {
    const newErrors = {};

    const operationName = String(form.name || '').trim();
    const machineName = String(form.machine || '').trim();
    const departmentName = String(form.dept || '').trim();
    const requiredValue = Number(form.required);

    if (!operationName) {
      newErrors.name = 'Operation name is required';
    }

    if (!machineName) {
      newErrors.machine = 'Machine name is required';
    }

    if (!departmentName) {
      newErrors.dept = 'Please select a production department';
    }

    if (
      form.required === '' ||
      !Number.isFinite(requiredValue) ||
      !Number.isInteger(requiredValue) ||
      requiredValue < 0
    ) {
      newErrors.required =
        'Enter a valid whole manpower requirement';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit garment production operation data
  const handleSubmit = (e) => {
    e.preventDefault();

    if (loading || typeof onSubmit !== 'function') return;

    if (!validate()) return;

    const operationData = {
      name: String(form.name).trim(),
      machine: String(form.machine).trim(),
      dept: String(form.dept).trim(),
      required: Number(form.required),
    };

    onSubmit(operationData);
  };

  // Convert production departments into dropdown options
  const departmentOptions = (
    Array.isArray(departments) ? departments : []
  )
    .map((dept) => {
      const name = typeof dept === 'string'
        ? dept.trim()
        : String(dept?.name || '').trim();

      if (!name) return null;

      return {
        value: name,
        label: name,
      };
    })
    .filter(Boolean);

  return (
    <form
      className="operation-form"
      onSubmit={handleSubmit}
      noValidate
    >

      {/* GARMENT OPERATION FORM HEADER */}
      <div className="operation-form-header">

        <div className="operation-form-heading">

          <div className="operation-form-icon">
            <Settings size={20} />
          </div>

          <div>
            <h3>
              {operation
                ? 'Edit Production Operation'
                : 'Add New Production Operation'}
            </h3>

            <p>
              Enter garment production operation, machine and manpower details.
            </p>
          </div>

        </div>

        {onCancel && (
          <button
            type="button"
            className="operation-form-close"
            onClick={onCancel}
            aria-label="Close form"
            disabled={loading}
          >
            <X size={18} />
          </button>
        )}

      </div>

      {/* GARMENT OPERATION FORM FIELDS */}
      <fieldset
        className="operation-form-fieldset"
        disabled={loading}
      >
        <div className="operation-form-grid">

          <FormField
            label="Production Operation Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Fabric Cutting, Sleeve Stitching"
            error={errors.name}
            required
          />

          <FormField
            label="Machine Name"
            name="machine"
            value={form.machine}
            onChange={handleChange}
            placeholder="e.g. Single Needle, Overlock Machine"
            error={errors.machine}
            required
          />

          <FormField
            label="Production Department"
            name="dept"
            type="select"
            value={form.dept}
            onChange={handleChange}
            options={departmentOptions}
            placeholder="Select production department"
            error={errors.dept}
            required
          />

          <FormField
            label="Required Manpower"
            name="required"
            type="number"
            value={form.required}
            onChange={handleChange}
            placeholder="e.g. 15"
            min="0"
            step="1"
            error={errors.required}
            required
          />

        </div>
      </fieldset>

      {/* FORM FOOTER */}
      <div className="operation-form-footer">

        {onCancel && (
          <button
            type="button"
            className="operation-form-cancel"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          className="operation-form-submit"
          disabled={loading}
        >
          {loading
            ? 'Saving...'
            : operation
              ? 'Update Operation'
              : 'Create Operation'}
        </button>

      </div>

    </form>
  );
};

export default OperationForm;
