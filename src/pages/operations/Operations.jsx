

import { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Settings,
  Plus,
  Users,
  Building2,
  Activity,
  AlertTriangle
} from 'lucide-react';

import useMyStore from '../../hooks/useMyStore';

import OperationTable from '../../components/operation/OperationTable';
import OperationCard from '../../components/operation/OperationCard';
import SearchBar from '../../components/common/SearchBar';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';

import './Operations.css';

const ITEMS_PER_PAGE = 10;

// Animated KPI number
const AnimatedNumber = ({ value, duration = 800 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    const steps = 30;
    const increment = target / steps;
    const intervalTime = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;

      if (currentStep >= steps) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.round(increment * currentStep));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <>{count}</>;
};

// Safe production manpower calculation
const getRequiredManpower = (operation) => {
  const value = Number(operation?.required);

  return Number.isFinite(value) ? Math.max(0, value) : 0;
};

const Operations = () => {
  const navigate = useNavigate();

  const {
    operations = [],
    departments = [],
    employees = [],
    allocation = {},
    deleteOperation
  } = useMyStore();

  // Safe data handling
  const safeOperations = Array.isArray(operations)
    ? operations
    : [];

  const safeDepartments = Array.isArray(departments)
    ? departments
    : [];

  const safeEmployees = Array.isArray(employees)
    ? employees
    : [];

  const safeAllocation =
    allocation &&
    typeof allocation === 'object' &&
    !Array.isArray(allocation)
      ? allocation
      : {};

  // UI states
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState('table');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOperation, setSelectedOperation] = useState(null);

  // Get unique production department names
  const departmentNames = useMemo(() => {
    return [
      ...new Set(
        safeDepartments
          .map((dept) =>
            typeof dept === 'string' ? dept : dept?.name
          )
          .filter(Boolean)
      )
    ];
  }, [safeDepartments]);

  // Group assigned production employees by operation
  const assignedEmployeesByOperation = useMemo(() => {
    const employeeMap = new Map();

    safeEmployees.forEach((employee) => {
      const operationName = safeAllocation[employee.id];

      if (!operationName) return;

      if (!employeeMap.has(operationName)) {
        employeeMap.set(operationName, []);
      }

      employeeMap.get(operationName).push(employee);
    });

    return employeeMap;
  }, [safeEmployees, safeAllocation]);

  // Get assigned employees for a production operation
  const getAssignedEmployees = (operationName) => {
    return assignedEmployeesByOperation.get(operationName) || [];
  };

  // Production operation summary calculations
  const totalOperations = safeOperations.length;
  const totalDepartments = departmentNames.length;

  // Valid production operation names
  const validOperationNames = useMemo(
    () => new Set(safeOperations.map((operation) => operation.name)),
    [safeOperations]
  );

  // Total employees assigned to valid production operations
  const totalAssigned = safeEmployees.filter((employee) => {
    const operationName = safeAllocation[employee.id];

    return operationName && validOperationNames.has(operationName);
  }).length;

  // Total required production manpower
  const totalRequired = safeOperations.reduce(
    (total, operation) =>
      total + getRequiredManpower(operation),
    0
  );

  // Assigned employees for operations having manpower requirements
  const totalAssignedForRequiredOperations = safeOperations.reduce(
    (total, operation) => {
      const required = getRequiredManpower(operation);

      if (required === 0) return total;

      return total + getAssignedEmployees(operation.name).length;
    },
    0
  );

  // Total production manpower shortage
  const totalShortage = safeOperations.reduce((total, operation) => {
    const assigned = getAssignedEmployees(operation.name).length;
    const required = getRequiredManpower(operation);

    return total + Math.max(0, required - assigned);
  }, 0);

  // Production manpower coverage percentage
  const manpowerCoverage = totalRequired > 0
    ? Math.min(
        (totalAssignedForRequiredOperations / totalRequired) * 100,
        100
      )
    : 0;

  // Search and production department filters
  const filteredOperations = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return safeOperations.filter((operation) => {
      const name = String(operation.name || '').toLowerCase();
      const id = String(operation.id ?? '').toLowerCase();
      const machine = String(operation.machine || '').toLowerCase();
      const dept = String(operation.dept || '').toLowerCase();

      const matchesSearch =
        name.includes(searchText) ||
        id.includes(searchText) ||
        machine.includes(searchText) ||
        dept.includes(searchText);

      const matchesDepartment =
        departmentFilter === 'All' ||
        operation.dept === departmentFilter;

      const assigned = getAssignedEmployees(operation.name).length;
      const required = getRequiredManpower(operation);

      const matchesStatus =
        statusFilter === 'All' ||
        (
          statusFilter === 'Shortage' &&
          required > 0 &&
          assigned < required
        ) ||
        (
          statusFilter === 'Covered' &&
          required > 0 &&
          assigned >= required
        ) ||
        (
          statusFilter === 'No Requirement' &&
          required === 0
        );

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [
    safeOperations,
    search,
    departmentFilter,
    statusFilter,
    assignedEmployeesByOperation
  ]);

  // Pagination
  const totalPages = Math.ceil(
    filteredOperations.length / ITEMS_PER_PAGE
  );

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const paginatedOperations = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;

    return filteredOperations.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );
  }, [filteredOperations, safeCurrentPage]);

  // Delete production operation
  const handleDelete = () => {
    if (!selectedOperation) return;

    const result = deleteOperation(selectedOperation.id);

    if (result === false) {
      alert(
        'Production operation cannot be deleted because it is connected to operator skills or production allocation.'
      );

      setSelectedOperation(null);
      return;
    }

    setSelectedOperation(null);
  };

  // Edit production operation
  const handleEdit = (operation) => {
    navigate(
      `/operations/edit/${encodeURIComponent(operation.id)}`
    );
  };

  // View production operation details
  const handleView = (operation) => {
    alert(
      `${operation.name}\nDepartment: ${operation.dept}\nMachine: ${operation.machine}`
    );
  };

  // Reset pagination when search changes
  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleDepartmentFilter = (value) => {
    setDepartmentFilter(value);
    setCurrentPage(1);
  };

  const handleStatusFilter = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  return (
    <div className="operations-page">

      {/* Garment Production Operations Header */}
      <div className="operations-header">
        <div>
          <span className="operations-eyebrow">
            GARMENT MANUFACTURING MANAGEMENT
          </span>

          <h1>
            <Settings size={27} />
            Production Operations
          </h1>

          <p>
            Manage garment manufacturing operations, machines,
            production departments and manpower requirements.
          </p>
        </div>

        <button
          type="button"
          className="operations-add-btn"
          onClick={() => navigate('/operations/create')}
        >
          <Plus size={18} />
          Add Production Operation
        </button>
      </div>

      {/* Production Operation Summary Cards */}
      <div className="operations-stats">

        <div className="operations-stat-card">
          <div className="operations-stat-icon gold">
            <Settings size={21} />
          </div>

          <div>
            <span>Total Production Operations</span>
            <h2>
              <AnimatedNumber value={totalOperations} />
            </h2>
          </div>
        </div>

        <div className="operations-stat-card">
          <div className="operations-stat-icon blue">
            <Building2 size={21} />
          </div>

          <div>
            <span>Production Departments</span>
            <h2>
              <AnimatedNumber value={totalDepartments} />
            </h2>
          </div>
        </div>

        <div className="operations-stat-card">
          <div className="operations-stat-icon green">
            <Users size={21} />
          </div>

          <div>
            <span>Assigned Production Operators</span>
            <h2>
              <AnimatedNumber value={totalAssigned} />
            </h2>
          </div>
        </div>

        <div className="operations-stat-card">
          <div className="operations-stat-icon red">
            <AlertTriangle size={21} />
          </div>

          <div>
            <span>Manpower Shortage</span>
            <h2>
              <AnimatedNumber value={totalShortage} />
            </h2>
          </div>
        </div>

      </div>

      {/* Production Manpower Overview */}
      <div className="operations-overview">
        <div>
          <div className="operations-overview-title">
            <Activity size={18} />
            <h3>Production Manpower Overview</h3>
          </div>

          <p>
            Assigned: {totalAssignedForRequiredOperations} / Required: {totalRequired}
          </p>
        </div>

        <div className="operations-overview-progress">
          <div className="operations-progress-track">
            <div
              className="operations-progress-fill"
              style={{
                width: `${manpowerCoverage}%`
              }}
            />
          </div>

          <strong>
            {Math.round(manpowerCoverage)}%
          </strong>
        </div>
      </div>

      {/* Search and Production Filters */}
      <div className="operations-toolbar">

        <div className="operations-search">
          <SearchBar
            value={search}
            onChange={handleSearch}
            placeholder="Search operation, ID, machine..."
          />
        </div>

        <select
          value={departmentFilter}
          onChange={(e) => handleDepartmentFilter(e.target.value)}
          aria-label="Filter production operations by department"
        >
          <option value="All">All Production Departments</option>

          {departmentNames.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => handleStatusFilter(e.target.value)}
          aria-label="Filter production operations by manpower status"
        >
          <option value="All">All Manpower Status</option>
          <option value="Covered">Fully Covered</option>
          <option value="Shortage">Manpower Shortage</option>
          <option value="No Requirement">No Requirement</option>
        </select>

        {/* Table and Card View Toggle */}
        <div className="operations-view-toggle">
          <button
            type="button"
            className={viewMode === 'table' ? 'active' : ''}
            aria-pressed={viewMode === 'table'}
            onClick={() => setViewMode('table')}
          >
            Table
          </button>

          <button
            type="button"
            className={viewMode === 'card' ? 'active' : ''}
            aria-pressed={viewMode === 'card'}
            onClick={() => setViewMode('card')}
          >
            Cards
          </button>
        </div>

      </div>

      {/* Production Operation Results */}
      <div className="operations-results-heading">
        <h3>Garment Production Operations</h3>
        <span>{filteredOperations.length} operations found</span>
      </div>

      {/* Operations Results */}
      {filteredOperations.length === 0 ? (
        <EmptyState
          icon="⚙️"
          title="No Production Operations Found"
          description="Try changing your search or filters, or create a new garment production operation."
          actionText="Add Production Operation"
          onAction={() => navigate('/operations/create')}
        />
      ) : (
        <>
          {viewMode === 'table' ? (
            <OperationTable
              operations={paginatedOperations}
              allocation={safeAllocation}
              employees={safeEmployees}
              onEdit={handleEdit}
              onDelete={setSelectedOperation}
              onView={handleView}
            />
          ) : (
            <div className="operations-card-grid">
              {paginatedOperations.map((operation) => (
                <OperationCard
                  key={operation.id ?? operation.name}
                  operation={operation}
                  assignedEmployees={getAssignedEmployees(operation.name)}
                  onEdit={() => handleEdit(operation)}
                  onDelete={() => setSelectedOperation(operation)}
                  onView={() => handleView(operation)}
                />
              ))}
            </div>
          )}

          <Pagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filteredOperations.length}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        </>
      )}

      {/* Delete Production Operation Confirmation */}
      <ConfirmDialog
        isOpen={!!selectedOperation}
        title="Delete Production Operation?"
        message={`Are you sure you want to delete "${selectedOperation?.name}"? This operation may be linked to operator skills and production allocations.`}
        confirmText="Delete Operation"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setSelectedOperation(null)}
      />

    </div>
  );
};

export default Operations;
