
import { useEffect, useState } from 'react';
import FormField from '../common/FormField';
import './DepartmentForm.css';

const DepartmentForm = ({
  department = null,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [form, setForm] = useState({
    name: '',
    supervisor: '',
    headcount: '',
  });

  const [errors, setErrors] = useState({});

  // Edit mode mein existing department data load hoga
  useEffect(() => {
    if (department) {
      setForm({
        name: department.name || '',
        supervisor: department.supervisor || '',
        headcount: department.headcount ?? '',
      });
    } else {
      setForm({
        name: '',
        supervisor: '',
        headcount: '',
      });
    }

    setErrors({});
  }, [department]);

  // Input change handle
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

  // Form validation
  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = 'Production department name is required';
    }

    if (!form.supervisor.trim()) {
      newErrors.supervisor = 'Department supervisor name is required';
    }

    const employeeCount = Number(form.headcount);

    if (
      form.headcount === '' ||
      !Number.isInteger(employeeCount) ||
      employeeCount < 1
    ) {
      newErrors.headcount = 'Enter a valid operator count';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (loading || !validate()) return;

    const departmentData = {
      name: form.name.trim(),
      supervisor: form.supervisor.trim(),
      headcount: Number(form.headcount),
      ops: department?.ops || [],
    };

    onSubmit?.(departmentData);
  };

  return (
    <form className="department-form" onSubmit={handleSubmit}>

      <div className="department-form-header">
        <div>
          <h3>
            {department
              ? 'Edit Production Department'
              : 'Add Production Department'}
          </h3>

          <p>
            Enter garment manufacturing department details below.
          </p>
        </div>
      </div>

      <div className="department-form-fields">

        <FormField
          label="Production Department Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Cutting, Stitching, Finishing"
          error={errors.name}
          required
        />

        <FormField
          label="Department Supervisor"
          name="supervisor"
          value={form.supervisor}
          onChange={handleChange}
          placeholder="Enter supervisor name"
          error={errors.supervisor}
          required
        />

        <FormField
          label="Total Garment Operators"
          name="headcount"
          type="number"
          value={form.headcount}
          onChange={handleChange}
          placeholder="Enter operator count"
          error={errors.headcount}
          required
          min="1"
          step="1"
        />

      </div>

      <div className="department-form-actions">

        <button
          type="button"
          className="department-cancel-btn"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="department-submit-btn"
          disabled={loading}
        >
          {loading
            ? 'Please wait...'
            : department
              ? 'Update Department'
              : 'Create Department'}
        </button>

      </div>

    </form>
  );
};

export default DepartmentForm;
