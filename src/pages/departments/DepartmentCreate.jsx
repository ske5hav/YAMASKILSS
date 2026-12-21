
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import DepartmentForm from '../../components/department/DepartmentForm';
import useMyStore from '../../hooks/useMyStore';

import './DepartmentCreate.css';

const DepartmentCreate = () => {
  const navigate = useNavigate();

  const { addDepartment } = useMyStore();

  const [loading, setLoading] = useState(false);

  const handleSubmit = (departmentData) => {
    if (loading) return;

    setLoading(true);

    try {
      const result = addDepartment(departmentData);

      if (result === false) {
        alert('Department already exists or could not be added.');
        return;
      }

      navigate('/departments');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="department-create-page">

      {/* PAGE HEADER */}

      <div className="department-create-header">

        <div>
          <span className="department-create-eyebrow">
            GARMENT MANUFACTURING MANAGEMENT
          </span>

          <h1>Create Production Department</h1>

          <p>
            Add a new department to manage your garment manufacturing process.
          </p>
        </div>

        <button
          type="button"
          className="department-back-btn"
          onClick={() => navigate('/departments')}
          disabled={loading}
        >
          ← Back to Departments
        </button>

      </div>


      {/* FORM CONTENT */}

      <div className="department-create-content">

        <div className="department-create-info">

          <h3>Production Department Information</h3>

          <p>
            Enter the department name and assign its supervisor.
            Organize your production departments such as Fabric Store,
            Fabric Inspection, Cutting, Printing & Embroidery,
            Stitching, Finishing, Quality Control and Packing & Dispatch.
            You can manage department operations after creation.
          </p>

        </div>

        <DepartmentForm
          onSubmit={handleSubmit}
          onCancel={() => navigate('/departments')}
          loading={loading}
        />

      </div>

    </div>
  );
};

export default DepartmentCreate;
