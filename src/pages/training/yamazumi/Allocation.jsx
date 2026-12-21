

import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Users,
  UserCheck,
  Settings,
  Search,
  Plus,
  ArrowLeftRight,
  CheckCircle,
  AlertTriangle,
  Building2
} from 'lucide-react';

import useMyStore from '../../../hooks/useMyStore';
import { scoreKey, levelOf } from '../../../utils/skills';
import { ILUO, LEVELS } from '../../../constants/iluo';

import EmptyState from '../../../components/common/EmptyState';

import './Allocation.css';

const Allocation = () => {
  const {
    employees = [],
    operations = [],
    allocation = {},
    scores = {},
    allocate
  } = useMyStore();

  const navigate = useNavigate();

  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [selectedOperation, setSelectedOperation] = useState('');
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  // Get available garment production departments
  const departments = useMemo(() => {
    return [...new Set(employees.map((emp) => emp.dept).filter(Boolean))];
  }, [employees]);

  // Find selected production employee
  const employee = employees.find(
    (emp) => emp.id === selectedEmployee
  );

  // Get operations belonging to selected employee's department
  const employeeOperations = useMemo(() => {
    if (!employee) return [];

    return operations.filter(
      (operation) => operation.dept === employee.dept
    );
  }, [employee, operations]);

  // Get employee's ILUO qualification for an operation
  const getEmployeeLevel = (employeeId, operationName) => {
    const score = scores[scoreKey(employeeId, operationName)];

    if (score === undefined || score === null) {
      return null;
    }

    return levelOf(Number(score));
  };

  // Only independently qualified U and O level operations
  const qualifiedOperations = useMemo(() => {
    if (!employee) return [];

    return employeeOperations.filter((operation) => {
      const level = getEmployeeLevel(employee.id, operation.name);
      return level === 'U' || level === 'O';
    });
  }, [employee, employeeOperations, scores]);

  // Get currently assigned production employees
  const assignedEmployees = useMemo(() => {
    return employees
      .filter((emp) => allocation[emp.id])
      .map((emp) => {
        const operation = operations.find(
          (op) => op.name === allocation[emp.id]
        );

        const level = getEmployeeLevel(
          emp.id,
          allocation[emp.id]
        );

        return {
          ...emp,
          operationName: allocation[emp.id],
          operation,
          level
        };
      });
  }, [employees, allocation, operations, scores]);

  // Get employees who are not currently allocated
  const unassignedEmployees = employees.filter(
    (emp) => !allocation[emp.id]
  );

  // Search and filter production operator allocations
  const filteredAssignments = assignedEmployees.filter((emp) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      emp.name?.toLowerCase().includes(searchText) ||
      emp.id?.toLowerCase().includes(searchText) ||
      emp.operationName?.toLowerCase().includes(searchText);

    const matchesDepartment =
      departmentFilter === 'All' ||
      emp.dept === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  // Handle production employee selection
  const handleEmployeeChange = (employeeId) => {
    setSelectedEmployee(employeeId);
    setSelectedOperation('');
  };

  // Assign employee to a garment production operation
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedEmployee || !selectedOperation) {
      alert('Please select a production employee and operation.');
      return;
    }

    const selectedLevel = getEmployeeLevel(
      selectedEmployee,
      selectedOperation
    );

    if (selectedLevel !== 'U' && selectedLevel !== 'O') {
      alert('Employee must have U or O level skill to be allocated.');
      return;
    }

    if (typeof allocate !== 'function') {
      alert('Allocation function is not available in MyStore.');
      return;
    }

    const result = allocate(selectedEmployee, selectedOperation);

    if (result === false) {
      alert('Allocation failed. Please try again.');
      return;
    }

    setSelectedEmployee('');
    setSelectedOperation('');
  };

  // Reassign an already allocated production employee
  const handleReassign = (emp) => {
    setSelectedEmployee(emp.id);
    setSelectedOperation('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalAssigned = assignedEmployees.length;
  const totalUnassigned = unassignedEmployees.length;

  // Get ILUO level color
  const getLevelColor = (level) => {
    return ILUO[level]?.color || '#999';
  };

  return (
    <div className="allocation-page">

      {/* Header */}
      <div className="allocation-header">

        <div>
          <span className="allocation-eyebrow">
            GARMENT WORKFORCE MANAGEMENT
          </span>

          <h1>
            <Users size={27} />
            Production Operator Allocation
          </h1>

          <p>
            Assign ILUO-qualified production employees to
            garment manufacturing operations.
          </p>
        </div>

        <button
          className="allocation-back-btn"
          onClick={() => navigate('/yamazumi')}
        >
          <ArrowLeftRight size={17} />
          Yamazumi View
        </button>

      </div>

      {/* Allocation Statistics */}
      <div className="allocation-stats">

        <div className="allocation-stat-card">
          <div className="allocation-stat-icon gold">
            <Users size={21} />
          </div>
          <div>
            <span>Total Production Employees</span>
            <h2>{employees.length}</h2>
          </div>
        </div>

        <div className="allocation-stat-card">
          <div className="allocation-stat-icon green">
            <UserCheck size={21} />
          </div>
          <div>
            <span>Allocated Operators</span>
            <h2>{totalAssigned}</h2>
          </div>
        </div>

        <div className="allocation-stat-card">
          <div className="allocation-stat-icon orange">
            <AlertTriangle size={21} />
          </div>
          <div>
            <span>Unallocated Operators</span>
            <h2>{totalUnassigned}</h2>
          </div>
        </div>

        <div className="allocation-stat-card">
          <div className="allocation-stat-icon blue">
            <Settings size={21} />
          </div>
          <div>
            <span>Total Production Operations</span>
            <h2>{operations.length}</h2>
          </div>
        </div>

      </div>

      {/* Production Operator Allocation Form */}
      <section className="allocation-panel">

        <div className="allocation-panel-heading">
          <div>
            <h3>
              <Plus size={19} />
              Create Operator Allocation
            </h3>
            <p>
              Select a production employee and assign an operation
              according to their ILUO skill qualification.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="allocation-form-grid">

            {/* Production Employee */}
            <div className="allocation-field">
              <label>Select Production Employee *</label>

              <select
                value={selectedEmployee}
                onChange={(e) => handleEmployeeChange(e.target.value)}
                required
              >
                <option value="">Choose Production Employee</option>

                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name} ({emp.id}) - {emp.dept}
                    {allocation[emp.id] ? ' - Already Assigned' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Garment Production Operation */}
            <div className="allocation-field">
              <label>Select Garment Production Operation *</label>

              <select
                value={selectedOperation}
                onChange={(e) => setSelectedOperation(e.target.value)}
                disabled={!selectedEmployee}
                required
              >
                <option value="">Choose Production Operation</option>

                {qualifiedOperations.map((operation) => (
                  <option
                    key={operation.id}
                    value={operation.name}
                  >
                    {operation.name} ({getEmployeeLevel(
                      selectedEmployee,
                      operation.name
                    )})
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Selected Employee Information */}
          {employee && (
            <div className="allocation-selected-employee">

              <div>
                <span>Selected Production Employee</span>
                <strong>{employee.name}</strong>
                <small>{employee.id}</small>
              </div>

              <div>
                <span>Production Department</span>
                <strong>{employee.dept}</strong>
              </div>

              <div>
                <span>Current Operation Allocation</span>
                <strong>
                  {allocation[employee.id] || 'Not Assigned'}
                </strong>
              </div>

              <div>
                <span>Qualified Operations</span>
                <strong>{qualifiedOperations.length}</strong>
              </div>

            </div>
          )}

          {employee && qualifiedOperations.length === 0 && (
            <div className="allocation-warning">
              <AlertTriangle size={18} />
              <span>
                No U/O level production operation is available for this employee.
                Complete the ILUO skill assessment before allocation.
              </span>
            </div>
          )}

          <div className="allocation-form-footer">

            <p>
              <CheckCircle size={15} />
              Only U (Independent Operator) and O (Trainer / Expert)
              employees can be allocated.
            </p>

            <button
              type="submit"
              disabled={
                !selectedEmployee ||
                !selectedOperation ||
                qualifiedOperations.length === 0
              }
            >
              <UserCheck size={17} />
              {allocation[selectedEmployee]
                ? 'Update Allocation'
                : 'Assign Operator'}
            </button>

          </div>

        </form>

      </section>

      {/* Current Production Operator Allocations */}
      <section className="allocation-panel allocation-list-panel">

        <div className="allocation-panel-heading">
          <div>
            <h3>
              <UserCheck size={19} />
              Current Production Operator Allocations
            </h3>
            <p>
              View and manage department-wise operator-to-operation assignments.
            </p>
          </div>

          <span className="allocation-count">
            {filteredAssignments.length} Records
          </span>
        </div>

        {/* Search and Department Filters */}
        <div className="allocation-toolbar">

          <div className="allocation-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search operator, employee ID or operation..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            <option value="All">All Production Departments</option>

            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

        </div>

        {/* Allocation Records */}
        {filteredAssignments.length === 0 ? (
          <EmptyState
            icon="👷"
            title="No Operator Allocations Found"
            description="No allocated production employees match your search or department filter."
          />
        ) : (

          <div className="allocation-table-wrapper">
            <table className="allocation-table">

              <thead>
                <tr>
                  <th>Production Employee</th>
                  <th>Department</th>
                  <th>Production Operation</th>
                  <th>Machine</th>
                  <th>ILUO Skill Level</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredAssignments.map((emp) => (

                  <tr key={emp.id}>

                    <td>
                      <div className="allocation-employee-cell">
                        <div className="allocation-avatar">
                          {emp.name?.charAt(0)}
                        </div>

                        <div>
                          <strong>{emp.name}</strong>
                          <span>{emp.id}</span>
                        </div>
                      </div>
                    </td>

                    <td>{emp.dept}</td>

                    <td>
                      <strong>{emp.operationName}</strong>
                    </td>

                    <td>{emp.operation?.machine || '—'}</td>

                    <td>
                      {emp.level ? (
                        <span
                          className="allocation-level"
                          style={{
                            color: getLevelColor(emp.level),
                            borderColor: getLevelColor(emp.level)
                          }}
                        >
                          {emp.level} - {ILUO[emp.level]?.label}
                        </span>
                      ) : (
                        <span className="allocation-level-missing">
                          Not Assessed
                        </span>
                      )}
                    </td>

                    <td>
                      <button
                        className="allocation-reassign-btn"
                        onClick={() => handleReassign(emp)}
                      >
                        <ArrowLeftRight size={15} />
                        Reassign
                      </button>
                    </td>

                  </tr>

                ))}
              </tbody>

            </table>
          </div>

        )}

      </section>

    </div>
  );
};

export default Allocation;
