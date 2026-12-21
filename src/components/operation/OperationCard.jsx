
import {
  Settings,
  Building2,
  Users,
  Pencil,
  Trash2,
  Eye,
  Cpu,
} from 'lucide-react';

import './OperationCard.css';

const OperationCard = ({
  operation,
  assignedEmployees = [],
  onView,
  onEdit,
  onDelete,
}) => {
  if (!operation) return null;

  const employees = Array.isArray(assignedEmployees)
    ? assignedEmployees
    : [];

  const assignedCount = employees.length;

  const requiredValue = Number(operation.required);

  const required = Number.isFinite(requiredValue)
    ? Math.max(0, requiredValue)
    : 0;

  const shortage = Math.max(required - assignedCount, 0);

  const coverage = required > 0
    ? Math.min(
        Math.round((assignedCount / required) * 100),
        100
      )
    : 0;

  const operationName = operation.name || 'Unnamed Operation';
  const operationId = operation.id ?? 'N/A';

  // GARMENT OPERATION MANPOWER STATUS
  const manpowerStatus = required === 0
    ? 'No Requirement'
    : shortage > 0
      ? `${shortage} Shortage`
      : 'Requirement Met';

  const statusClass = required === 0 || shortage === 0
    ? 'operation-covered'
    : 'operation-shortage';

  return (
    <article className="operation-card">

      {/* GARMENT OPERATION CARD HEADER */}
      <div className="operation-card-header">

        <div className="operation-card-icon">
          <Settings size={21} />
        </div>

        <div className="operation-card-actions">

          <button
            type="button"
            title="View Production Operation"
            aria-label={`View ${operationName}`}
            onClick={() => onView?.(operation)}
          >
            <Eye size={16} />
          </button>

          <button
            type="button"
            title="Edit Production Operation"
            aria-label={`Edit ${operationName}`}
            onClick={() => onEdit?.(operation)}
          >
            <Pencil size={15} />
          </button>

          <button
            type="button"
            title="Delete Production Operation"
            aria-label={`Delete ${operationName}`}
            onClick={() => onDelete?.(operation)}
          >
            <Trash2 size={15} />
          </button>

        </div>

      </div>

      {/* GARMENT OPERATION DETAILS */}
      <div className="operation-card-content">

        <span className="operation-card-id">
          {operationId}
        </span>

        <h3>{operationName}</h3>

        <div className="operation-card-meta">

          <div>
            <Building2 size={14} />
            <span>{operation.dept || 'No Production Department'}</span>
          </div>

          <div>
            <Cpu size={14} />
            <span>{operation.machine || 'Machine Not Assigned'}</span>
          </div>

        </div>

      </div>

      {/* PRODUCTION MANPOWER ALLOCATION */}
      <div className="operation-card-manpower">

        <div className="operation-manpower-heading">
          <span>Production Manpower Allocation</span>

          <strong>
            {assignedCount} / {required}
          </strong>
        </div>

        <div className="operation-progress-track">
          <div
            className="operation-progress-fill"
            role="progressbar"
            aria-label={`${operationName} manpower coverage`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={coverage}
            style={{ width: `${coverage}%` }}
          />
        </div>

        <div className="operation-manpower-footer">

          <div>
            <Users size={14} />
            <span>{assignedCount} Assigned Operators</span>
          </div>

          <span className={statusClass}>
            {manpowerStatus}
          </span>

        </div>

      </div>

    </article>
  );
};

export default OperationCard;
