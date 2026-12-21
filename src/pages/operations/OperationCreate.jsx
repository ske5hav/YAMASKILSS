
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings } from 'lucide-react';

import OperationForm from '../../components/operation/OperationForm';
import useMyStore from '../../hooks/useMyStore';

import './OperationCreate.css';

const OperationCreate = () => {
  const navigate = useNavigate();

  const {
    departments = [],
    addOperation
  } = useMyStore();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (operationData) => {
    if (loading) return;

    try {
      setLoading(true);

      const result = await addOperation(operationData);

      if (result === false) {
        alert('Operation could not be added. Please check the details.');
        return;
      }

      navigate('/operations');
    } catch (error) {
      console.error('Add operation error:', error);
      alert('Something went wrong while creating the operation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="operation-create-page">

      {/* Header */}
      <div className="operation-create-header">
        <div>
          <span className="operation-create-eyebrow">
            PRODUCTION MANAGEMENT
          </span>

          <h1>
            <Settings size={25} />
            Create Operation
          </h1>

          <p>
            Add a new production operation and define its manpower requirements.
          </p>
        </div>

        <button
          type="button"
          className="operation-create-back"
          onClick={() => navigate('/operations')}
          disabled={loading}
        >
          <ArrowLeft size={17} />
          Back to Operations
        </button>
      </div>

      {/* Form */}
      <div className="operation-create-content">

        <div className="operation-create-info">
          <h3>Operation Information</h3>

          <p>
            Enter the operation name, assign its department, specify the
            machine and define the required manpower.
          </p>
        </div>

        <OperationForm
          departments={departments}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/operations')}
          loading={loading}
        />

      </div>

    </div>
  );
};

export default OperationCreate;
