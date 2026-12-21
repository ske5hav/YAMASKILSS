
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, UserRoundPen } from 'lucide-react';

import EmployeeForm from '../../components/employee/EmployeeForm';
import useMyStore from '../../hooks/useMyStore';

import './EmployeeEdit.css';

const EmployeeEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    employees = [],
    departments = [],
    updateEmployee
  } = useMyStore();

  const [loading, setLoading] = useState(false);

  // FIND PRODUCTION EMPLOYEE USING URL ID

  const employee = employees.find(
    (item) => String(item.id) === String(id)
  );


  // UPDATE PRODUCTION EMPLOYEE

  const handleSubmit = (employeeData) => {
    if (!employee || loading) return;

    setLoading(true);

    try {
      const result = updateEmployee(employee.id, employeeData);

      if (result === false) {
        alert('Employee could not be updated. Please check the details.');
        return;
      }

      navigate('/employees');
    } catch (error) {
      console.error('Employee update failed:', error);
      alert('Something went wrong while updating employee.');
    } finally {
      setLoading(false);
    }
  };


  // EMPLOYEE NOT FOUND

  if (!employee) {
    return (
      <div className="employee-edit-not-found">
        <h2>Production Employee Not Found</h2>

        <p>
          The production employee you are trying to edit does not exist
          or may have been removed.
        </p>

        <button
          type="button"
          onClick={() => navigate('/employees')}
        >
          Back to Employees
        </button>
      </div>
    );
  }


  // EDIT EMPLOYEE UI

  return (
    <div className="employee-edit-page">

      {/* PAGE HEADER */}

      <div className="employee-edit-header">
        <div>
          <span className="employee-edit-eyebrow">
            GARMENT WORKFORCE MANAGEMENT
          </span>

          <h1>
            <UserRoundPen size={25} />
            Edit Production Employee
          </h1>

          <p>
            Update production employee information and department assignment.
          </p>
        </div>

        <button
          type="button"
          className="employee-edit-back"
          onClick={() => navigate('/employees')}
          disabled={loading}
        >
          <ArrowLeft size={17} />
          Back to Employees
        </button>
      </div>


      {/* EMPLOYEE INFORMATION */}

      <div className="employee-edit-content">

        <div className="employee-edit-info">
          <div>
            <h3>{employee.name}</h3>

            <p>
              Employee ID: {employee.id}
            </p>
          </div>

          <span className="employee-edit-status">
            Editing Employee Profile
          </span>
        </div>


        {/* REUSABLE EMPLOYEE FORM */}

        <EmployeeForm
          employee={employee}
          departments={departments}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/employees')}
          loading={loading}
        />

      </div>

    </div>
  );
};

export default EmployeeEdit;
