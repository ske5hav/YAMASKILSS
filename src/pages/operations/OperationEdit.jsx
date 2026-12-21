

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Settings } from 'lucide-react';

import OperationForm from '../../components/operation/OperationForm';
import useMyStore from '../../hooks/useMyStore';

import './OperationEdit.css';

const OperationEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    operations = [],
    departments = [],
    updateOperation
  } = useMyStore();

  const [loading, setLoading] = useState(false);

  // URL ID aur Store ID ko string mein compare kar rahe hain.
  const operation = operations.find(
    (item) => String(item.id) === String(id)
  );

  const handleSubmit = async (updatedData) => {
    if (loading || !operation) return;

    try {
      setLoading(true);

      // Existing Store function signature preserve kiya hai.
      const result = await updateOperation(
        operation.id,
        updatedData
      );

      if (result === false) {
        alert(
          'Production operation could not be updated. Check for duplicate operation names.'
        );
        return;
      }

      navigate('/operations');
    } catch (error) {
      console.error('Update production operation error:', error);
      alert('Something went wrong while updating the production operation.');
    } finally {
      setLoading(false);
    }
  };

  if (!operation) {
    return (
      <div className="operation-edit-not-found">
        <h2>Production Operation Not Found</h2>

        <p>
          The production operation you are trying to edit does not exist.
        </p>

        <button
          type="button"
          onClick={() => navigate('/operations')}
        >
          Back to Operations
        </button>
      </div>
    );
  }

  return (
    <div className="operation-edit-page">

      {/* Garment Production Operation Header */}
      <div className="operation-edit-header">
        <div>
          <span className="operation-edit-eyebrow">
            GARMENT PRODUCTION MANAGEMENT
          </span>

          <h1>
            <Settings size={25} />
            Edit Production Operation
          </h1>

          <p>
            Update the garment production operation, department,
            machine details and manpower requirements.
          </p>
        </div>

        <button
          type="button"
          className="operation-edit-back"
          onClick={() => navigate('/operations')}
          disabled={loading}
        >
          <ArrowLeft size={17} />
          Back to Operations
        </button>
      </div>

      {/* Production Operation Edit Form */}
      <div className="operation-edit-content">

        <div className="operation-edit-info">
          <div>
            <h3>{operation.name}</h3>
            <p>Operation ID: {operation.id}</p>
          </div>

          <span className="operation-edit-status">
            Editing Production Operation
          </span>
        </div>

        <OperationForm
          operation={operation}
          departments={departments}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/operations')}
          loading={loading}
        />

      </div>

    </div>
  );
};

export default OperationEdit;