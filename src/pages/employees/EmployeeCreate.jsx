
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus } from 'lucide-react';

import EmployeeForm from '../../components/employee/EmployeeForm';
import useMyStore from '../../hooks/useMyStore';

import './EmployeeCreate.css';

const EmployeeCreate = () => {
  const navigate = useNavigate();

  const {
    departments = [],
    addEmployee
  } = useMyStore();

  const [loading, setLoading] = useState(false);

  // CREATE PRODUCTION EMPLOYEE

  const handleSubmit = (employeeData) => {
    if (loading) return;

    setLoading(true);

    try {
      const result = addEmployee(employeeData);

      if (result === false) {
        alert('Employee could not be added. Please check the details.');
        return;
      }

      navigate('/employees');
    } catch (error) {
      console.error('Employee creation failed:', error);
      alert('Something went wrong while creating employee.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="employee-create-page">

      {/* PAGE HEADER */}

      <div className="employee-create-header">

        <div>
          <span className="employee-create-eyebrow">
            GARMENT WORKFORCE MANAGEMENT
          </span>

          <h1>
            <UserPlus size={25} />
            Add Production Employee
          </h1>

          <p>
            Register a new employee and assign them to a garment
            production department.
          </p>
        </div>

        <button
          type="button"
          className="employee-create-back"
          onClick={() => navigate('/employees')}
          disabled={loading}
        >
          <ArrowLeft size={17} />
          Back to Employees
        </button>

      </div>

      {/* FORM CONTENT */}

      <div className="employee-create-content">

        <div className="employee-create-info">
          <h3>Production Employee Information</h3>

          <p>
            Enter the employee's personal and work details.
            Select the appropriate production department and make
            sure all required information is correct before saving.
          </p>
        </div>

        <EmployeeForm
          departments={departments}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/employees')}
          loading={loading}
        />

      </div>

    </div>
  );
};

export default EmployeeCreate;
