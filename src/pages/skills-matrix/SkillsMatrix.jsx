

import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  GraduationCap,
  Users,
  ClipboardCheck,
  AlertTriangle,
  Plus,
  TrendingUp,
  Target
} from 'lucide-react';

import useMyStore from '../../hooks/useMyStore';

import SkillTable from '../../components/skills/SkillTable';
import SkillDistribution from '../../components/skills/SkillDistribution';
import SearchBar from '../../components/common/SearchBar';
import Pagination from '../../components/common/Pagination';

import { scoreKey, levelOf } from '../../utils/skills';

import './SkillsMatrix.css';

const ITEMS_PER_PAGE = 10;

const SkillsMatrix = () => {
  const navigate = useNavigate();

  const {
    employees = [],
    departments = [],
    operations = [],
    scores = {}
  } = useMyStore();

  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  // Garment production department names
  const departmentNames = departments.map((department) =>
    typeof department === 'string'
      ? department
      : department.name
  );

  // Calculate overall ILUO production skill statistics
  const skillStats = useMemo(() => {
    const distribution = {
      I: 0,
      L: 0,
      U: 0,
      O: 0
    };

    let totalSkills = 0;
    let assessedSkills = 0;

    employees.forEach((employee) => {
      const employeeOperations = operations.filter(
        (operation) => operation.dept === employee.dept
      );

      employeeOperations.forEach((operation) => {
        totalSkills++;

        const key = scoreKey(employee.id, operation.name);
        const score = scores[key];

        if (score !== undefined && score !== null) {
          const level = levelOf(Number(score));

          if (distribution[level] !== undefined) {
            distribution[level]++;
            assessedSkills++;
          }
        }
      });
    });

    const independentSkills = distribution.U + distribution.O;

    const coverage = totalSkills > 0
      ? Math.round((assessedSkills / totalSkills) * 100)
      : 0;

    const independentCoverage = assessedSkills > 0
      ? Math.round((independentSkills / assessedSkills) * 100)
      : 0;

    const skillGaps = distribution.I + distribution.L;

    return {
      distribution,
      totalSkills,
      assessedSkills,
      independentSkills,
      coverage,
      independentCoverage,
      skillGaps
    };
  }, [employees, operations, scores]);

  // Filter garment production employees
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        employee.name?.toLowerCase().includes(searchText) ||
        employee.id?.toLowerCase().includes(searchText) ||
        employee.dept?.toLowerCase().includes(searchText) ||
        employee.designation?.toLowerCase().includes(searchText);

      const matchesDepartment =
        departmentFilter === 'All' ||
        employee.dept === departmentFilter;

      let matchesLevel = true;

      if (levelFilter !== 'All') {
        const employeeOperations = operations.filter(
          (operation) => operation.dept === employee.dept
        );

        matchesLevel = employeeOperations.some((operation) => {
          const key = scoreKey(employee.id, operation.name);
          const score = scores[key];

          if (score === undefined || score === null) {
            return false;
          }

          return levelOf(Number(score)) === levelFilter;
        });
      }

      return matchesSearch && matchesDepartment && matchesLevel;
    });
  }, [
    employees,
    operations,
    scores,
    search,
    departmentFilter,
    levelFilter
  ]);

  // Pagination
  const totalPages = Math.ceil(
    filteredEmployees.length / ITEMS_PER_PAGE
  );

  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // View employee production skill details
  const handleView = (employee, operation) => {
    if (operation?.id) {
      navigate(
        `/skills-matrix/details/${employee.id}/${operation.id}`
      );
      return;
    }

    navigate(`/employees/view/${employee.id}`);
  };

  // Open new production skill assessment
  const handleAssessment = () => {
    navigate('/skills-matrix/assessment');
  };

  return (
    <div className="skills-matrix-page">

      {/* Header */}
      <div className="skills-matrix-header">
        <div>
          <span className="skills-matrix-eyebrow">
            GARMENT WORKFORCE DEVELOPMENT
          </span>

          <h1>
            <GraduationCap size={28} />
            Garment Production Skills Matrix
          </h1>

          <p>
            Monitor production operator skills, ILUO proficiency levels
            and garment manufacturing training requirements.
          </p>
        </div>

        <button
          className="skills-matrix-add-btn"
          onClick={handleAssessment}
        >
          <Plus size={18} />
          New Skill Assessment
        </button>
      </div>

      {/* Summary Cards */}
      <div className="skills-matrix-stats">

        <div className="skills-matrix-stat-card">
          <div className="skills-matrix-stat-icon gold">
            <Users size={21} />
          </div>

          <div>
            <span>Total Production Employees</span>
            <h2>{employees.length}</h2>
          </div>
        </div>

        <div className="skills-matrix-stat-card">
          <div className="skills-matrix-stat-icon blue">
            <ClipboardCheck size={21} />
          </div>

          <div>
            <span>Assessed Operation Skills</span>
            <h2>{skillStats.assessedSkills}</h2>
            <small>Out of {skillStats.totalSkills}</small>
          </div>
        </div>

        <div className="skills-matrix-stat-card">
          <div className="skills-matrix-stat-icon green">
            <Target size={21} />
          </div>

          <div>
            <span>Independent Production Skills</span>
            <h2>{skillStats.independentSkills}</h2>
            <small>U + O levels</small>
          </div>
        </div>

        <div className="skills-matrix-stat-card">
          <div className="skills-matrix-stat-icon red">
            <AlertTriangle size={21} />
          </div>

          <div>
            <span>Production Skill Gaps</span>
            <h2>{skillStats.skillGaps}</h2>
            <small>I + L levels</small>
          </div>
        </div>

      </div>

      {/* Assessment Coverage */}
      <div className="skills-matrix-coverage">

        <div className="skills-matrix-coverage-info">
          <div>
            <TrendingUp size={20} />
            <h3>Production Skill Assessment Coverage</h3>
          </div>

          <p>
            {skillStats.assessedSkills} operation skills assessed out of{' '}
            {skillStats.totalSkills} applicable employee skills.
          </p>
        </div>

        <div className="skills-matrix-coverage-progress">
          <div className="skills-matrix-progress-track">
            <div
              className="skills-matrix-progress-fill"
              style={{ width: `${skillStats.coverage}%` }}
            />
          </div>

          <strong>{skillStats.coverage}%</strong>
        </div>
      </div>

      {/* ILUO Skill Distribution */}
      <div className="skills-matrix-distribution-section">
        <div className="skills-matrix-section-heading">
          <div>
            <h3>Production Operator ILUO Distribution</h3>
            <p>
              Garment manufacturing operation proficiency
              across production employees.
            </p>
          </div>

          <span>
            {skillStats.assessedSkills} assessed
          </span>
        </div>

        <SkillDistribution
          employees={employees}
          operations={operations}
          scores={scores}
        />
      </div>

      {/* Production Skills Matrix Table */}
      <div className="skills-matrix-table-section">

        <div className="skills-matrix-section-heading">
          <div>
            <h3>Production Employee Skills Overview</h3>
            <p>
              Department-wise garment operation skills and
              operator assessment status.
            </p>
          </div>

          <span>{filteredEmployees.length} employees</span>
        </div>

        {/* Filters */}
        <div className="skills-matrix-toolbar">

          <div className="skills-matrix-search">
            <SearchBar
              value={search}
              onChange={(value) => {
                setSearch(value);
                setCurrentPage(1);
              }}
              placeholder="Search operator, ID, department..."
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(e) => {
              setDepartmentFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Production Departments</option>

            {departmentNames.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          <select
            value={levelFilter}
            onChange={(e) => {
              setLevelFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All ILUO Levels</option>
            <option value="I">I - Instructor Required</option>
            <option value="L">L - Learning</option>
            <option value="U">U - Independent Operator</option>
            <option value="O">O - Trainer / Expert</option>
          </select>

        </div>

        {/* Skills Matrix Table */}
        {filteredEmployees.length === 0 ? (
          <div className="skills-matrix-empty">
            <GraduationCap size={32} />
            <h3>No Production Employees Found</h3>
            <p>
              Try changing your search or production department
              or ILUO level filter.
            </p>
          </div>
        ) : (
          <>
            <SkillTable
              employees={paginatedEmployees}
              operations={operations}
              scores={scores}
              onView={handleView}
              onEdit={handleAssessment}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={filteredEmployees.length}
              itemsPerPage={ITEMS_PER_PAGE}
            />
          </>
        )}

      </div>

    </div>
  );
};

export default SkillsMatrix;
