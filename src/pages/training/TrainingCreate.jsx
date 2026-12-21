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

const TrainingFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    trainings = [],
    employees = [],
    operations = [],
    addTraining,
    updateTraining
  } = useMyStore();

  // Check whether this is Create or Edit page
  const isEditMode = Boolean(id);

  // Find training only in Edit mode
  const training = isEditMode
    ? trainings.find(
        (item) => String(item.id) === String(id)
      )
    : null;

  // Handle form submission
  const handleSubmit = (trainingData) => {

    // CREATE NEW TRAINING
    if (!isEditMode) {
      if (typeof addTraining !== 'function') {
        alert('addTraining function is not available in MyStore.');
        return;
      }

      addTraining(trainingData);

      alert('Production training created successfully!');
      navigate('/training');
      return;
    }

    // UPDATE EXISTING TRAINING
    if (typeof updateTraining !== 'function') {
      alert('updateTraining function is not available in MyStore.');
      return;
    }

    if (!training) {
      alert('Training record not found.');
      navigate('/training');
      return;
    }

    updateTraining(id, trainingData);

    alert('Production training updated successfully!');
    navigate('/training');
  };

  // Show error only when Edit ID is invalid
  if (isEditMode && !training) {
    return (
      <div className="training-create-page">
        <div className="training-create-empty">
          <GraduationCap size={36} />

          <h3>Training Record Not Found</h3>

          <p>
            The selected training record does not exist.
            It may have been deleted or the ID may be incorrect.
          </p>

          <button
            type="button"
            onClick={() => navigate('/training')}
          >
            Back to Training
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="training-create-page">

      {/* Header */}
      <div className="training-create-header">
        <div>
          <span className="training-create-eyebrow">
            GARMENT WORKFORCE DEVELOPMENT
          </span>

          <h1>
            <GraduationCap size={27} />

            {isEditMode
              ? 'Edit Production Training'
              : 'Create Production Training'}
          </h1>

          <p>
            {isEditMode
              ? 'Update employee training details, schedule and skill development progress.'
              : 'Create a new employee training program for garment production operations.'}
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

      {/* Information */}
      <div className="training-create-info">
        <div className="training-create-info-icon">
          <BookOpen size={23} />
        </div>

        <div>
          <h3>
            {isEditMode
              ? 'Update Garment Production Training'
              : 'New Garment Production Training'}
          </h3>

          <p>
            Select the production operator, manufacturing operation,
            instructor and training schedule.
          </p>
        </div>
      </div>

      {/* Training Form */}
      <div className="training-create-form-section">

        <div className="training-create-form-heading">
          <h3>Production Training Information</h3>

          <p>
            {isEditMode
              ? 'Update the required information below and save your changes.'
              : 'Enter the required information below to create a new training record.'}
          </p>
        </div>

        <TrainingForm
          key={training?.id || 'new-training'}
          training={training}
          employees={employees}
          operations={operations}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/training')}
        />

      </div>

    </div>
  );
};

export default TrainingFormPage;