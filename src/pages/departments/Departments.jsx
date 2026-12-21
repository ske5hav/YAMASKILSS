
import { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Building2,
  Users,
  Settings
} from 'lucide-react';

import useMyStore from '../../hooks/useMyStore';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';

import './Departments.css';

// Animated number counter
const AnimatedNumber = ({ value }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    const duration = 800;
    const steps = 30;
    const increment = target / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;

      setCount(
        currentStep >= steps
          ? target
          : Math.floor(increment * currentStep)
      );

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return <>{count}</>;
};

const Departments = () => {
  const navigate = useNavigate();

  const {
    departments = [],
    employees = [],
    operations = [],
    deleteDepartment
  } = useMyStore();

  const [search, setSearch] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  // SEARCH GARMENT PRODUCTION DEPARTMENTS

  const filteredDepartments = useMemo(() => {
    const query = search.toLowerCase().trim();

    return departments.filter((department) => {
      const name = String(department.name || '').toLowerCase();
      const supervisor = String(department.supervisor || '').toLowerCase();

      return (
        name.includes(query) ||
        supervisor.includes(query)
      );
    });
  }, [departments, search]);

  // GARMENT PRODUCTION STATISTICS

  const totalEmployees = employees.length;
  const totalOperations = operations.length;

  // DEPARTMENT OPERATOR COUNT

  const getEmployeeCount = (departmentName) =>
    employees.filter(
      (employee) => employee.dept === departmentName
    ).length;

  // DEPARTMENT OPERATION COUNT

  const getOperationCount = (departmentName) =>
    operations.filter(
      (operation) => operation.dept === departmentName
    ).length;

  // DELETE PRODUCTION DEPARTMENT

  const handleDelete = () => {
    if (!selectedDepartment) return;

    const result = deleteDepartment(selectedDepartment.name);

    if (result === false) {
      alert(
        'Department cannot be deleted. Remove its assigned operators and operations first.'
      );
      return;
    }

    setSelectedDepartment(null);
  };

  // DEPARTMENTS UI

  return (
    <div className="departments-page">

      {/* PAGE HEADER */}

      <div className="departments-header">

        <div>
          <span className="departments-eyebrow">
            GARMENT MANUFACTURING MANAGEMENT
          </span>

          <h1>Production Departments</h1>

          <p>
            Manage garment manufacturing departments, supervisors,
            operators and production operations.
          </p>
        </div>

        <button
          type="button"
          className="department-add-btn"
          onClick={() => navigate('/departments/create')}
        >
          <Plus size={18} />
          Add Department
        </button>

      </div>

      {/* PRODUCTION STATISTICS */}

      <div className="department-stats">

        <div className="department-stat-card">
          <div className="department-stat-icon">
            <Building2 size={21} />
          </div>

          <div>
            <span>Total Production Departments</span>
            <h2>
              <AnimatedNumber value={departments.length} />
            </h2>
          </div>
        </div>

        <div className="department-stat-card">
          <div className="department-stat-icon">
            <Users size={21} />
          </div>

          <div>
            <span>Total Production Operators</span>
            <h2>
              <AnimatedNumber value={totalEmployees} />
            </h2>
          </div>
        </div>

        <div className="department-stat-card">
          <div className="department-stat-icon">
            <Settings size={21} />
          </div>

          <div>
            <span>Total Garment Production Operations</span>
            <h2>
              <AnimatedNumber value={totalOperations} />
            </h2>
          </div>
        </div>

      </div>

      {/* PRODUCTION DEPARTMENT LIST */}

      <div className="departments-content">

        <div className="departments-content-header">

          <div>
            <h2>All Production Departments</h2>
            <p>
              {filteredDepartments.length} production departments found
            </p>
          </div>

          <div className="department-search">

            <Search size={17} />

            <input
              type="text"
              aria-label="Search production departments"
              placeholder="Search department or supervisor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        </div>

        {/* DEPARTMENT EMPTY STATE */}

        {filteredDepartments.length === 0 ? (

          <EmptyState
            icon="🏭"
            title="No Production Departments Found"
            description="Create a production department or change your search."
            actionText="Add Department"
            onAction={() => navigate('/departments/create')}
          />

        ) : (

          <div className="departments-table-wrapper">

            <table className="departments-table">

              <thead>
                <tr>
                  <th>Production Department</th>
                  <th>Supervisor</th>
                  <th>Operators</th>
                  <th>Operations</th>
                  <th>Headcount</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredDepartments.map((department) => {

                  const employeeCount = getEmployeeCount(department.name);
                  const operationCount = getOperationCount(department.name);

                  return (
                    <tr key={department.name}>

                      <td>
                        <div className="department-name-cell">

                          <div className="department-row-icon">
                            <Building2 size={18} />
                          </div>

                          <div>
                            <strong>{department.name}</strong>
                            <span>Garment Manufacturing Department</span>
                          </div>

                        </div>
                      </td>

                      <td>
                        {department.supervisor || 'Not Assigned'}
                      </td>

                      <td>
                        <span className="department-count">
                          {employeeCount}
                        </span>
                      </td>

                      <td>
                        <span className="department-count">
                          {operationCount}
                        </span>
                      </td>

                      <td>
                        {department.headcount ?? employeeCount}
                      </td>

                      <td>
                        <div className="department-actions">

                          <button
                            type="button"
                            title="Edit Department"
                            aria-label={`Edit ${department.name}`}
                            onClick={() =>
                              navigate(
                                `/departments/edit/${encodeURIComponent(department.name)}`
                              )
                            }
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            className="department-delete-action"
                            title="Delete Department"
                            aria-label={`Delete ${department.name}`}
                            onClick={() =>
                              setSelectedDepartment(department)
                            }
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

        )}

      </div>

      {/* DELETE CONFIRMATION */}

      <ConfirmDialog
        isOpen={!!selectedDepartment}
        title="Delete Production Department"
        message={`Are you sure you want to delete ${selectedDepartment?.name}? This action cannot be undone.`}
        confirmText="Delete Department"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setSelectedDepartment(null)}
      />

    </div>
  );
};

export default Departments;
