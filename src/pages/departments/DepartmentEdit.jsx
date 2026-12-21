
import { useNavigate, useParams } from 'react-router-dom';

import DepartmentForm from '../../components/department/DepartmentForm';
import useMyStore from '../../hooks/useMyStore';

import './DepartmentEdit.css';

const DepartmentEdit = () => {
  const navigate = useNavigate();
  const { departmentName } = useParams();

  const {
    departments = [],
    updateDepartment
  } = useMyStore();

  // FIND PRODUCTION DEPARTMENT

  const department = departments.find(
    (item) => item.name === (departmentName || '')
  );


  // UPDATE DEPARTMENT

  const handleSubmit = (updatedData) => {
    if (!department) return;

    const result = updateDepartment(
      department.name,
      updatedData
    );

    if (result === false) {
      alert(
        'Department could not be updated. Name may already exist.'
      );
      return;
    }

    navigate('/departments');
  };


  // DEPARTMENT NOT FOUND

  if (!department) {
    return (
      <div className="department-edit-not-found">

        <h2>Production Department Not Found</h2>

        <p>
          The production department you are trying to edit
          does not exist or may have been removed.
        </p>

        <button
          type="button"
          onClick={() => navigate('/departments')}
        >
          Back to Departments
        </button>

      </div>
    );
  }


  // EDIT DEPARTMENT UI

  return (
    <div className="department-edit-page">

      {/* PAGE HEADER */}

      <div className="department-edit-header">

        <div>
          <span className="department-edit-eyebrow">
            GARMENT MANUFACTURING MANAGEMENT
          </span>

          <h1>Edit Production Department</h1>

          <p>
            Update production department information and supervisor details.
          </p>
        </div>

        <button
          type="button"
          className="department-edit-back"
          onClick={() => navigate('/departments')}
        >
          ← Back to Departments
        </button>

      </div>


      {/* EDIT FORM */}

      <div className="department-edit-content">

        <div className="department-edit-info">

          <h3>Editing: {department.name}</h3>

          <p>
            Update the department name, supervisor and other
            department details to keep your garment manufacturing
            workforce information accurate.
          </p>

        </div>

        <DepartmentForm
          department={department}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/departments')}
        />

      </div>

    </div>
  );
};

export default DepartmentEdit;
