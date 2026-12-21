
import React from 'react';
import {
  Eye,
  Pencil,
  Trash2,
  GraduationCap,
  CalendarDays,
  Users,
} from 'lucide-react';

import EmptyState from '../common/EmptyState';
import './TrainingTable.css';

const TrainingTable = ({
  trainings = [],
  onView,
  onEdit,
  onDelete,
}) => {

  // Format training schedule dates
  const formatDate = (date) => {
    if (!date) return 'Not scheduled';

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  // Get training status styling
  const getStatusClass = (status = 'Pending') => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'completed';

      case 'in progress':
        return 'in-progress';

      default:
        return 'pending';
    }
  };

  // Empty training records
  if (trainings.length === 0) {
    return (
      <EmptyState
        icon="🎓"
        title="No Operator Training Records Found"
        description="Create a garment production training schedule to start operator skill development."
      />
    );
  }

  return (
    <div className="training-table-wrapper">

      {/* Garment Production Training Header */}
      <div className="training-table-header">
        <div>
          <h3>Operator Training Records</h3>
          <p>Monitor garment production operator training schedules and skill development progress.</p>
        </div>

        <span className="training-table-total">
          <GraduationCap size={15} />
          {trainings.length} Trainings
        </span>
      </div>

      {/* Operator Training Table */}
      <div className="training-table-scroll">
        <table className="training-table">

          <thead>
            <tr>
              <th>Training ID</th>
              <th>Production Operator</th>
              <th>Production Operation</th>
              <th>Training Instructor</th>
              <th>Training Schedule</th>
              <th>Progress</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {trainings.map((training) => {

              const progress = Math.min(
                100,
                Math.max(0, Number(training.progress) || 0)
              );

              return (
                <tr key={training.id}>

                  {/* Training ID */}
                  <td>
                    <span className="training-table-id">
                      {training.id || 'N/A'}
                    </span>
                  </td>

                  {/* Production Operator */}
                  <td>
                    <div className="training-table-person">
                      <div className="training-table-avatar">
                        {(training.employeeName || 'E')
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>
                        <strong>
                          {training.employeeName || 'Not Assigned'}
                        </strong>
                        <span>{training.employeeId || '-'}</span>
                      </div>
                    </div>
                  </td>

                  {/* Garment Production Operation */}
                  <td>
                    <span className="training-table-operation">
                      {training.operationName || 'Not Assigned'}
                    </span>
                  </td>

                  {/* Training Instructor */}
                  <td>
                    <div className="training-table-trainer">
                      <Users size={14} />
                      {training.trainerName || training.trainerId || 'Not Assigned'}
                    </div>
                  </td>

                  {/* Training Schedule */}
                  <td>
                    <div className="training-table-date">
                      <CalendarDays size={14} />
                      <div>
                        <span>{formatDate(training.startDate)}</span>
                        <small>to {formatDate(training.endDate)}</small>
                      </div>
                    </div>
                  </td>

                  {/* Operator Training Progress */}
                  <td>
                    <div className="training-table-progress">
                      <div className="training-progress-info">
                        <strong>{progress}%</strong>
                      </div>

                      <div className="training-table-progress-track">
                        <div
                          className="training-table-progress-fill"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Training Status */}
                  <td>
                    <span
                      className={`training-table-status ${getStatusClass(training.status)}`}
                    >
                      {training.status || 'Pending'}
                    </span>
                  </td>

                  {/* Training Actions */}
                  <td>
                    <div className="training-table-actions">

                      <button
                        type="button"
                        className="training-table-action view"
                        title="View Operator Training"
                        onClick={() => onView?.(training)}
                      >
                        <Eye size={15} />
                      </button>

                      <button
                        type="button"
                        className="training-table-action edit"
                        title="Edit Operator Training"
                        onClick={() => onEdit?.(training)}
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        className="training-table-action delete"
                        title="Delete Operator Training"
                        onClick={() => onDelete?.(training)}
                      >
                        <Trash2 size={15} />
                      </button>

                    </div>
                  </td>

                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

      {/* Training Table Footer */}
      <div className="training-table-footer">
        <span>
          Showing {trainings.length} operator training records
        </span>

        <span>
          Garment Production Skill Development
        </span>
      </div>

    </div>
  );
};

export default TrainingTable;
