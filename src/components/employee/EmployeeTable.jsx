
import {
  Eye,
  Pencil,
  Trash2,
  Users
} from 'lucide-react';

import './EmployeeTable.css';

const EmployeeTable = ({
  employees = [],
  onView,
  onEdit,
  onDelete
}) => {

  // EMPTY STATE
  if (employees.length === 0) {
    return (
      <div className="employee-table-empty">

        <Users size={34} />

        <h3>No Production Employees Found</h3>

        <p>
          There are no garment production employees to display.
        </p>

      </div>
    );
  }

  // FORMAT EMPLOYEE JOINING DATE
  const formatDate = (date) => {
    if (!date) return 'N/A';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return 'N/A';
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="employee-table-container">

      <table className="employee-table">

        <thead>
          <tr>
            <th>Employee</th>
            <th>Employee ID</th>
            <th>Production Department</th>
            <th>Designation</th>
            <th>Shift</th>
            <th>Experience</th>
            <th>Joining Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {employees.map((employee) => {

            const employeeName = employee.name || 'Unnamed Employee';
            const employeeId = String(employee.id ?? 'N/A');

            return (
              <tr key={employee.id ?? employeeName}>

                {/* EMPLOYEE PROFILE */}
                <td>
                  <div className="employee-table-profile">

                    <div className="employee-table-avatar">
                      {employeeName.charAt(0).toUpperCase()}
                    </div>

                    <div className="employee-table-name">
                      <strong>{employeeName}</strong>
                      <span>Production Employee</span>
                    </div>

                  </div>
                </td>

                {/* EMPLOYEE ID */}
                <td>
                  <span className="employee-id-badge">
                    {employeeId}
                  </span>
                </td>

                {/* PRODUCTION DEPARTMENT */}
                <td>
                  {employee.dept || 'Not Assigned'}
                </td>

                {/* EMPLOYEE DESIGNATION */}
                <td>
                  {employee.designation || 'Not Assigned'}
                </td>

                {/* PRODUCTION SHIFT */}
                <td>
                  <span className="employee-shift-badge">
                    Shift {employee.shift || 'N/A'}
                  </span>
                </td>

                {/* WORK EXPERIENCE */}
                <td>
                  {employee.exp ?? 0} Years
                </td>

                {/* JOINING DATE */}
                <td>
                  {formatDate(employee.doj)}
                </td>

                {/* EMPLOYEE ACTIONS */}
                <td>
                  <div className="employee-table-actions">

                    <button
                      type="button"
                      className="employee-view-action"
                      title="View Employee"
                      aria-label={`View ${employeeName}`}
                      onClick={() => onView?.(employee)}
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      type="button"
                      className="employee-edit-action"
                      title="Edit Employee"
                      aria-label={`Edit ${employeeName}`}
                      onClick={() => onEdit?.(employee)}
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      type="button"
                      className="employee-delete-action"
                      title="Delete Employee"
                      aria-label={`Delete ${employeeName}`}
                      onClick={() => onDelete?.(employee)}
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
  );
};

export default EmployeeTable;