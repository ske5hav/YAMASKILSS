
import { useEffect, useState } from 'react';
import { UserRound, X } from 'lucide-react';

import FormField from '../common/FormField';
import { DEPARTMENT_NAMES } from '../../constants/departments';
import './EmployeeForm.css';

const INITIAL_FORM = {
  name: '',
  dept: '',
  shift: 'A',
  exp: '',
  doj: '',
  designation: 'Trainee Operator',
};

const EmployeeForm = ({
  employee = null,
  departments = DEPARTMENT_NAMES,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  // Load existing employee data in edit mode
  useEffect(() => {
    if (employee) {
      setForm({
        name: employee.name || '',
        dept: employee.dept || '',
        shift: employee.shift || 'A',
        exp: employee.exp ?? '',
        doj: employee.doj || '',
        designation: employee.designation || 'Trainee Operator',
      });
    } else {
      setForm({ ...INITIAL_FORM });
    }

    setErrors({});
  }, [employee]);

  // Handle form input changes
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

  // Validate employee information
  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = 'Employee name is required';
    }

    if (!form.dept) {
      newErrors.dept = 'Please select a production department';
    }

    const experience = Number(form.exp);

    if (
      form.exp === '' ||
      !Number.isFinite(experience) ||
      experience < 0
    ) {
      newErrors.exp = 'Enter valid experience (0 or more)';
    }

    if (!form.doj) {
      newErrors.doj = 'Date of joining is required';
    } else {
      const today = new Date();

      const todayString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0'),
      ].join('-');

      const joiningDate = new Date(`${form.doj}T00:00:00`);

      if (Number.isNaN(joiningDate.getTime())) {
        newErrors.doj = 'Enter a valid joining date';
      } else if (form.doj > todayString) {
        newErrors.doj = 'Joining date cannot be in the future';
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit employee information
  const handleSubmit = (e) => {
    e.preventDefault();

    if (loading) return;

    if (!validate()) return;

    const employeeData = {
      name: form.name.trim(),
      dept: form.dept,
      shift: form.shift,
      exp: Number(form.exp),
      doj: form.doj,
      designation: form.designation,
    };

    onSubmit?.(employeeData);
  };

  // Convert production departments into select options
  const departmentOptions = Array.isArray(departments)
    ? departments
        .map((dept) => {
          const name = typeof dept === 'string' ? dept : dept?.name;

          if (!name) return null;

          return {
            value: name,
            label: name,
          };
        })
        .filter(Boolean)
    : [];

  return (
    <form
      className="employee-form"
      onSubmit={handleSubmit}
      noValidate
    >

      {/* EMPLOYEE FORM HEADER */}
      <div className="employee-form-header">

        <div className="employee-form-heading">

          <div className="employee-form-icon">
            <UserRound size={20} />
          </div>

          <div>
            <h3>
              {employee ? 'Edit Employee' : 'Add New Employee'}
            </h3>

            <p>
              Enter employee information and garment production job details.
            </p>
          </div>

        </div>

        {onCancel && (
          <button
            type="button"
            className="employee-form-close"
            onClick={onCancel}
            aria-label="Close form"
            disabled={loading}
          >
            <X size={18} />
          </button>
        )}

      </div>

      {/* EMPLOYEE FORM FIELDS */}
      <fieldset
        className="employee-form-fields"
        disabled={loading}
      >

        <div className="employee-form-grid">

          <FormField
            label="Employee Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter employee full name"
            error={errors.name}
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
            error={
              errors.dept ||
              (departmentOptions.length === 0
                ? 'No production departments available. Create a department first.'
                : '')
            }
            required
          />

          <FormField
            label="Production Shift"
            name="shift"
            type="select"
            value={form.shift}
            onChange={handleChange}
            options={['A', 'B', 'C']}
            required
          />

          <FormField
            label="Experience (Years)"
            name="exp"
            type="number"
            value={form.exp}
            onChange={handleChange}
            placeholder="e.g. 2"
            error={errors.exp}
            min="0"
            step="any"
            required
          />

          <FormField
            label="Date of Joining"
            name="doj"
            type="date"
            value={form.doj}
            onChange={handleChange}
            error={errors.doj}
            required
          />

          <FormField
            label="Employee Designation"
            name="designation"
            type="select"
            value={form.designation}
            onChange={handleChange}
            options={[
              'Trainee Operator',
              'Operator',
              'Senior Operator',
            ]}
            required
          />

        </div>

      </fieldset>

      {/* EMPLOYEE FORM FOOTER */}
      <div className="employee-form-footer">

        <button
          type="button"
          className="employee-form-cancel"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="employee-form-submit"
          disabled={loading}
        >
          {loading
            ? 'Saving...'
            : employee
              ? 'Update Employee'
              : 'Create Employee'}
        </button>

      </div>

    </form>
  );
};

export default EmployeeForm;
