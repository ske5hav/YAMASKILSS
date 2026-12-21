
import React from 'react';
import {
  BookOpen,
  User,
  CalendarDays,
  Clock,
  Pencil,
  Trash2,
  Eye,
  GraduationCap,
} from 'lucide-react';

import './TrainingCard.css';

const TrainingCard = ({
  training,
  onView,
  onEdit,
  onDelete,
}) => {
  if (!training) return null;

  const {
    id,
    employeeName,
    employeeId,
    operationName,
    trainerName,
    trainerId,
    startDate,
    endDate,
    status = 'Pending',
    progress = 0,
  } = training;

  // Safe status formatting
  const normalizedStatus = String(status || 'Pending')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-');

  const getStatusClass = () => {
    if (normalizedStatus === 'completed') return 'completed';
    if (normalizedStatus === 'in-progress') return 'in-progress';
    return 'pending';
  };

  // Progress between 0 and 100
  const validProgress = Math.min(
    100,
    Math.max(0, Number(progress) || 0)
  );

  // Date formatting
  const formatDate = (date) => {
    if (!date) return 'Not scheduled';

    const dateValue = String(date).slice(0, 10);
    const parsedDate = new Date(`${dateValue}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
      return dateValue;
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="training-card">

      {/* Header */}
      <div className="training-card-header">
        <div className="training-card-icon">
          <BookOpen size={20} />
        </div>

        <div className="training-card-id">
          <span>Training ID</span>
          <strong>{id || 'Not Assigned'}</strong>
        </div>

        <span className={`training-status ${getStatusClass()}`}>
          {status || 'Pending'}
        </span>
      </div>

      {/* Training Details */}
      <div className="training-card-title">
        <h3>{operationName || 'Untitled Training'}</h3>
        <p>Garment Production Operator Skill Development</p>
      </div>

      {/* Operator */}
      <div className="training-info-row">
        <div className="training-info-icon">
          <User size={16} />
        </div>

        <div>
          <span>Production Operator</span>
          <strong>
            {employeeName || employeeId || 'Not Assigned'}
          </strong>
        </div>
      </div>

      {/* Instructor */}
      <div className="training-info-row">
        <div className="training-info-icon trainer-icon">
          <GraduationCap size={17} />
        </div>

        <div>
          <span>Training Instructor</span>
          <strong>
            {trainerName || trainerId || 'Not Assigned'}
          </strong>
        </div>
      </div>

      {/* Schedule */}
      <div className="training-date-section">
        <div>
          <CalendarDays size={15} />
          <span>Start Date</span>
          <strong>{formatDate(startDate)}</strong>
        </div>

        <div>
          <Clock size={15} />
          <span>End Date</span>
          <strong>{formatDate(endDate)}</strong>
        </div>
      </div>

      {/* Progress */}
      <div className="training-progress-section">
        <div className="training-progress-heading">
          <span>Skill Training Progress</span>
          <strong>{validProgress}%</strong>
        </div>

        <div
          className="training-progress-track"
          role="progressbar"
          aria-valuenow={validProgress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Skill training progress"
        >
          <div
            className="training-progress-fill"
            style={{ width: `${validProgress}%` }}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="training-card-actions">

        <button
          type="button"
          className="training-view-btn"
          onClick={() => onView?.(training)}
          disabled={!onView}
        >
          <Eye size={15} />
          View
        </button>

        <button
          type="button"
          className="training-edit-btn"
          onClick={() => onEdit?.(training)}
          disabled={!onEdit}
          title="Edit Operator Training"
          aria-label="Edit Operator Training"
        >
          <Pencil size={15} />
        </button>

        <button
          type="button"
          className="training-delete-btn"
          onClick={() => onDelete?.(training)}
          disabled={!onDelete}
          title="Delete Operator Training"
          aria-label="Delete Operator Training"
        >
          <Trash2 size={15} />
        </button>

      </div>
    </div>
  );
};

export default TrainingCard;
