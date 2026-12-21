
import { Pencil, Trash2, Building2 } from 'lucide-react';
import './DepartmentTable.css';

const DepartmentTable = ({
  departments = [],
  onEdit,
  onDelete,
}) => {
  if (departments.length === 0) {
    return (
      <div className="department-table-empty">
        <Building2 size={32} />

        <h3>No Production Departments Found</h3>

        <p>Start by adding your first garment production department.</p>
      </div>
    );
  }

  return (
    <div className="department-table-container">

      <table className="department-table">

        <thead>
          <tr>
            <th>Production Department</th>
            <th>Department Supervisor</th>
            <th>Garment Operators</th>
            <th>Production Operations</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {departments.map((dept) => (
            <tr key={dept.id ?? dept.name}>

              <td>
                <div className="department-name-cell">

                  <div className="department-table-icon">
                    <Building2 size={17} />
                  </div>

                  <span>{dept.name}</span>

                </div>
              </td>

              <td>
                {dept.supervisor || 'Not Assigned'}
              </td>

              <td>
                <span className="department-count">
                  {dept.headcount ?? 0}
                </span>
              </td>

              <td>
                <span className="department-count">
                  {Array.isArray(dept.ops)
                    ? dept.ops.length
                    : 0}
                </span>
              </td>

              <td>
                <div className="department-table-actions">

                  <button
                    type="button"
                    className="department-edit-btn"
                    title="Edit Production Department"
                    aria-label={`Edit ${dept.name}`}
                    onClick={() => onEdit?.(dept)}
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    type="button"
                    className="department-delete-btn"
                    title="Delete Production Department"
                    aria-label={`Delete ${dept.name}`}
                    onClick={() => onDelete?.(dept)}
                  >
                    <Trash2 size={15} />
                  </button>

                </div>
              </td>

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
};

export default DepartmentTable;
