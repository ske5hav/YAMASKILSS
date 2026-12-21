
import {
  Settings,
  Eye,
  Pencil,
  Trash2,
  Cpu,
  Users,
} from 'lucide-react';

import EmptyState from '../common/EmptyState';
import './OperationTable.css';

const OperationTable = ({
  operations = [],
  allocation = {},
  employees = [],
  onView,
  onEdit,
  onDelete,
}) => {

  // Calculate assigned garment production operators by operation
  const assignedCountMap = new Map();

  employees.forEach((employee) => {
    const operationName = allocation[employee.id];

    if (!operationName) return;

    assignedCountMap.set(
      operationName,
      (assignedCountMap.get(operationName) || 0) + 1
    );
  });

  if (operations.length === 0) {
    return (
      <EmptyState
        icon="⚙️"
        title="No Production Operations Found"
        description="Start by adding your first garment production operation."
      />
    );
  }

  return (
    <div className="operation-table-wrapper">

      {/* Production Operations Header */}
      <div className="operation-table-top">
        <div>
          <h3>Production Operations List</h3>
          <p>Manage garment production operations and manpower allocation.</p>
        </div>

        <span className="operation-total">
          {operations.length} Operations
        </span>
      </div>

      {/* Production Operations Table */}
      <div className="operation-table-scroll">
        <table className="operation-table">

          <thead>
            <tr>
              <th>Production Operation</th>
              <th>Operation ID</th>
              <th>Production Department</th>
              <th>Machine</th>
              <th>Required Operators</th>
              <th>Assigned Operators</th>
              <th>Manpower Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {operations.map((operation) => {
              const operationName =
                operation.name || 'Unnamed Operation';

              const assigned =
                assignedCountMap.get(operation.name) || 0;

              const requiredValue = Number(operation.required);

              const required = Number.isFinite(requiredValue)
                ? Math.max(0, requiredValue)
                : 0;

              const shortage = Math.max(
                required - assigned,
                0
              );

              return (
                <tr key={operation.id ?? operationName}>

                  {/* Production Operation Name */}
                  <td>
                    <div className="operation-name-cell">
                      <div className="operation-row-icon">
                        <Settings size={17} />
                      </div>

                      <strong>{operationName}</strong>
                    </div>
                  </td>

                  {/* Operation ID */}
                  <td>
                    <span className="operation-id">
                      {operation.id ?? 'N/A'}
                    </span>
                  </td>

                  {/* Production Department */}
                  <td>
                    <span className="operation-department">
                      {operation.dept || 'Not Assigned'}
                    </span>
                  </td>

                  {/* Machine */}
                  <td>
                    <div className="operation-machine">
                      <Cpu size={14} />
                      {operation.machine || 'Not Assigned'}
                    </div>
                  </td>

                  {/* Required Manpower */}
                  <td>
                    <strong>{required}</strong>
                  </td>

                  {/* Assigned Manpower */}
                  <td>
                    <div className="operation-assigned">
                      <Users size={14} />
                      {assigned}
                    </div>
                  </td>

                  {/* Manpower Status */}
                  <td>
                    {required === 0 ? (
                      <span className="manpower-status sufficient">
                        No Requirement
                      </span>
                    ) : shortage === 0 ? (
                      <span className="manpower-status sufficient">
                        Sufficient
                      </span>
                    ) : (
                      <span className="manpower-status shortage">
                        Shortage: {shortage}
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td>
                    <div className="operation-actions">

                      <button
                        type="button"
                        className="operation-action view"
                        title="View Production Operation"
                        aria-label={`View ${operationName}`}
                        onClick={() => onView?.(operation)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        type="button"
                        className="operation-action edit"
                        title="Edit Production Operation"
                        aria-label={`Edit ${operationName}`}
                        onClick={() => onEdit?.(operation)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        className="operation-action delete"
                        title="Delete Production Operation"
                        aria-label={`Delete ${operationName}`}
                        onClick={() => onDelete?.(operation)}
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>
                  </td>

                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default OperationTable;
