
import { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  UserPlus,
  Users,
  Building2,
  UserCheck
} from 'lucide-react';

import useMyStore from '../../hooks/useMyStore';

import EmployeeTable from '../../components/employee/EmployeeTable';
import EmployeeDetails from '../../components/employee/EmployeeDetails';
import SearchBar from '../../components/common/SearchBar';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';

import './Employees.css';

// ANIMATED NUMBER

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

const ITEMS_PER_PAGE = 10;

const Employees = () => {
  const navigate = useNavigate();

  const {
    employees = [],
    departments = [],
    operations = [],
    scores = {},
    deleteEmployee
  } = useMyStore();

  // STATES

  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  // SEARCH AND DEPARTMENT FILTER

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase();

    return employees.filter((employee) => {
      const name = String(employee.name || '').toLowerCase();
      const id = String(employee.id || '').toLowerCase();
      const dept = String(employee.dept || '').toLowerCase();
      const designation = String(employee.designation || '').toLowerCase();

      const matchesSearch =
        name.includes(query) ||
        id.includes(query) ||
        dept.includes(query) ||
        designation.includes(query);

      const matchesDepartment =
        departmentFilter === 'All' ||
        employee.dept === departmentFilter;

      return matchesSearch && matchesDepartment;
    });
  }, [employees, search, departmentFilter]);

  // PAGINATION

  const totalPages = Math.ceil(
    filteredEmployees.length / ITEMS_PER_PAGE
  );

  // PREVENT INVALID PAGE AFTER DELETING OR FILTERING RECORDS

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const paginatedEmployees = useMemo(() => {
    const startIndex =
      (safeCurrentPage - 1) * ITEMS_PER_PAGE;

    return filteredEmployees.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );
  }, [filteredEmployees, safeCurrentPage]);

  // PRODUCTION WORKFORCE STATISTICS

  const totalEmployees = employees.length;

  const activeDepartments = new Set(
    employees
      .map((employee) => employee.dept)
      .filter(Boolean)
  ).size;

  const seniorEmployees = employees.filter(
    (employee) => employee.designation === 'Senior Operator'
  ).length;

  // DELETE PRODUCTION EMPLOYEE

  const handleDelete = () => {
    if (!employeeToDelete) return;

    const result = deleteEmployee(employeeToDelete.id);

    if (result === false) {
      alert('Employee could not be deleted.');
      return;
    }

    setEmployeeToDelete(null);
    setSelectedEmployee(null);
  };

  // SEARCH HANDLER

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // DEPARTMENT FILTER HANDLER

  const handleDepartmentFilter = (value) => {
    setDepartmentFilter(value);
    setCurrentPage(1);
  };

  // CLEAR ALL FILTERS

  const handleClearFilters = () => {
    setSearch('');
    setDepartmentFilter('All');
    setCurrentPage(1);
  };

  // EMPLOYEES UI

  return (
    <div className="employees-page">

      {/* PAGE HEADER */}

      <div className="employees-header">

        <div>
          <span className="employees-eyebrow">
            GARMENT WORKFORCE MANAGEMENT
          </span>

          <h1>Production Employees</h1>

          <p>
            Manage garment production employees, operator profiles,
            department assignments and workforce information.
          </p>
        </div>

        <button
          type="button"
          className="employee-add-btn"
          onClick={() => navigate('/employees/create')}
        >
          <UserPlus size={18} />
          Add Employee
        </button>

      </div>

      {/* WORKFORCE STATISTICS */}

      <div className="employees-stats">

        <div className="employee-stat-card">
          <div className="employee-stat-icon">
            <Users size={21} />
          </div>

          <div>
            <span>Total Production Employees</span>
            <h2>
              <AnimatedNumber value={totalEmployees} />
            </h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon">
            <Building2 size={21} />
          </div>

          <div>
            <span>Active Production Departments</span>
            <h2>
              <AnimatedNumber value={activeDepartments} />
            </h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon">
            <UserCheck size={21} />
          </div>

          <div>
            <span>Senior Production Operators</span>
            <h2>
              <AnimatedNumber value={seniorEmployees} />
            </h2>
          </div>
        </div>

      </div>

      {/* PRODUCTION EMPLOYEE LIST */}

      <div className="employees-content">

        <div className="employees-content-header">

          <div>
            <h2>All Production Employees</h2>

            <p>
              Showing {filteredEmployees.length} of {totalEmployees} employees
            </p>
          </div>

        </div>

        {/* SEARCH AND DEPARTMENT FILTERS */}

        <div className="employees-filters">

          <div className="employee-search-wrapper">
            <SearchBar
              value={search}
              onChange={handleSearch}
              placeholder="Search name, ID, department..."
            />
          </div>

          <select
            className="employee-department-filter"
            value={departmentFilter}
            onChange={(e) =>
              handleDepartmentFilter(e.target.value)
            }
            aria-label="Filter employees by department"
          >
            <option value="All">All Departments</option>

            {departments.map((department) => (
              <option
                key={department.name}
                value={department.name}
              >
                {department.name}
              </option>
            ))}

          </select>

        </div>

        {/* EMPLOYEE TABLE */}

        {filteredEmployees.length === 0 ? (

          <EmptyState
            icon="👥"
            title="No Production Employees Found"
            description={
              search || departmentFilter !== 'All'
                ? 'Try changing your search or department filter.'
                : 'Start by adding your first production employee.'
            }
            actionText={
              search || departmentFilter !== 'All'
                ? 'Clear Filters'
                : 'Add Employee'
            }
            onAction={() => {
              if (search || departmentFilter !== 'All') {
                handleClearFilters();
              } else {
                navigate('/employees/create');
              }
            }}
          />

        ) : (

          <>
            <EmployeeTable
              employees={paginatedEmployees}
              onView={(employee) =>
                setSelectedEmployee(employee)
              }
              onEdit={(employee) =>
                navigate(
                  `/employees/edit/${encodeURIComponent(employee.id)}`
                )
              }
              onDelete={(employee) =>
                setEmployeeToDelete(employee)
              }
            />

            <Pagination
              currentPage={safeCurrentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={filteredEmployees.length}
              itemsPerPage={ITEMS_PER_PAGE}
            />
          </>

        )}

      </div>

      {/* PRODUCTION EMPLOYEE DETAILS */}

      {selectedEmployee && (
        <EmployeeDetails
          employee={selectedEmployee}
          scores={scores}
          operations={operations}
          onClose={() => setSelectedEmployee(null)}
        />
      )}

      {/* DELETE CONFIRMATION */}

      <ConfirmDialog
        isOpen={!!employeeToDelete}
        title="Delete Production Employee"
        message={`Are you sure you want to delete ${employeeToDelete?.name}? This action cannot be undone.`}
        confirmText="Delete Employee"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setEmployeeToDelete(null)}
      />

    </div>
  );
};

export default Employees;
