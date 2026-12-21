import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  GraduationCap,
  BookOpen
} from 'lucide-react';

import useMyStore from '../../hooks/useMyStore';
import TrainingForm from '../../components/training/TrainingForm';

import './TrainingCreate.css';

export default function TrainingFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    trainings = [],
    employees = [],
    operations = [],
    updateTraining
  } = useMyStore();

  const training = trainings.find(
    (item) => String(item.id) === String(id)
  );

  const handleSubmit = (trainingData) => {
    if (typeof updateTraining !== 'function') {
      alert('updateTraining function is not available.');
      return;
    }

    if (!training) {
      alert('Training record not found.');
      navigate('/training');
      return;
    }

    updateTraining(id, trainingData);
    navigate('/training');
  };

  if (!training) {
    return (
      <div className="training-create-page">
        <div className="training-create-empty">
          <GraduationCap size={32} />
          <h3>Training Record Not Found</h3>
          <p>Selected training record could not be found.</p>
          <button onClick={() => navigate('/training')}>
            Back to Training
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="training-create-page">

      <div className="training-create-header">
        <div>
          <span className="training-create-eyebrow">
            GARMENT WORKFORCE DEVELOPMENT
          </span>

          <h1>
            <GraduationCap size={27} />
            Edit Production Training
          </h1>

          <p>
            Update training information and operator progress.
          </p>
        </div>

        <button
          type="button"
          className="training-create-back"
          onClick={() => navigate('/training')}
        >
          <ArrowLeft size={17} />
          Back to Training
        </button>
      </div>

      <div className="training-create-info">
        <div className="training-create-info-icon">
          <BookOpen size={23} />
        </div>

        <div>
          <h3>Update Production Training</h3>
          <p>
            Edit employee, operation, instructor and training schedule.
          </p>
        </div>
      </div>

      <div className="training-create-form-section">
        <div className="training-create-form-heading">
          <h3>Production Training Information</h3>
          <p>Update the details below and save your changes.</p>
        </div>

        <TrainingForm
          training={training}
          employees={employees}
          operations={operations}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/training')}
        />
      </div>

    </div>
  );
}